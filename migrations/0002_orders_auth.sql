-- Ordini (richieste d'ordine, nessun pagamento online) e accesso del titolare con magic link.
-- Gli articoli copiano nome e prezzo al momento dell'ordine: il listino può cambiare senza alterare gli ordini passati.

CREATE TABLE orders (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  public_id      TEXT    NOT NULL UNIQUE,           -- codice mostrato al cliente, es. RP-7K3M9Q
  customer_name  TEXT    NOT NULL,
  customer_email TEXT    NOT NULL,
  customer_phone TEXT,
  notes          TEXT,
  total_cents    INTEGER NOT NULL CHECK (total_cents >= 0),
  status         TEXT    NOT NULL DEFAULT 'nuovo'
                 CHECK (status IN ('nuovo', 'confermato', 'pronto', 'consegnato', 'annullato')),
  customer_email_status TEXT NOT NULL DEFAULT 'pending',  -- pending | sent | failed | skipped
  owner_email_status    TEXT NOT NULL DEFAULT 'pending',
  created_at     TEXT    NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX idx_orders_created ON orders (created_at DESC, id DESC);

CREATE TABLE order_items (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id         INTEGER NOT NULL REFERENCES orders (id) ON DELETE CASCADE,
  product_id       INTEGER REFERENCES products (id) ON DELETE SET NULL,
  product_name     TEXT    NOT NULL,
  size_label       TEXT,
  unit_price_cents INTEGER NOT NULL CHECK (unit_price_cents >= 0),
  qty              INTEGER NOT NULL CHECK (qty >= 1)
);
CREATE INDEX idx_order_items_order ON order_items (order_id);

-- Magic link: si salva solo l'hash SHA-256 del token, monouso, scadenza breve.
CREATE TABLE auth_tokens (
  token_hash TEXT PRIMARY KEY,
  email      TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  expires_at TEXT NOT NULL,
  used_at    TEXT
);
CREATE INDEX idx_auth_tokens_email ON auth_tokens (email, created_at);

CREATE TABLE sessions (
  token_hash TEXT PRIMARY KEY,
  email      TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  expires_at TEXT NOT NULL
);
