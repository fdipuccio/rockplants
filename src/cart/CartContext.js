import { createContext, useContext } from 'react'

/** { lines: [{product, qty}], count, totalCents, add(id, qty), setQty(id, qty), remove(id), clear(), open, setOpen } */
export const CartContext = createContext(null)

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart va usato dentro <CartProvider>')
  return ctx
}
