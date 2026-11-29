import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";

test("co sprzedajesz → typy klientów → lista firm → CSV", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("TRYB DEMO")).toBeVisible();

  // brak województwa → komunikat
  await page.locator("#product").fill("palety drewniane");
  await expect(page.locator("#chips")).toContainText("magazyn logistyczny"); // podpowiedź: kto kupuje palety
  await page.locator("#start").click();
  await expect(page.locator("#msg")).toContainText("województwo");

  // odznacz jeden typ, dodaj własny
  await page.locator(".chip", { hasText: "hurtownia" }).locator("input").uncheck();
  await page.locator("#addBuyer").fill("browar");
  await page.locator("#addBuyer").press("Enter");
  await expect(page.locator("#chips")).toContainText("browar");

  await page.locator("#region").selectOption("12");
  await page.locator("#start").click();
  await expect(page.locator("#stage")).toContainText("Gotowe", { timeout: 80_000 });

  const rows = page.locator("#table tbody tr");
  expect(await rows.count()).toBeGreaterThanOrEqual(30);
  const body = page.locator("#table tbody");
  await expect(body).toContainText("magazyn logistyczny");   // kolumna "Dlaczego"
  await expect(body).not.toContainText("hurtownia");          // odznaczony typ nie był szukany
  await expect(body).toContainText("biuro@firma-1.example");  // e-mail rolowy ze strony
  await expect(body).not.toContainText("jan.kowalski");       // imienny odrzucony

  const [dl] = await Promise.all([page.waitForEvent("download"), page.locator("#exportBtn").click()]);
  const csv = readFileSync(await dl.path(), "utf-8");
  expect(csv).toContain("place_id:mock_1");
  expect(csv).toContain("biuro@firma-1.example");
  expect(csv).not.toContain("ul. Testowa"); // adres z Google nie trafia do pliku
});

test("nieznany produkt → prośba o wpisanie, kto kupuje", async ({ page }) => {
  await page.goto("/");
  await page.locator("#product").fill("xyzqw");
  await expect(page.locator("#hint")).toContainText("Nie znam tego produktu");
  await page.locator("#region").selectOption("12");
  await page.locator("#start").click();
  await expect(page.locator("#msg")).toContainText("co najmniej jeden typ");
});

test("przerwanie wyszukiwania", async ({ page }) => {
  await page.goto("/");
  await page.locator("#product").fill("kawa");
  await expect(page.locator("#chips")).toContainText("hotel");
  await page.locator("#region").selectOption("12");
  await page.locator("#start").click();
  await page.locator("#cancel").click();
  await expect(page.locator("#stage")).toContainText("Przerwane", { timeout: 30_000 });
});
