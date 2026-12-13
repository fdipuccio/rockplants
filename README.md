# Le Radici — Proposte grafiche homepage

Quattro mockup statici della homepage per un'azienda agricola e vivaio (catalogo con carrello e ordine via email, senza pagamento online).
Progetto isolato: **React 19 + Vite + Tailwind CSS v4 + React Router**.

> Nome azienda, testi, prezzi e contatti sono **dimostrativi**. Le interazioni (quantità, "Aggiungi al carrello", menu mobile) sono solo visive: non ci sono backend, carrello reale, email o pagamenti.

## Avvio

```bash
npm install
npm run dev          # http://localhost:5173
```

| Percorso    | Contenuto                                  |
|-------------|--------------------------------------------|
| `/`         | Pagina di presentazione con le 4 proposte  |
| `/mockup-1` | Natural Elegance                           |
| `/mockup-2` | Modern Minimal                             |
| `/mockup-3` | Rustic Tradition                           |
| `/mockup-4` | Premium Botanical                          |

In ogni mockup una piccola barra flottante permette di tornare all'indice o passare da una proposta all'altra (solo per la presentazione; si nasconde aggiungendo `?clean` all'URL).

Build statica: `npm run build` → cartella `dist/` (pubblicabile su qualsiasi hosting statico con fallback SPA su `index.html`).

## Screenshot

Nella cartella `screenshots/`:

- `screenshots/desktop/mockup-N-desktop.png`: pagina intera a 1440 px (risoluzione retina 2×)
- `screenshots/mobile/mockup-N-mobile.png`: pagina intera a 390 px (iPhone, 2×)
- `index-*.png`: la pagina di presentazione

Per rigenerarli (serve Playwright: `npm i -D playwright && npx playwright install chromium`):

```bash
npm run build && npx vite preview --port 4173
npm run screenshots   # screenshot completi
npm run previews      # anteprime usate dalla pagina "/"
```

## Le 4 direzioni a confronto

| | 1 · Natural Elegance | 2 · Modern Minimal | 3 · Rustic Tradition | 4 · Premium Botanical |
|---|---|---|---|---|
| **Palette** | Oliva, beige, bianco caldo | Bianco, verde scuro, grigio, salvia | Terracotta, verde bosco, crema, marrone | Verde quasi nero, antracite, avorio, oro |
| **Font** | Cormorant Garamond + Jost | Inter Tight + Inter | Fraunces + Source Sans 3 + Caveat (note a mano) | Bodoni Moda + Manrope |
| **Header** | Menu a sinistra, logo centrato, carrello tondo | Sticky, menu a "pillola" centrale, carrello con contatore | Barra servizi verde, timbro circolare centrato, menu tra filetti doppi | Trasparente sopra la foto, logo spaziato, menu maiuscolo, "Carrello (02)" |
| **Hero** | Testo a sinistra + foto ad arco, badge rotondo, forme organiche | Titolo enorme con foto "in linea", immagine panoramica, numeri chiave | Impaginazione editoriale, foto come stampe con nastro adesivo, bollino prezzi | Foto a tutto schermo, titolo serif gigante, testo verticale |
| **Foto** | Archi e cerchi, angoli morbidi | Rettangoli puliti con angoli leggeri | Cornici bianche, leggermente ruotate, tono caldo (seppia) | Al vivo, tono scuro e contrastato, angoli vivi |
| **Categorie** | Archi sfalsati (carosello su mobile) | Griglia di riquadri con freccia | Cornici doppie con numerazione romana (lista su mobile) | Griglia asimmetrica con testi sopra le foto |
| **Scheda prodotto** | Card morbida, contatore a pillola, pulsante arrotondato | Essenziale, contatore squadrato, pulsante pieno | Cartellino con bollino prezzo, contatore marcato, pulsante maiuscolo | Prodotto in evidenza + griglia sfalsata, contatore a linea, pulsante-link oro |
| **Come ordinare** | Numeri romani in cerchi, linea tratteggiata | 4 card su pannello grigio con icone | Fascia verde, cerchi e frecce disegnati a mano | Elenco editoriale su avorio |
| **Mobile** | Prodotti in carosello orizzontale | Griglia a 2 colonne | Schede a lista (foto a sinistra) | Schede a colonna singola, immagini grandi |

## Struttura e configurabilità

```
src/
├── data/                 # CONTENUTI (separati dal design)
│   ├── company.js        # nome, contatti, orari, social, menu
│   ├── products.js       # prodotti, prezzi, formattazione €
│   ├── categories.js
│   ├── content.js        # testi di hero, chi siamo, passaggi dell'ordine
│   └── images.js         # mappa centralizzata delle immagini
├── theme/                # DESIGN TOKENS
│   ├── themes/*.js       # un file per proposta: colori, font, raggi, pulsanti, varianti dei componenti
│   ├── index.js          # themeToCssVars(): tema → variabili CSS
│   ├── ThemeScope.jsx    # applica il tema al sottoalbero
│   └── fonts.js          # font self-hosted (@fontsource)
├── index.css             # mappa le variabili CSS su utility Tailwind semantiche + classi .btn
├── components/           # componenti condivisi (contatore quantità, pulsante carrello, icone, menu mobile)
├── mockups/<tema>/       # layout specifico di ogni proposta
└── pages/Gallery.jsx     # pagina indice
```

**Come funzionano i token:** ogni file in `theme/themes/` definisce colori semantici (`bg`, `surface`, `ink`, `primary`, `accent`, `dark`, `light`…), font (`display`, `body`, `accent`), raggi (`btn`, `card`, `img`), stile dei pulsanti (padding, maiuscolo, spaziatura, spessore del bordo) e varianti dei componenti (`stepper: pill | boxed | square | line`).
`ThemeScope` li trasforma in variabili CSS, che `index.css` espone come utility Tailwind (`bg-surface`, `text-ink`, `font-display`, `rounded-card`, `btn btn-primary`…).
**I componenti non contengono colori fissi:** cambiando un valore nel file del tema si aggiorna l'intera homepage.

Per il sito definitivo:
1. si sceglie la proposta e si tiene il suo file tema (eventualmente caricandolo da JSON o da un pannello di configurazione);
2. si sostituiscono i file in `data/` con dati reali (o con il caricamento dal catalogo);
3. si sostituiscono logo e foto (`data/images.js`, `public/images/`).

## Immagini

Fotografie da Unsplash (Unsplash License, uso commerciale gratuito) e una da rawpixel (CC0), salvate in locale in `public/images/`.
Elenco completo con fonte e licenza: **[IMAGE_CREDITS.md](./IMAGE_CREDITS.md)**. Per il sito definitivo si consiglia di usare fotografie reali dell'azienda.
