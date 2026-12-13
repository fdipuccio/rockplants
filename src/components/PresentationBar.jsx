import { Link, useLocation } from 'react-router-dom'
import { themes } from '../theme/index.js'
import { ArrowLeft } from './icons.jsx'

/**
 * Barra flottante usata SOLO per la presentazione al cliente: torna all'indice
 * e passa da una proposta all'altra. Nascosta con ?clean (screenshot).
 */
export default function PresentationBar({ current }) {
  const { search } = useLocation()
  if (search.includes('clean')) return null
  return (
    <div className="fixed bottom-4 left-1/2 z-[100] -translate-x-1/2 font-deck">
      <nav className="flex items-center gap-1 rounded-full bg-deck-ink/90 p-1.5 text-[13px] text-white shadow-2xl backdrop-blur">
        <Link to="/" className="flex items-center gap-2 rounded-full px-3 py-2 hover:bg-white/10">
          <ArrowLeft size={15} /> <span className="hidden sm:inline">Tutte le proposte</span>
        </Link>
        <span className="mx-1 h-5 w-px bg-white/20" />
        {themes.map((t) => (
          <Link
            key={t.id}
            to={`/mockup-${t.number}`}
            title={t.name}
            className={`grid size-9 place-items-center rounded-full font-semibold transition-colors ${t.number === current ? 'bg-white text-deck-ink' : 'hover:bg-white/10'}`}
          >
            {t.number}
          </Link>
        ))}
      </nav>
    </div>
  )
}
