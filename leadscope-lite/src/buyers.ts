// =============================================================
// Słownik: CO SPRZEDAJESZ → KTO TO KUPUJE (bez AI, zero kosztów).
// Każdy wpis: słowa, po których rozpoznajemy produkt, i typy firm-odbiorców,
// których szukamy w Google (jak w wyszukiwarce Map).
// Dopisuj własne wpisy — to zwykła lista.
// =============================================================

export interface BuyerRule { product: string[]; buyers: string[] }

export const BUYER_RULES: BuyerRule[] = [
  { product: ["palet", "opakowan", "karton", "folia stretch", "skrzyn"], buyers: ["magazyn logistyczny", "firma logistyczna", "producent mebli", "hurtownia", "zakład produkcyjny", "firma spedycyjna"] },
  { product: ["środk czystości", "chemia gospodarcz", "detergent", "papier toaletow", "ręcznik papierow"], buyers: ["hotel", "firma sprzątająca", "restauracja", "biurowiec", "szkoła prywatna", "pensjonat"] },
  { product: ["odzież robocz", "bhp", "rękawic", "obuwie robocze", "kask"], buyers: ["firma budowlana", "zakład produkcyjny", "warsztat samochodowy", "firma remontowa", "zakład metalowy"] },
  { product: ["kaw", "ekspres", "herbat"], buyers: ["biuro rachunkowe", "hotel", "restauracja", "kawiarnia", "salon samochodowy", "kancelaria"] },
  { product: ["mebl biurow", "krzesł biurow", "biurk"], buyers: ["coworking", "biuro rachunkowe", "kancelaria prawna", "szkoła językowa", "agencja reklamowa"] },
  { product: ["oprogramowan", "system erp", "crm", "aplikacj"], buyers: ["biuro rachunkowe", "hurtownia", "firma transportowa", "zakład produkcyjny", "sklep internetowy"] },
  { product: ["oświetlen", "led", "lamp"], buyers: ["hala magazynowa", "zakład produkcyjny", "sklep", "warsztat samochodowy", "parking"] },
  { product: ["materiał budowlan", "cement", "cegł", "beton", "pustak"], buyers: ["firma budowlana", "deweloper", "firma remontowa", "skład budowlany"] },
  { product: ["farb", "lakier", "tynk"], buyers: ["firma malarska", "firma budowlana", "firma remontowa", "skład budowlany", "lakiernia"] },
  { product: ["stal", "pręt", "blach", "profil stalow"], buyers: ["zakład metalowy", "ślusarnia", "firma budowlana", "producent konstrukcji stalowych"] },
  { product: ["maszyn cnc", "obrabiark", "narzędzi skrawając"], buyers: ["zakład metalowy", "ślusarnia", "producent części", "narzędziownia"] },
  { product: ["części samochodow", "olej silnikow", "akumulator", "klocki hamulcow"], buyers: ["warsztat samochodowy", "serwis samochodowy", "firma transportowa", "stacja kontroli pojazdów"] },
  { product: ["opon"], buyers: ["warsztat samochodowy", "wulkanizacja", "firma transportowa", "wypożyczalnia samochodów"] },
  { product: ["paliw", "karta paliwow", "adblue"], buyers: ["firma transportowa", "firma spedycyjna", "firma budowlana", "przedsiębiorstwo autobusowe"] },
  { product: ["sprzęt gastronom", "piec konwekcyjn", "zmywark przemysłow", "lodówk przemysłow"], buyers: ["restauracja", "hotel", "catering", "pizzeria", "stołówka"] },
  { product: ["mięs", "warzyw", "owoc", "nabiał", "żywnoś"], buyers: ["restauracja", "hotel", "catering", "sklep spożywczy", "stołówka"] },
  { product: ["napoj", "wod butelkowan", "wod mineraln"], buyers: ["biurowiec", "restauracja", "sklep spożywczy", "hotel", "siłownia"] },
  { product: ["tekstyli hotelow", "pościel", "ręcznik", "obrus"], buyers: ["hotel", "pensjonat", "restauracja", "pralnia", "spa"] },
  { product: ["kosmetyk profesjonaln", "farb do włosów", "lakier hybrydow"], buyers: ["salon fryzjerski", "salon kosmetyczny", "barber", "spa", "studio paznokci"] },
  { product: ["sprzęt medyczn", "rękawiczki jednorazow", "materiał stomatologiczn"], buyers: ["gabinet stomatologiczny", "przychodnia", "gabinet weterynaryjny", "gabinet fizjoterapii"] },
  { product: ["tonery", "toner", "drukark", "papier ksero", "artykuł biurow"], buyers: ["biuro rachunkowe", "kancelaria", "szkoła", "urząd", "biuro nieruchomości"] },
  { product: ["fotowoltai", "panel słoneczn", "pompa ciepła", "magazyn energii"], buyers: ["gospodarstwo rolne", "zakład produkcyjny", "hala magazynowa", "hotel", "chłodnia"] },
  { product: ["nawoz", "środk ochrony roślin", "nasion"], buyers: ["gospodarstwo rolne", "szkółka roślin", "ogrodnictwo", "sad"] },
  { product: ["pasz"], buyers: ["ferma drobiu", "ferma trzody", "gospodarstwo rolne", "stadnina koni"] },
  { product: ["wózk widłow", "regał magazynow", "transporter"], buyers: ["magazyn", "hurtownia", "zakład produkcyjny", "firma logistyczna"] },
  { product: ["monitoring", "alarm", "kamer", "ochron"], buyers: ["magazyn", "sklep", "stacja paliw", "hotel", "parking"] },
  { product: ["sprzątan", "mycie okien"], buyers: ["biurowiec", "hotel", "przychodnia", "sklep", "szkoła prywatna"] },
  { product: ["catering"], buyers: ["biurowiec", "zakład produkcyjny", "szkoła prywatna", "przedszkole"] },
  { product: ["szkoleń bhp", "szkolenia bhp", "szkoleni"], buyers: ["firma budowlana", "zakład produkcyjny", "firma transportowa", "magazyn"] },
  { product: ["drewn", "płyt meblow", "sklejk"], buyers: ["stolarnia", "producent mebli", "firma budowlana", "producent okien"] },
  { product: ["reklam", "druk", "ulotk", "baner", "gadżet"], buyers: ["sklep", "restauracja", "salon samochodowy", "deweloper", "hotel"] },
  { product: ["księgowoś", "usług księgow", "kadry i płace"], buyers: ["sklep internetowy", "firma budowlana", "warsztat samochodowy", "restauracja", "gabinet stomatologiczny"] },
  { product: ["ubezpiecz", "leasing"], buyers: ["firma transportowa", "firma budowlana", "warsztat samochodowy", "gospodarstwo rolne"] },
];

const norm = (s: string) => s.toLowerCase().replace(/ł/g, "l").normalize("NFD").replace(/[̀-ͯ]/g, "");

/** Zwraca typy firm-odbiorców dla wpisanego produktu (pusta lista = nie rozpoznano). */
export function suggestBuyers(productText: string): string[] {
  const t = norm(productText);
  const out: string[] = [];
  for (const r of BUYER_RULES) {
    if (r.product.some((p) => t.includes(norm(p)))) for (const b of r.buyers) if (!out.includes(b)) out.push(b);
  }
  return out.slice(0, 8);
}
