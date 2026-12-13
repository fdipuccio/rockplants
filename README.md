# RockPlants — sito vivaio (base: tema Modern)

Sito per un'azienda agricola/vivaio: catalogo fotografico, carrello e ordini via email (nessun pagamento online).
**Stato attuale: Fasi 0 e 1** — la homepage Modern approvata, ripulita e suddivisa in componenti. Carrello, ordini, backend e dashboard sono ancora da realizzare (dati e prodotti sono dimostrativi).

Stack: React 19 · Vite · Tailwind CSS 4 · React Router. Piattaforma prevista: Cloudflare (Workers + D1 + R2).

## Avvio

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # build di produzione in dist/
```

## Struttura

```
src/
├── pages/HomePage.jsx        # compone la homepage
├── components/modern/        # sezioni della homepage Modern (Header, Hero, About, Categories, Catalog, ProductCard, HowToOrder, Footer…)
├── components/               # componenti condivisi (QuantityStepper, AddToCartButton, MobileMenu, icone)
├── data/                     # contenuti (azienda, prodotti, categorie, testi, immagini) — separati dal design
├── theme/                    # design tokens: themes/modern.js → variabili CSS (ThemeScope) → utility Tailwind (index.css)
└── index.css
public/images/                # foto dimostrative (crediti in IMAGE_CREDITS.md)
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
