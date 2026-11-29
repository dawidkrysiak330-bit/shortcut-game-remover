// =============================================================
// Buduje podgląd online (jeden plik HTML bez serwera): ta sama strona public/index.html
// + symulator API z fikcyjnymi firmami. Użycie:
//   node scripts/build-preview.ts <plik-wyjściowy.html>
// =============================================================
import { readFileSync, writeFileSync } from "node:fs";
import { BUYER_RULES } from "../src/buyers.ts";
import { REGIONS } from "../../leadscope/supabase/functions/_shared/core/regions.ts";

const html = readFileSync(new URL("../public/index.html", import.meta.url), "utf-8");
const pick = (re: RegExp) => html.match(re)?.[1] ?? "";
const style = pick(/<style>([\s\S]*?)<\/style>/);
const body = pick(/<body>([\s\S]*?)<script>/);
const script = pick(/<script>([\s\S]*?)<\/script>\s*<\/body>/);

// Symulator API: odpowiada na fetch("/api/...") tak jak prawdziwy serwer w trybie demo.
const shim = `
(() => {
  const RULES = ${JSON.stringify(BUYER_RULES)};
  const REGIONS = ${JSON.stringify(REGIONS.map((r) => ({ code: r.code, name: r.name })))};
  const norm = (s) => s.toLowerCase().replace(/ł/g, "l").normalize("NFD").replace(/[\\u0300-\\u036f]/g, "");
  const suggest = (t) => { t = norm(t); const out = []; for (const r of RULES) if (r.product.some((p) => t.includes(norm(p)))) for (const b of r.buyers) if (!out.includes(b)) out.push(b); return out.slice(0, 8); };
  const CITIES = { "12": ["Kraków", "Tarnów", "Nowy Sącz", "Oświęcim"] };
  const jobs = {};
  const quota = { month: new Date().toISOString().slice(0, 7), used: 0, limit: 900, remaining: 900 };
  const now = () => new Date().toISOString();
  const json = (b, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { "Content-Type": "application/json" } });
  function makeLeads(buyers, region) {
    const cities = CITIES[region.code] || [region.name];
    const leads = [];
    buyers.forEach((b, bi) => {
      for (let i = 1; i <= 9; i++) {
        const n = bi * 9 + i, city = cities[n % cities.length], site = "https://firma-" + n + ".example";
        const nip = String(5260000000 + n * 137).slice(0, 10);
        const hasWww = n % 5 !== 0;
        const s = (v) => ({ value: v, source: "website", url: site, fetched_at: now() });
        leads.push({
          place: { place_id: "demo_" + n, name: b.charAt(0).toUpperCase() + b.slice(1) + " Przykład " + n, address: "ul. Przykładowa " + n + ", " + city,
            phone: "12 " + (300 + n) + " 10 " + (10 + (n % 80)), website: hasWww ? site : undefined, maps_url: "https://www.google.com/maps" },
          found_in: [b],
          website: hasWww ? s(site) : undefined,
          email: hasWww && n % 3 ? s("biuro@firma-" + n + ".example") : undefined,
          nip: hasWww && n % 4 ? s(nip) : undefined,
        });
      }
    });
    return leads;
  }
  const realFetch = window.fetch.bind(window);
  window.fetch = async (input, init) => {
    const url = new URL(typeof input === "string" ? input : input.url, location.href);
    if (!url.pathname.includes("/api/")) return realFetch(input, init);
    const path = url.pathname.slice(url.pathname.indexOf("/api/"));
    if (path === "/api/config") return json({ mock: true, preview: true, regions: REGIONS, quota });
    if (path === "/api/suggest") return json({ buyers: suggest(url.searchParams.get("product") || "") });
    if (path === "/api/search") {
      const b = JSON.parse(init.body);
      const region = REGIONS.find((r) => r.code === b.region_code);
      if (!region) return json({ error: "Wybierz województwo." }, 400);
      const id = "demo-" + Date.now();
      jobs[id] = { id, status: "running", stage: "Szukam firm…", progress: 0, leads: [], all: makeLeads(b.buyers, region), t0: Date.now(), cancel: false, quota };
      quota.used += b.buyers.length * 3; quota.remaining = quota.limit - quota.used;
      return json({ id });
    }
    const m = path.match(/^\\/api\\/jobs\\/([\\w-]+)(\\/cancel)?$/);
    if (m && jobs[m[1]]) {
      const j = jobs[m[1]];
      if (m[2]) { j.cancel = true; return json({ ok: true }); }
      if (j.status === "running") {
        const p = Math.min(100, Math.round((Date.now() - j.t0) / 40));
        j.progress = p;
        j.leads = j.all.slice(0, Math.ceil(j.all.length * p / 100));
        j.stage = p < 50 ? "Szukam firm w Google Maps…" : p < 100 ? "Sprawdzam strony www firm…" : "Gotowe: " + j.all.length + " firm";
        if (j.cancel) { j.status = "cancelled"; j.stage = "Przerwane"; }
        else if (p >= 100) j.status = "done";
      }
      return json(j);
    }
    return json({ error: "Nie znaleziono" }, 404);
  };
})();
`;

// Podgląd online blokuje osobne pliki i może nie znać kodowania — wszystko inline i w ASCII.
const ascii = (s: string) => s.replace(/[^\x00-\x7f]/g, (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"));
const cssAscii = (s: string) => s.replace(/[^\x00-\x7f]/g, (c) => "\\" + c.charCodeAt(0).toString(16) + " ");
const htmlAscii = (s: string) => s.replace(/[^\x00-\x7f]/g, (c) => "&#x" + c.charCodeAt(0).toString(16) + ";");
const page = `<title>LeadScope</title>
<style>${cssAscii(style)}</style>
${htmlAscii(body)}
<script>${ascii(shim).replace(/<\/script/g, "<\\/script")}</script>
<script>${ascii(script).replace(/<\/script/g, "<\\/script")}</script>
`;
writeFileSync(process.argv[2], page);
console.log("zapisano", process.argv[2], page.length, "bajtów");
