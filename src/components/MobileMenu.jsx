import { navigation } from '../data/company.js'
import { CloseIcon } from './icons.jsx'

/** Pannello menu mobile generico: lo stile viene passato dal mockup. */
export default function MobileMenu({ open, onClose, className = '', linkClassName = '', children }) {
  if (!open) return null
  return (
    <div className={`fixed inset-0 z-[90] flex h-dvh flex-col overflow-y-auto p-6 lg:hidden ${className}`}>
      <button type="button" onClick={onClose} aria-label="Chiudi menu" className="ml-auto grid size-11 place-items-center">
        <CloseIcon size={26} />
      </button>
      <nav className="mt-8 flex flex-col gap-5">
        {navigation.map((n) => (
          <a key={n.label} href={n.href} onClick={onClose} className={linkClassName}>{n.label}</a>
        ))}
      </nav>
      {children}
    </div>
  )
}
