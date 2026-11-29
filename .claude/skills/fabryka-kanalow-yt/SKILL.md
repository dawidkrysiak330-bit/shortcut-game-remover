---
name: fabryka-kanalow-yt
description: "Use when Dawid wants to plan, produce, publish or review videos for one of his faceless YouTube fact channels (first one: rośliny i grzyby Polski), or to start a new channel in another topic with the same setup. Triggers: „nowy odcinek”, „zrób film o…”, „nowy kanał o…”, „raport kanału”, „plan na tydzień”."
---

# Fabryka kanałów YT – ten sam proces, różne tematy

Pisz po polsku, jednostki metryczne, kwoty w zł. Prompty do generatorów po angielsku.
Każdy kanał ma swój plik konfiguracyjny w `kanaly/<slug>.md` (szablon: `kanaly/_szablon.md`).
Przed każdą pracą przeczytaj plik kanału. Nowy kanał = skopiuj szablon i wypełnij go razem z Dawidem.

## Ograniczenie nadrzędne
Dawid ma 5–8 h tygodniowo na WSZYSTKIE projekty. Kanał musi kosztować go ≤ 2 h/tydzień:
pracujesz partiami (4–6 filmów naraz), on tylko nagrywa własne ujęcia, zatwierdza i klika „tak”.

## Narzędzia (connectory i skille)
| Etap | Narzędzie |
|---|---|
| Pomysły, ocena niszy | skill `rada-pomyslow` (tryb B), connector vidIQ (słowa kluczowe, outliers) jeśli podłączony |
| Research faktów | skill `anthropic-skills:deep-research`, WebSearch |
| Scenariusz, opis, tagi | ten skill + `marketing:content-creation` |
| Lektor | ElevenLabs `creative_generate_speech` – zawsze ten sam `voice_id` z pliku kanału |
| Obraz/wideo pomocnicze | Higgsfield `generate_image` / `generate_video` (tylko klimat, nigdy do rozpoznawania gatunku) |
| Montaż | Higgsfield Editing Room (`/editing-room`) albo CapCut u Dawida |
| Miniatury | Canva (`small-business:canva-creator`) lub Higgsfield `generate_image` |
| Prognoza | Higgsfield `virality_predictor` dla gotowego Shorta (opcjonalnie) |
| Publikacja | skill `postiz:postiz` – YouTube + TikTok + Instagram, najpierw jako szkic |
| Archiwum | Google Drive: folder `YT/<slug>/<nr>-<tytuł>/` |
| Raport | `small-business:growth-pulse` / dane z YouTube Studio |

## Pipeline jednego odcinka
1. **Temat** – z kolejki w pliku kanału. Kryterium: zaskakujący fakt + coś, co widz może sam zobaczyć/sprawdzić.
2. **Karta faktów** – 5–8 faktów, KAŻDY ze źródłem (link). Brak źródła = fakt wypada. Zapisz w folderze odcinka.
3. **Scenariusz**
   - Short (35–55 s, 9:16): hook ≤ 2 s („Ten grzyb świeci w nocy. I rośnie pod Ostrołęką.”), 3 fakty, pętla do początku, CTA tylko w opisie.
   - Długi (6–10 min, 16:9): hook 15 s, 5–7 rozdziałów, rozdziały w opisie z timestampami.
4. **Lektor** – ElevenLabs, voice_id z pliku kanału, jedna generacja; poprawki tylko zdań, nie całości.
5. **Obraz** – kolejność preferencji: (a) ujęcia Dawida, (b) Wikimedia Commons / iNaturalist z licencją CC BY/CC BY-SA (zapisz autora do opisu), (c) AI tylko jako tło/klimat.
6. **Montaż** – napisy wypalone, duże, max 6 słów na ekranie; nazwa polska + łacińska przy pierwszym pokazaniu gatunku.
7. **Miniatura + tytuł** – 3 warianty, Dawid wybiera jeden (lub test A/B w YouTube Studio).
8. **Kontrola** – checklista bezpieczeństwa z pliku kanału + zgodność z zasadami YouTube (niżej).
9. **Publikacja** – postiz jako szkice dla całej partii. Publikujesz dopiero po jednym „tak” Dawida na partię.
10. **Zapis** – link, koszt kredytów (ElevenLabs/Higgsfield), czas pracy → rejestr w pliku kanału.

## Zasady YouTube (obowiązkowe)
- Treści z realistycznym obrazem/głosem AI → zaznacz „Zmienione lub syntetyczne treści” przy publikacji.
- Monetyzacja: YouTube nie płaci za masowe, powtarzalne treści bez wkładu twórcy. Każdy film musi mieć coś unikalnego: własne ujęcia, własny komentarz, lokalny kontekst. Nie publikuj identycznego szablonu z podmienionym tematem.
- Zdjęcia i muzyka tylko z licencją; muzyka z biblioteki audio YouTube.
- Kanały: osobne konto marki (Brand Account) na każdy kanał, wszystkie pod jednym kontem Google Dawida.

## Raport tygodniowy
Opublikowane filmy, wyświetlenia, średni czas oglądania, % obejrzenia Shortów, subskrypcje, koszt na film, czas Dawida.
Na koniec: 1 rzecz do powtórzenia, 1 do zmiany, kolejka na następny tydzień.
