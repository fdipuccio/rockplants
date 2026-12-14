// Dati dell'azienda usati nelle email e indirizzo del sito. Valori dimostrativi: da sostituire con quelli reali
// (company.name/email) e, in produzione, impostare SITE_URL e OWNER_EMAIL in wrangler.jsonc.
export const company = { name: 'Le Radici', email: 'ordini@leradici-demo.it' }

export const ownerEmail = (env) => (env.OWNER_EMAIL || company.email).trim().toLowerCase()

/** Indirizzo pubblico del sito, senza barra finale. */
export const siteUrl = (env, request) => (env.SITE_URL || request.headers.get('Origin') || new URL(request.url).origin).replace(/\/+$/, '')
