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
| Lektor | głos Dawida nagrany telefonem (dyktafon, cicho w pomieszczeniu, 1 podejście na scenariusz) |
| Obraz/wideo | animacja 2D generowana kodem (HTML canvas → Playwright → ffmpeg), styl z pliku kanału; szablony w `probki/zrodla/` (flat.html, pixel.html, scene.html); opcjonalnie ujęcia Dawida i zdjęcia CC/domena publiczna |
| Montaż | CapCut u Dawida (szablon kanału zapisany w CapCut) |
| Miniatury | Canva (`small-business:canva-creator`) |
| Publikacja | skill `postiz:postiz` – YouTube + TikTok + Instagram, najpierw jako szkic |
| Archiwum | Google Drive: folder `YT/<slug>/<nr>-<tytuł>/` |
| Raport | `small-business:growth-pulse` / dane z YouTube Studio |

## Pipeline jednego odcinka
1. **Temat** – z kolejki w pliku kanału. Kryterium: zaskakujący fakt + coś, co widz może sam zobaczyć/sprawdzić.
2. **Karta faktów** – 5–8 faktów, KAŻDY ze źródłem (link). Brak źródła = fakt wypada. Zapisz w folderze odcinka.
3. **Scenariusz**
   - Short (35–55 s, 9:16): hook ≤ 2 s („Ten grzyb świeci w nocy. I rośnie pod Ostrołęką.”), 3 fakty, pętla do początku, CTA tylko w opisie.
   - Długi (6–10 min, 16:9): hook 15 s, 5–7 rozdziałów, rozdziały w opisie z timestampami.
4. **Lektor** – Dawid czyta scenariusz do telefonu (Short ≈ 3 min pracy). Scenariusz pisz krótkimi zdaniami, łatwymi do przeczytania na głos.
5. **Animacja** – scena w stylu kanału (canvas, funkcja `render(t)`), render klatek Playwrightem 1080×1920 @30 fps, sklejenie ffmpeg. Sprawdź 2–3 klatki wzrokowo przed wysłaniem (czytelność napisów, nic nie ucięte, zgodność z faktami). Zdjęcia archiwalne/CC tylko z licencją, autor w opisie.
6. **Montaż** – napisy wypalone, duże, max 6 słów na ekranie; nazwa polska + łacińska przy pierwszym pokazaniu gatunku.
7. **Miniatura + tytuł** – 3 warianty, Dawid wybiera jeden (lub test A/B w YouTube Studio).
8. **Kontrola** – checklista bezpieczeństwa z pliku kanału + zgodność z zasadami YouTube (niżej).
9. **Publikacja** – postiz jako szkice dla całej partii. Publikujesz dopiero po jednym „tak” Dawida na partię.
10. **Zapis** – link, czas pracy → rejestr w pliku kanału.

## Zasady YouTube (obowiązkowe)
- Monetyzacja: YouTube nie płaci za masowe, powtarzalne treści bez wkładu twórcy. Każdy film musi mieć coś unikalnego: własny głos, własne ujęcia, własny komentarz, lokalny kontekst. Nie publikuj identycznego szablonu z podmienionym tematem.
- Zdjęcia i muzyka tylko z licencją; muzyka z biblioteki audio YouTube.
- Kanały: osobne konto marki (Brand Account) na każdy kanał, wszystkie pod jednym kontem Google Dawida.

## Raport tygodniowy
Opublikowane filmy, wyświetlenia, średni czas oglądania, % obejrzenia Shortów, subskrypcje, czas Dawida na film.
Na koniec: 1 rzecz do powtórzenia, 1 do zmiany, kolejka na następny tydzień.
