import { useState } from 'react'
import MobileMenu from '../MobileMenu.jsx'
import { navigation } from '../../data/company.js'
import { CartIcon, MenuIcon, Search } from '../icons.jsx'
import { useCart } from '../../cart/CartContext.js'
import Logo from './Logo.jsx'
import { container } from './layout.js'

export default function Header() {
  const [open, setOpen] = useState(false)
  const cart = useCart()
  return (
    <>
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className={`${container} flex h-16 items-center justify-between lg:h-[72px]`}>
        <Logo />
        <nav className="hidden items-center gap-1 rounded-full bg-surface p-1 text-[14px] font-medium lg:flex">
          {navigation.map((n) => (
            <a key={n.label} href={n.href} className={`rounded-full px-4 py-2 transition-colors ${n.active ? 'bg-bg text-ink shadow-[0_1px_2px_rgba(0,0,0,.06)]' : 'text-ink-muted hover:text-ink'}`}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button className="hidden size-10 place-items-center rounded-full text-ink-muted hover:bg-surface lg:grid" aria-label="Cerca"><Search size={19} /></button>
          <button type="button" onClick={() => cart.setOpen(true)} aria-label={`Apri il carrello, ${cart.count} articoli`} className="flex h-10 items-center gap-2 rounded-full border border-line pl-3 pr-1.5 text-[14px] font-medium hover:border-ink/30">
            <CartIcon size={18} />
            <span className="hidden sm:inline">Carrello</span>
            <span className="grid size-7 place-items-center rounded-full bg-primary text-[12px] font-semibold text-primary-ink">{cart.count}</span>
          </button>
          <button className="grid size-10 place-items-center rounded-full bg-surface lg:hidden" onClick={() => setOpen(true)} aria-label="Apri menu"><MenuIcon size={20} /></button>
        </div>
      </div>
    </header>
    {/* Fuori dall'header: il backdrop-blur dell'header farebbe da contenitore al menu fixed, riducendolo all'altezza della barra. */}
    <MobileMenu open={open} onClose={() => setOpen(false)} className="bg-bg text-ink" linkClassName="font-display text-[40px] font-bold tracking-tight leading-none" />
    </>
  )
}
