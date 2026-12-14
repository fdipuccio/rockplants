import { useState } from 'react'
import QuantityStepper from '../QuantityStepper.jsx'
import AddToCartButton from '../AddToCartButton.jsx'
import { formatPrice } from '../../lib/format.js'
import { useTheme } from '../../theme/ThemeScope.jsx'
import { useCart } from '../../cart/CartContext.js'

export default function ProductCard({ p }) {
  const theme = useTheme()
  const { add } = useCart()
  const [qty, setQty] = useState(1)
  // Prodotto esaurito: il badge "Esaurito" prende il posto di quello promozionale e l'acquisto è disabilitato.
  const badge = p.available ? p.badge : 'Esaurito'
  return (
    <article className="group flex flex-col">
      <div className="relative aspect-square overflow-hidden rounded-img bg-surface">
        {p.image && <img src={p.image} alt={p.name} className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />}
        {badge && <span className="absolute left-3 top-3 rounded-full bg-bg px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em]">{badge}</span>}
      </div>
      <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
        <div className="min-w-0">
          <h3 className="text-[15px] font-semibold leading-snug lg:text-[16px]">{p.name}</h3>
          <p className="mt-0.5 truncate text-[13px] text-ink-muted">{p.sizeLabel}</p>
        </div>
        <p className="shrink-0 text-[15px] font-semibold tabular-nums lg:text-[16px]">{formatPrice(p.priceCents)}</p>
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-[auto_1fr]">
        <QuantityStepper variant={theme.components.stepper} value={qty} onChange={setQty} className="w-full sm:w-auto" disabled={!p.available} />
        <AddToCartButton small onAdd={() => { add(p.id, qty); setQty(1) }} disabled={!p.available} className="w-full px-2! text-[13px]! sm:text-[14px]!" />
      </div>
    </article>
  )
}
