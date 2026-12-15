import { useState } from 'react'
import { Minus, Plus } from './icons.jsx'

/**
 * Selettore quantità puramente visivo. L'aspetto è guidato dal token
 * `components.stepper` del tema: 'pill' | 'boxed' | 'square' | 'line'.
 */
const variants = {
  pill: {
    wrap: 'rounded-full border border-line bg-light h-11 px-1.5 gap-1',
    btn: 'size-8 rounded-full hover:bg-surface-alt text-ink',
    value: 'w-6 text-[0.95rem] font-medium',
  },
  boxed: {
    wrap: 'rounded-input border border-line h-11 bg-bg',
    btn: 'h-full w-10 hover:bg-surface text-ink',
    value: 'w-7 text-sm font-semibold tabular-nums',
  },
  square: {
    wrap: 'border-2 border-ink/80 h-11 bg-light rounded-input',
    btn: 'h-full w-10 hover:bg-surface-alt text-ink',
    value: 'w-8 text-base font-bold font-display border-x-2 border-ink/80 h-full',
  },
  line: {
    wrap: 'h-11 gap-3 border-b border-ink/30',
    btn: 'size-8 text-ink/70 hover:text-primary',
    value: 'w-6 font-display text-lg',
  },
}

export default function QuantityStepper({ variant = 'boxed', initial = 1, value, onChange, min = 1, max = 99, className = '', size, disabled = false }) {
  // Non controllato (solo `initial`) oppure controllato (`value` + `onChange`).
  const [inner, setInner] = useState(initial)
  const qty = value ?? inner
  const setQty = (fn) => {
    const next = Math.min(max, Math.max(min, typeof fn === 'function' ? fn(qty) : fn))
    if (value === undefined) setInner(next)
    onChange?.(next)
  }
  const v = variants[variant]
  return (
    <div className={`inline-flex items-center justify-between select-none ${v.wrap} ${disabled ? 'opacity-50' : ''} ${className}`}>
      <button type="button" disabled={disabled} aria-label="Diminuisci quantità" onClick={() => setQty((q) => q - 1)} className={`grid place-items-center transition-colors ${v.btn}`}>
        <Minus size={size ?? 16} />
      </button>
      <span className={`grid place-items-center text-center ${v.value}`} aria-live="polite">{qty}</span>
      <button type="button" disabled={disabled} aria-label="Aumenta quantità" onClick={() => setQty((q) => q + 1)} className={`grid place-items-center transition-colors ${v.btn}`}>
        <Plus size={size ?? 16} />
      </button>
    </div>
  )
}
