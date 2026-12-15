import { useCallback, useEffect, useMemo, useState } from 'react'
import { fetchCategories, fetchProducts } from './client.js'
import { CatalogContext } from './CatalogContext.js'

export default function CatalogProvider({ children }) {
  const [state, setState] = useState({ status: 'loading', products: [], categories: [] })
  const [activeCategory, setActiveCategory] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    Promise.all([fetchProducts({ signal: controller.signal }), fetchCategories({ signal: controller.signal })])
      .then(([products, categories]) => setState({ status: 'ready', products, categories }))
      .catch((err) => {
        if (err.name !== 'AbortError') setState({ status: 'error', products: [], categories: [] })
      })
    return () => controller.abort()
  }, [attempt])

  const reload = useCallback(() => {
    setState((s) => ({ ...s, status: 'loading' }))
    setAttempt((n) => n + 1)
  }, [])
  const value = useMemo(() => ({ ...state, activeCategory, setActiveCategory, reload }), [state, activeCategory, reload])

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
}
