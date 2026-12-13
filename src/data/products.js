import { productImage } from './images.js'

// Prodotti DIMOSTRATIVI. Ogni fotografia = una singola tipologia acquistabile.
export const products = [
  { id: 'lavanda', name: 'Lavanda', latin: 'Lavandula angustifolia', size: 'Vaso Ø 14 cm', price: 6.5, category: 'aromatiche', badge: 'Di stagione' },
  { id: 'arancio', name: 'Arancio Tarocco', latin: 'Citrus sinensis', size: 'Vaso Ø 24 cm · h 120 cm', price: 38, category: 'frutto', badge: 'Coltivato da noi' },
  { id: 'bosso', name: 'Bosso a sfera', latin: 'Buxus sempervirens', size: 'Vaso Ø 22 cm', price: 24, category: 'giardino' },
  { id: 'basilico', name: 'Basilico genovese', latin: 'Ocimum basilicum', size: 'Vaso Ø 12 cm', price: 2.9, category: 'aromatiche' },
  { id: 'ficus', name: 'Ficus lyrata', latin: 'Ficus lyrata', size: 'Vaso Ø 21 cm · h 90 cm', price: 42, category: 'ornamentali', badge: 'Novità' },
  { id: 'orchidea', name: 'Orchidea Phalaenopsis', latin: 'Phalaenopsis', size: 'Vaso Ø 12 cm', price: 16.9, category: 'ornamentali' },
  { id: 'monstera', name: 'Monstera deliciosa', latin: 'Monstera deliciosa', size: 'Vaso Ø 19 cm', price: 29, category: 'ornamentali' },
  { id: 'menta', name: 'Menta piperita', latin: 'Mentha × piperita', size: 'Vaso Ø 12 cm', price: 3.2, category: 'aromatiche' },
  { id: 'sansevieria', name: 'Sansevieria', latin: 'Dracaena trifasciata', size: 'Vaso Ø 17 cm', price: 18.5, category: 'ornamentali' },
  { id: 'bonsai', name: 'Bonsai di ginepro', latin: 'Juniperus chinensis', size: 'Vaso in ceramica', price: 45, category: 'ornamentali', badge: 'Pezzo unico' },
].map((p) => ({ ...p, image: productImage(p.id) }))

const byId = Object.fromEntries(products.map((p) => [p.id, p]))
export const pickProducts = (ids) => ids.map((id) => byId[id])

export const formatPrice = (value) =>
  new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(value)
