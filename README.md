# RockPlants — sito vivaio (base: tema Modern)

Sito per un'azienda agricola/vivaio: catalogo fotografico, carrello e ordini via email (nessun pagamento online).
**Stato attuale: Fase 2** — catalogo reale: la homepage Modern legge prodotti e categorie da un Worker Cloudflare (D1 + R2), in locale. Carrello, ordini, dashboard e deploy sono ancora da realizzare. Nessuna risorsa Cloudflare viene creata: tutto gira in locale con `wrangler dev`.

Stack: React 19 · Vite · Tailwind CSS 4 · React Router · Cloudflare Workers (Static Assets) + D1 + R2.

## Avvio in locale

```bash
npm install
npm run db:setup:local   # crea il DB locale, applica le migrazioni, carica i dati dimostrativi e le foto
npm run dev              # sito su http://localhost:5173 (Vite) + API su http://localhost:8787 (Wrangler)
```

Altri comandi: `npm start` (build + Worker che serve anche il sito, come in produzione), `npm run test:api` (con il Worker acceso), `npm run visual` (confronto grafico con la baseline), `npm run build`.

## API (sola lettura, Fase 2)

- `GET /api/categories` · `GET /api/products` — prezzi in centesimi interi, solo prodotti attivi.
- `GET /img/<chiave>` — foto prodotto da R2 (cache immutabile, ETag).

## Struttura

```
src/
├── pages/HomePage.jsx        # compone la homepage
├── components/modern/        # sezioni della homepage Modern (Header, Hero, About, Categories, Catalog, ProductCard, HowToOrder, Footer…)
├── components/               # componenti condivisi (QuantityStepper, AddToCartButton, MobileMenu, icone)
├── data/                     # contenuti (azienda, prodotti, categorie, testi, immagini) — separati dal design
├── theme/                    # design tokens: themes/modern.js → variabili CSS (ThemeScope) → utility Tailwind (index.css)
└── index.css
worker/                       # API Cloudflare Worker (routes/, lib/)
migrations/                   # schema D1
seed/                         # dati e foto dimostrativi (solo sviluppo)
public/images/                # immagini di brand/categorie (crediti in IMAGE_CREDITS.md)
```

I componenti non contengono colori fissi: colori, font, raggi e stile dei pulsanti si cambiano in `src/theme/themes/modern.js`.

## Regola: il design Modern non deve cambiare

Il riferimento visivo è in `tests/visual/baseline/` (desktop 1440 px e mobile 390 px, pagina intera).
Dopo ogni modifica che non vuole cambiare l'aspetto:

```bash
npm run dev                      # in un terminale
npm run visual                   # in un altro: deve stampare "IDENTICO" per desktop e mobile
```

Servono Playwright (`npm i -D playwright && npx playwright install chromium`) e Python con Pillow (`pip install pillow`).
`npm run visual:update` sostituisce il riferimento: usarlo solo quando una modifica grafica è stata approvata.

## Immagini

Foto dimostrative Unsplash (Unsplash License) e una CC0: elenco e licenze in [IMAGE_CREDITS.md](./IMAGE_CREDITS.md). Da sostituire con foto reali.
