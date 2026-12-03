# Století v kapse

Hravá webová appka, která učí české a československé dějiny 1918–2010. Deset kapitol jako zastávky tramvajové linky: příběhové karty, časová osa s přetahováním, pravda/mýtus, hádání osobností a boss kvíz. XP, úrovně, série dnů, odznaky.

## Jak to funguje

- Čistý statický web bez buildu: `index.html`, `styles.css`, `app.js`.
- Obsah všech kapitol je v `content.json`. Úprava textu = úprava tohoto souboru.
- Přihlášení e-mailovým odkazem a ukládání postupu přes Supabase (`sync.js`, `config.js`).
- Bez přihlášení se hraje taky, postup se pak drží jen v prohlížeči. Po přihlášení se oba stavy sloučí a nic se neztratí.
- Instalace na plochu (PWA) a offline režim přes `manifest.webmanifest` a `sw.js`.

## Supabase

Projekt `stoleti-v-kapse` (region eu-central-1), oddělený od projektu Výpravy.

Tabulka `public.progress`, jeden řádek na uživatele: `xp`, `streak`, `last_played`, `done` (nejlepší skóre po kapitolách), `badges`. Row Level Security: každý čte a zapisuje jen svůj řádek.

Po nasazení je potřeba v Supabase nastavit **Authentication → URL Configuration**: Site URL a Redirect URLs na adresu, kde appka běží. Jinak odkaz z e-mailu povede na localhost.

## Lokální spuštění

```
python3 -m http.server 8000
```

a otevřít http://localhost:8000.

## Formát obsahu

Každá kapitola má `items` v tomto pořadí: příběhy (`story`), časová osa (`order`), pravda/mýtus (`tf`), osobnosti (`who`), boss kvíz (`mc`). U `who` a `mc` je `a` index správné odpovědi, u `tf` je `a` true/false. Údaje v `order` musí být v rámci jedné hry unikátní.

Při změně souborů zvyš verzi cache `V` v `sw.js`, aby se nová verze dostala i do nainstalované appky.
