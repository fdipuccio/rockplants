import { Link } from 'react-router-dom'
import { company } from '../../data/company.js'
import { homeContent } from '../../data/homeContent.js'
import { socialIcon } from '../icons.jsx'
import Logo from './Logo.jsx'
import { container } from './layout.js'

const f = homeContent.footer

function FooterCol({ title, items, className = '' }) {
  return (
    <div className={className}>
      <h4 className="text-[13px] font-semibold">{title}</h4>
      <ul className="mt-4 space-y-2.5 text-[14.5px] text-ink-muted">
        {items.map((it) => (typeof it === 'string'
          ? <li key={it} className="whitespace-pre-wrap">{it}</li>
          : <li key={it.label}><Link to={it.to} className="hover:text-ink">{it.label}</Link></li>))}
      </ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer id="contatti" className="overflow-hidden pt-24">
      <div className={`${container} grid gap-10 sm:grid-cols-2 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-ink-muted">{f.blurb}</p>
          <div className="mt-6 flex gap-2">
            {company.social.map((s) => {
              const Icon = socialIcon[s.id]
              return <a key={s.id} href={s.href} aria-label={s.label} className="grid size-10 place-items-center rounded-full bg-surface transition-colors hover:bg-primary hover:text-primary-ink"><Icon size={18} /></a>
            })}
          </div>
        </div>
        <FooterCol title="Contatti" className="lg:col-span-3" items={[`${company.address}, ${company.city}`, company.email, `PEC: ${company.pec}`]} />
        <FooterCol title="Orari" className="lg:col-span-3" items={company.hours.map((h) => `${h.days}  ${h.time}`)} />
        <FooterCol title="Azienda" className="lg:col-span-2" items={[company.legalName, company.vat, `Cod. SDI: ${company.sdi}`, ...f.legalLinks]} />
      </div>
      <div className={`${container} mt-16 flex flex-col gap-2 border-t border-line py-6 text-[13px] text-ink-muted sm:flex-row sm:justify-between`}>
        <p>© 2027 {company.legalName} · <a href="/admin" className="underline underline-offset-2 hover:text-ink">Area titolare</a></p>
      </div>
      <p aria-hidden className="select-none whitespace-nowrap text-center font-display text-[19vw] font-extrabold leading-[0.74] tracking-[-0.07em] text-primary lg:text-[17vw]">{f.wordmark}</p>
    </footer>
  )
}
