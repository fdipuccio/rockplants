import { createContext, useContext } from 'react'

/**
 * Stato condiviso del catalogo:
 * { status: 'loading' | 'ready' | 'error', products, categories, activeCategory, setActiveCategory, reload }
 */
export const CatalogContext = createContext(null)

export function useCatalog() {
  const ctx = useContext(CatalogContext)
  if (!ctx) throw new Error('useCatalog va usato dentro <CatalogProvider>')
  return ctx
}
