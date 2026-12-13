import { useState } from 'react'
import { Check } from './icons.jsx'

/**
 * Pulsante "Aggiungi al carrello" con solo feedback visivo (nessun carrello reale).
 * Lo stile arriva dalle classi .btn* definite in index.css e alimentate dai token.
 */
export default function AddToCartButton({ variant = 'primary', className = '', icon = null, label = 'Aggiungi al carrello', small = false }) {
  const [added, setAdded] = useState(false)
  const onClick = () => {
    setAdded(true)
    setTimeout(() => setAdded(false), 1400)
  }
  return (
    <button type="button" onClick={onClick} className={`btn btn-${variant} ${small ? 'btn-sm' : ''} ${className}`}>
      {added ? <Check size={16} /> : icon}
      <span>{added ? 'Aggiunto' : label}</span>
    </button>
  )
}
