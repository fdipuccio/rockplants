// Dati dell'azienda usati nelle email e indirizzo del sito. Dati reali da biglietto da visita. In produzione impostare SITE_URL e OWNER_EMAIL in wrangler.jsonc.
export const company = { name: 'Rock Plants srls', email: 'ciro.brl79@gmail.com' }

export const ownerEmail = (env) => (env.OWNER_EMAIL || company.email).trim().toLowerCase()

/** Indirizzo pubblico del sito, senza barra finale. */
export const siteUrl = (env, request) => (env.SITE_URL || request.headers.get('Origin') || new URL(request.url).origin).replace(/\/+$/, '')
