-- Catalogo: categorie e prodotti. Prezzi in centesimi (interi), mai in virgola mobile.
-- Ordini e impostazioni arriveranno con migrazioni successive.

CREATE TABLE categories (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  slug          TEXT    NOT NULL UNIQUE,
  name          TEXT    NOT NULL,
  short_name    TEXT    NOT NULL,
  description   TEXT    NOT NULL DEFAULT '',
  image_url     TEXT,
  variety_count INTEGER CHECK (variety_count IS NULL OR variety_count >= 0),
  sort_order    INTEGER NOT NULL DEFAULT 0,
  active        INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1))
);

CREATE TABLE products (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  slug        TEXT    NOT NULL UNIQUE,
  name        TEXT    NOT NULL,
  latin_name  TEXT,
  description TEXT    NOT NULL DEFAULT '',
  category_id INTEGER NOT NULL REFERENCES categories (id),
  price_cents INTEGER NOT NULL CHECK (price_cents >= 0),
  size_label  TEXT,
  badge       TEXT,
  image_key   TEXT,
  available   INTEGER NOT NULL DEFAULT 1 CHECK (available IN (0, 1)),
  stock_qty   INTEGER CHECK (stock_qty IS NULL OR stock_qty >= 0),
  featured    INTEGER NOT NULL DEFAULT 0 CHECK (featured IN (0, 1)),
  sort_order  INTEGER NOT NULL DEFAULT 0,
  active      INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1)),
  created_at  TEXT    NOT NULL DEFAULT (datetime('now')),
  updated_at  TEXT    NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX idx_products_listing ON products (active, sort_order, id);
CREATE INDEX idx_products_category ON products (category_id);
