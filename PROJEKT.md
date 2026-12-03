# Století v kapse – souhrn projektu

Stav k 3. 12. 2026. Tenhle soubor slouží jako předávací dokument: stačí ho nahrát do nového projektu nebo vlákna a navázat.

## O co jde

Hravá webová appka pro jednoho člověka (zatím jen pro mě), která učí české a československé dějiny **1918–2010**. Ovládá se hlavně v mobilu a má se dát přidat na plochu jako appka.

- **Tón:** stručně, jasně, příběhově, s lehkým humorem tam, kde se to hodí. U tragédií (Lidice, holocaust, Horáková, Palach) bez vtipů.
- **Motiv:** tramvajová linka, kapitoly jsou zastávky. Barvy vlajky: modrá #11457e, červená #d7141a, bílý podklad. Písmo Archivo.
- **Ikona:** červená pražská tramvaj na modrém podkladu (`icon.svg`, PNG 180/192/512).

## Kapitoly (všech 10 je napsaných a otestovaných)

| # | Období | Název | Odznak |
|---|---|---|---|
| 1 | 1918–1938 | První republika | Muž 28. října |
| 2 | 1938 | Mnichov | Řopík |
| 3 | 1939–1945 | Protektorát a válka | Parašutista |
| 4 | 1945–1948 | Cesta k Únoru | Únorový svědek |
| 5 | 1948–1967 | Padesátá léta | Úderník |
| 6 | 1968 | Pražské jaro a okupace | Ivane, jdi domů |
| 7 | 1969–1989 | Normalizace | Chatař |
| 8 | 1989 | Sametová revoluce | Klíčník |
| 9 | 1990–1998 | Transformace a rozchod | Kupónový milionář |
| 10 | 1998–2010 | NATO, EU a vlády | Evropan |

Každá kapitola má: 5–7 příběhových karet s pointou, hru **časová osa** (přetahování letopočtů k událostem, jde i ťukáním), **pravda, nebo mýtus**, **hádej osobnost** (indicie se odkrývají postupně, méně indicií = víc XP) a **boss kvíz**. Kapitoly se odemykají postupně.

## Gamifikace

- XP: 10 za správnou odpověď, u osobností 20/15/10 podle počtu indicií, +5 kombo bonus od 3 správných v řadě, +50 za dokončení kapitoly.
- Úroveň = 1 + XP / 150.
- Série dnů (streak).
- Odznaky: 1 za každou kapitolu + Bez chyby, Kombo ×5, Tři dny v kuse.
- Ke každé kapitole artefakt do sbírky (zatím jen text na konci kapitoly).
- Animace: příjezd tramvaje, posun karet, zatřesení při chybě, létající XP, kombo, konfety, razítko jízdenky.

## Technika

- Statický web bez buildu: `index.html`, `styles.css`, `app.js`, obsah v `content.json`.
- `sync.js`: přihlášení e-mailovým odkazem (Supabase Auth, PKCE), hraní bez přihlášení, sloučení lokálního a serverového postupu (bere se lepší výsledek, nic se neztratí).
- PWA: `manifest.webmanifest`, `sw.js` (offline cache, při změně zvýšit verzi `V`).
- Knihovna Supabase je přibalená v `vendor/supabase.min.js` (verze 2.45.4).

### Supabase

- Organizace: SaraKrop
- Projekt: **stoleti-v-kapse**, ID `vykavfebhehonuwnwnot`, region eu-central-1 (oddělený od projektu Výpravy, ID `tnjudqhvwrbxnkjrdzer`)
- URL: https://vykavfebhehonuwnwnot.supabase.co
- Publishable klíč: `sb_publishable_QambJZlNyY4bfnSNnmbelw_q6cyeO9k` (veřejný, smí být v prohlížeči)
- Tabulka `public.progress`: `user_id` (PK, odkaz na auth.users), `xp`, `streak`, `last_played`, `done` (jsonb, nejlepší skóre po kapitolách), `badges` (text[]), `updated_at`. RLS zapnuté, každý čte a zapisuje jen svůj řádek. Bezpečnostní kontrola bez nálezů.

### Prototyp

Hratelný prototyp jako Claude artifact: https://claude.ai/artifact/E6KXu1yXf7JEDRrheSSNhL (v artifactu nefunguje přihlášení, jen hra).

## Co zbývá

1. Založit na GitHubu veřejný repozitář **stoleti-v-kapse** a nahrát do něj tenhle kód (je připravený v gitu s prvním commitem).
2. Zapnout GitHub Pages (větev main, kořen). Alternativa pro soukromý repozitář: Vercel.
3. V Supabase nastavit Authentication → URL Configuration: Site URL a Redirect URLs na adresu z kroku 2.
4. Otevřít adresu v telefonu a přidat na plochu.

Nápady na později: sbírka artefaktů s obrázky, opakování chybných otázek, denní výzva, mapa (Sudety, Těšínsko, linie okupace).
