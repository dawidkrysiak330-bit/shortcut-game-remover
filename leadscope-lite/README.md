# LeadScope Lite — znajdź klientów

Prosta strona: **wpisujesz, co sprzedajesz, wybierasz województwo, klikasz „Szukaj klientów”.**

1. Program podpowiada, jakie firmy kupują Twój produkt (np. „palety” → magazyny, firmy logistyczne, producenci mebli).
   Podpowiedzi pochodzą z wbudowanego słownika (`src/buyers.ts`, bez AI, za darmo). Możesz je odznaczyć albo dopisać własne.
2. Szuka takich firm w województwie przez **oficjalne Google Places API**.
3. Odwiedza ich strony www i dopisuje NIP, firmowy e-mail (biuro@, info@…) i telefon; oficjalną nazwę dopisuje z Białej listy VAT.
4. Pokazuje listę: firma, dlaczego może kupić, telefon, e-mail, www, NIP — i pozwala pobrać ją jako CSV.

Gdy produktu nie ma w słowniku, strona prosi o wpisanie, kto go kupuje. Słownik możesz rozbudowywać — to zwykła lista w `src/buyers.ts`.

**Podgląd online (demo):** `node scripts/build-preview.ts podglad.html` tworzy jeden plik HTML z fikcyjnymi firmami, bez serwera.

Wersja docelowa (ICP z AI, rejestry GUS/KRS, scoring %, karta leada, wielu klientów) jest w katalogu [`../leadscope`](../leadscope). Lite korzysta z jej kodu (normalizacja NIP/telefonu, robots.txt, regiony), więc nic nie trzeba przepisywać przy przejściu.

## Uruchomienie krok po kroku

**Wymagania:** Node.js **22.18 lub nowszy** (https://nodejs.org — wybierz wersję LTS). Sprawdź: `node --version`.
Katalog `leadscope` musi leżeć obok `leadscope-lite` (tak jak w repozytorium).

### Tryb demo (bez klucza, dane fikcyjne)
```bash
cd leadscope-lite
npm run demo
```
Otwórz http://localhost:8787, wpisz frazy, wybierz „małopolskie”, kliknij **Szukaj**.

### Z prawdziwymi danymi
1. Klucz Google: https://console.cloud.google.com/ → utwórz projekt → włącz **Places API (New)** → *Credentials* → *Create API key*.
   Ogranicz klucz do „Places API (New)”. Wymagane jest konto rozliczeniowe.
2. Skopiuj `.env.example` jako `.env` i wklej klucz w `GOOGLE_PLACES_API_KEY`.
3. `npm start` → http://localhost:8787

## Jak zostać w 100% za darmo

| Element | Koszt |
|---|---|
| Strony www firm, Biała lista VAT | bezpłatne |
| Google Places API | bezpłatne do miesięcznej darmowej puli, potem płatne |

**Google — co wiem i czego nie mogłem sprawdzić.** Z mojej wiedzy (stan z 2025 r.): Google zastąpił miesięczny kredyt $200
darmowymi limitami na każdy rodzaj zapytania. Wyszukiwanie z polami www i telefon należy do kategorii **Enterprise**: około
**1000 darmowych zapytań miesięcznie**, powyżej — rzędu $35 za 1000. Tego nie dało się zweryfikować z miejsca, w którym powstał kod.
**Sprawdź w Google Cloud Console → Billing / cennik**: https://developers.google.com/maps/billing-and-pricing/pricing

**Zabezpieczenia przed kosztami (zrób oba):**
1. **W programie** — `GOOGLE_MONTHLY_REQUEST_LIMIT=900` w `.env`. Program liczy zapytania w pliku `.usage.json` i po osiągnięciu
   limitu przestaje pytać Google (pokazuje firmy zebrane do tej pory). Licznik zeruje się z nowym miesiącem i przetrwa restart programu.
2. **W Google** — Cloud Console → *APIs & Services* → *Places API (New)* → *Quotas* → ustaw limit dzienny zapytań Text Search
   (np. 30/dzień ≈ 900/mies.). To twarda blokada po stronie Google, działa nawet gdy program się pomyli.
   Uwaga: *budżet i alerty* w Billing tylko **powiadamiają**, nie blokują wydatków.

Google wymaga podpięcia karty do konta rozliczeniowego nawet przy korzystaniu wyłącznie z darmowej puli.

**Ile to wyszukiwań?** Jedno wyszukiwanie = do 3 zapytań na frazę (+1, jeśli podasz miasto). Przy 900 zapytaniach:
5 fraz → ok. 60 wyszukiwań miesięcznie, każde do ~300 wyników przed deduplikacją. Strona pokazuje zużycie puli i szacunek przed startem.

### Test
```bash
npm install
npx playwright install chromium
npm test
```
Test działa w trybie demo i sprawdza: region obowiązkowy, ≥30 firm, deduplikację między frazami, respektowanie robots.txt i blokad (403), odrzucanie imiennych e-maili, filtr województwa, eksport bez treści Google, przerwanie wyszukiwania.

## Zasady wbudowane w program
- **Tylko oficjalne API Google.** Żadnego „klikania” w Mapy, omijania CAPTCHA ani limitów.
- **Treści z Google** (nazwa, adres, telefon, ocena z Map) są **tylko do podglądu**, trzymane wyłącznie w pamięci, kasowane po 1 godzinie lub po wyłączeniu programu. **Nie trafiają do eksportu CSV** — eksport zawiera `place_id` i link do Map. Atrybucja „© Google Maps” pod tabelą.
  Warunki przechowywania danych Google **sprawdź w aktualnym regulaminie** (https://cloud.google.com/maps-platform/terms — także wersja dla EOG).
- **Strony www:** `robots.txt` respektowany, User-Agent `LeadScopeLite/0.1 (+BOT_INFO_URL)`, max 4 podstrony na firmę, 1,5 s przerwy, odpowiedź 401/403/429 lub CAPTCHA = rezygnacja.
- **Minimalizacja danych (RODO):** zapisujemy tylko adresy rolowe (biuro@, info@…), imienne (jan.kowalski@) są odrzucane. Z Białej listy nie pobieramy rachunków ani osób.
- **Art. 398 Prawa komunikacji elektronicznej:** program nie wysyła e-maili i nie dzwoni; na stronie jest ostrzeżenie, że pierwszy kontakt marketingowy e-mail/telefon wymaga uprzedniej zgody — także w B2B.
- Serwer nasłuchuje tylko na `localhost` (nie jest dostępny z sieci).

## Ograniczenia
- Google zwraca max ok. 60 wyników na frazę (3 strony × 20) — więcej firm = więcej fraz lub kilka miast. **ZWERYFIKUJ** limit w dokumentacji Places API.
- Biała lista ma dzienne limity zapytań (**ZWERYFIKUJ**: https://wl-api.mf.gov.pl/) — przy dużych wyszukiwaniach część firm może zostać bez uzupełnienia.
- Program nie ocenia trafności (brak scoringu) — to robi wersja docelowa.
- Endpointy i limity opisano z wiedzy ogólnej — środowisko, w którym powstał kod, nie miało dostępu do dokumentacji Google ani MF. Sprawdzone uruchomieniem: tryb demo + testy E2E.
