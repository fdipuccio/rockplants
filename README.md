# RockPlants — sito vivaio (base: tema Modern)

Sito per un'azienda agricola/vivaio: catalogo fotografico, carrello e ordini via email (nessun pagamento online).
**Stato attuale: Fase 3** — catalogo reale (Worker Cloudflare + D1 + R2), carrello nel browser, invio ordine con email di conferma al cliente e notifica al titolare, accesso del titolare con magic link e semplice elenco ordini (`/admin`). Dashboard completa e deploy sono ancora da realizzare. Nessuna risorsa Cloudflare viene creata: tutto gira in locale con `wrangler dev`.

Stack: React 19 · Vite · Tailwind CSS 4 · React Router · Cloudflare Workers (Static Assets) + D1 + R2.

## Avvio in locale

```bash
npm install
npm run db:setup:local   # crea il DB locale, applica le migrazioni (0001 catalogo, 0002 ordini e login), carica i dati dimostrativi e le foto
npm run dev              # sito su http://localhost:5173 (Vite) + API su http://localhost:8787 (Wrangler)
```

Altri comandi: `npm start` (build + Worker che serve anche il sito, come in produzione), `npm run test:api` (con il Worker acceso), `npm run visual` (confronto grafico con la baseline), `npm run build`.

## Ordini ed email (Fase 3)

- `POST /api/orders` — crea l'ordine. Il server ricalcola i prezzi dal listino e controlla disponibilità e quantità; limite di 5 ordini/ora per email; campo esca anti-bot; richiede `Content-Type: application/json` e Origin coerente.
- Le email partono dopo la risposta e non bloccano l'ordine: lo stato di invio è salvato sull'ordine e visibile in `/admin`.
- Invio tramite **Resend** (API HTTP). Servono il segreto `RESEND_API_KEY` e la variabile `MAIL_FROM`. In locale, senza chiave, le email vengono **stampate nel terminale di wrangler** (modalità `DEV_MAIL_ECHO`, attiva solo negli script `dev`). Per provare l'invio vero: copia `.dev.vars.example` in `.dev.vars`.
- Titolare: `OWNER_EMAIL` (in `wrangler.jsonc`, indirizzo del biglietto da visita) riceve le notifiche ed è l'unico indirizzo abilitato al login.

## Accesso del titolare (magic link)

`/admin/login` → inserisci l'email → arriva un link valido 15 minuti e **monouso** (nel DB solo l'hash del token). L'apertura del link usa una POST, così gli antivirus della posta non lo "consumano". La sessione dura 7 giorni (cookie HttpOnly, SameSite=Lax). In sviluppo il link compare anche a schermo. Rotte `/api/admin/*` rispondono 401 senza sessione.

## Piante e foto (`/admin/foto`)

Dopo il login il titolare apre **Foto piante** (link in alto in `/admin`): per ogni pianta può caricare, sostituire o eliminare la foto. Dal telefono può scattarla al momento. Il browser la ridimensiona (max 1600 px, JPEG) prima dell'invio; il server accetta solo JPG/PNG/WebP fino a 5 MB, controlla il formato reale, salva in R2 con chiave nuova (`products/<id>-…`) e cancella il file precedente. Dalla stessa pagina («Modifica dati») il titolare cambia nome, nome scientifico, formato, descrizione, prezzo e disponibilità (prezzi salvati in centesimi). Rotte: `GET /api/admin/products`, `PATCH /api/admin/products/:id`, `PUT|DELETE /api/admin/products/:id/image` (solo con sessione).

## API

- `GET /api/categories` · `GET /api/products` — catalogo (vedi sotto).
- `POST /api/orders` · `POST /api/auth/{request,verify,logout}` · `GET /api/auth/me` · `GET /api/admin/orders` · `PATCH /api/admin/orders/:codice` — vedi sopra.

## Catalogo (sola lettura)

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

## Attivare l'invio email degli ordini

Senza configurazione l'ordine viene salvato (visibile in `/admin`) e il sito mostra al cliente il pulsante "Invia l'ordine via email" (mailto verso `OWNER_EMAIL`). Per l'invio automatico servono:

1. Account Resend e dominio mittente verificato (record DNS SPF/DKIM).
2. `wrangler secret put RESEND_API_KEY`
3. In `wrangler.jsonc` → `vars`: `MAIL_FROM` (es. `Rock Plants <ordini@dominio.it>`), `SITE_URL`, `OWNER_EMAIL` reale.
