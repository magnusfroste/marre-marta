# Marre & Marta – städjakten

Spel för barn 4–8 år. Marre är på förskolan och måste plocka undan innan fröken
Marta ringer föräldrarna. Sakerna ska samlas i den ordning receptet visar – då
ringer jultomten och nissarna bygger en julklapp av det Marre hittat. Fler
fröknar dyker upp på varje nivå.

Live: https://marre-marta.shipholm.dev/ (shipholm), kort i katalogen på
https://www.skolappar.com/.

## Så hänger filerna ihop

* `public/app.js` – spelplan 13×9 rutor i canvas, fröknarnas rundor med BFS,
  städtakt (oredamätaren), recept och julklappar, WebAudio-ljud och svensk
  talsyntes. Styrning: flytande tumspak (dyker upp där tummen sätts), tryck-dit-gå
  via BFS, och piltangenter på tangentbord.
* `public/styles.css` – HUD, receptrad, kontroller, samtal- och klarrutor. Allt
  ryms på iPad i landskap utan sidscroll.
* `public/index.html` – SEO, Open Graph, JSON-LD och startskärm (genereras av
  `skolappar-port/start_screen.py`).
* `public/` i övrigt – ikoner (ritade av `bygg_ikoner.py`), Fredoka-typsnitt,
  manifest, robots, sitemap, `kort.png` (1200×900 till katalogen) och `og.png`.
* `Dockerfile` + `deploy/nginx.conf` – statisk sajt: `public/` kopieras rakt in i
  nginx. **index.html måste ligga i `public/`** – kopierar man bara `public/`
  in i `/usr/share/nginx/html` utan att `index.html` följer med blir det kvar
  nginx egen välkomstsida.

## Utveckla lokalt

```bash
cd public && python3 -m http.server 8420   # allt serveras från public/ direkt
```

## Publicera

```bash
git add -A && git commit -m "..." && git push
python3 ../skolappar-port/rebuild_until.py marre-marta   # väntar på built_sha == HEAD
```

Tack till Magnus Froste. Gratis, ingen inloggning, ingen reklam, inga
tredjepartsanrop – ingen data lämnar webbläsaren.

## Play it

**https://marre-marta.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/290d6694-c0c6-4ea7-a6a3-3ae8bb1df356

> Plocka undan i rätt ordning, håll dig undan för fröknarna och samla ihop till julklappar – tomten ringer när nissarna byggt klart!

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).
