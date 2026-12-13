import { useState } from 'react'
import ThemeScope from '../../theme/ThemeScope.jsx'
import theme from '../../theme/themes/minimal.js'
import PresentationBar from '../../components/PresentationBar.jsx'
import MobileMenu from '../../components/MobileMenu.jsx'
import QuantityStepper from '../../components/QuantityStepper.jsx'
import AddToCartButton from '../../components/AddToCartButton.jsx'
import { company, navigation, cartDemoCount } from '../../data/company.js'
import { categories } from '../../data/categories.js'
import { pickProducts, formatPrice } from '../../data/products.js'
import { hero, about, orderSteps, sectionTitles } from '../../data/content.js'
import { images } from '../../data/images.js'
import { ArrowRight, ArrowUpRight, CartIcon, MenuIcon, Search, Check, Sprout, Send, Phone, Leaf, socialIcon } from '../../components/icons.jsx'

const featured = pickProducts(['monstera', 'sansevieria', 'ficus', 'lavanda', 'menta', 'bonsai', 'arancio', 'bosso'])
const container = 'mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-10'
const stepIcons = [Leaf, CartIcon, Send, Phone]

function Logo() {
  return (
    <a href="#" className="flex items-center gap-2.5">
      <span className="grid size-8 place-items-center rounded-[9px] bg-primary text-primary-ink">
        <Sprout size={18} stroke={1.9} />
      </span>
      <span className="font-display text-[19px] font-bold tracking-[-0.03em]">
        le radici<span className="text-ink-muted font-medium">.</span>
      </span>
    </a>
  )
}

function Label({ n, children }) {
  return (
    <p className="flex items-center gap-2 text-[13px] font-medium text-ink-muted">
      <span className="font-display tabular-nums text-ink">({n})</span> {children}
    </p>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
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
          <a href="#" className="flex h-10 items-center gap-2 rounded-full border border-line pl-3 pr-1.5 text-[14px] font-medium hover:border-ink/30">
            <CartIcon size={18} />
            <span className="hidden sm:inline">Carrello</span>
            <span className="grid size-7 place-items-center rounded-full bg-primary text-[12px] font-semibold text-primary-ink">{cartDemoCount}</span>
          </a>
          <button className="grid size-10 place-items-center rounded-full bg-surface lg:hidden" onClick={() => setOpen(true)} aria-label="Apri menu"><MenuIcon size={20} /></button>
        </div>
      </div>
      <MobileMenu open={open} onClose={() => setOpen(false)} className="bg-bg text-ink" linkClassName="font-display text-[40px] font-bold tracking-tight leading-none" />
    </header>
  )
}

function Hero() {
  const stats = [...company.stats, { value: '24 h', label: 'per confermare il tuo ordine' }]
  return (
    <section className="pt-12 lg:pt-20">
      <div className={`${container} grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10`}>
        <div className="lg:col-span-8">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1.5 text-[13px] font-medium text-ink-muted">
            <span className="size-2 rounded-full bg-accent" /> {hero.eyebrow}
          </p>
          <h1 className="font-display text-[50px] font-bold leading-[0.94] tracking-[-0.045em] sm:text-[80px] lg:text-[112px]">
            Coltivate
            <span className="mx-3 inline-block h-[0.72em] w-[1.6em] translate-y-[0.06em] overflow-hidden rounded-full align-baseline lg:mx-5">
              <img src={images.aboutSeedlingTrays} alt="" className="size-full object-cover" />
            </span>
            con cura, <span className="text-ink-muted/60">scelte per te.</span>
          </h1>
        </div>
        <div className="lg:col-span-4 lg:pb-3">
          <p className="max-w-md text-[17px] leading-relaxed text-ink-muted">{hero.text}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#catalogo" className="btn btn-primary">{hero.cta} <ArrowRight size={17} /></a>
            <a href="#come-ordinare" className="btn btn-outline border-line! text-ink">Come ordinare</a>
          </div>
        </div>
      </div>

      <div className={`${container} mt-12 lg:mt-16`}>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] sm:aspect-[16/9] lg:aspect-[21/9]">
          <img src={images.heroShop} alt="Serra con piante in vaso" className="size-full object-cover" />
          <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-3 sm:right-auto lg:bottom-8 lg:left-8">
            <div className="rounded-[16px] bg-bg/95 p-4 backdrop-blur sm:w-[300px]">
              <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-ink-muted">In vivaio ora</p>
              <p className="mt-1 font-display text-[22px] font-bold tracking-tight">Collezione di primavera</p>
              <div className="mt-3 flex items-center justify-between border-t border-line pt-3 text-[13px]">
                <span className="text-ink-muted">128 piante disponibili</span>
                <ArrowUpRight size={18} />
              </div>
            </div>
          </div>
          <div className="absolute right-8 top-8 hidden items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-[13px] font-medium text-primary-ink lg:flex">
            <Check size={16} /> Ritiro in azienda o consegna in Campania
          </div>
        </div>
      </div>

      <div className={`${container} mt-10 grid grid-cols-2 gap-y-8 border-b border-line pb-12 lg:mt-14 lg:grid-cols-4`}>
        {stats.map((s, i) => (
          <div key={s.label} className={`pr-4 ${i ? 'lg:border-l lg:border-line lg:pl-8' : ''}`}>
            <p className="font-display text-[40px] font-bold leading-none tracking-[-0.04em] lg:text-[56px]">{s.value}</p>
            <p className="mt-2 text-[14px] text-ink-muted">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="chi-siamo" className="py-24 lg:py-32">
      <div className={`${container} grid gap-6 lg:grid-cols-12 lg:gap-10`}>
        <div className="lg:col-span-3"><Label n="01">{about.eyebrow}</Label></div>
        <h2 className="font-display text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-balance lg:col-span-9 lg:text-[48px]">
          Da tre generazioni coltiviamo piante in Campania,{' '}
          <span className="text-ink-muted/55">seguendo ognuna dal seme fino al giorno in cui arriva da te.</span>
        </h2>
      </div>
      <div className={`${container} mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-10`}>
        <div className="lg:col-span-3" />
        <div className="overflow-hidden rounded-img lg:col-span-5">
          <img src={images.aboutHandsPlant} alt="Mani che sostengono una piantina" className="aspect-[4/3] size-full object-cover lg:aspect-[4/4.2]" />
        </div>
        <div className="flex flex-col lg:col-span-4">
          <div className="space-y-4 text-[16px] leading-relaxed text-ink-muted">
            {about.text.map((p) => <p key={p.slice(0, 12)}>{p}</p>)}
          </div>
          <ul className="mt-8 border-t border-line lg:mt-auto">
            {about.values.map((v) => (
              <li key={v.title} className="flex gap-4 border-b border-line py-4">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent text-accent-ink"><Check size={14} stroke={2.2} /></span>
                <div>
                  <p className="font-semibold">{v.title}</p>
                  <p className="text-[14px] text-ink-muted">{v.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function SectionHead({ n, label, title, children }) {
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <Label n={n}>{label}</Label>
        <h2 className="mt-4 font-display text-[40px] font-bold leading-none tracking-[-0.04em] lg:text-[64px]">{title}</h2>
      </div>
      {children}
    </div>
  )
}

function Categories() {
  return (
    <section className="pb-24 lg:pb-32">
      <div className={container}>
        <SectionHead n="02" label={sectionTitles.categories.eyebrow} title={sectionTitles.categories.title}>
          <a href="#" className="flex items-center gap-2 text-[14px] font-semibold">Tutte le categorie <ArrowRight size={16} /></a>
        </SectionHead>
        <div className="mt-10 grid grid-cols-2 gap-3 lg:mt-14 lg:grid-cols-4 lg:gap-5">
          {categories.map((c) => (
            <a key={c.id} href="#catalogo" className="group rounded-card bg-surface p-2 transition-colors hover:bg-surface-alt">
              <div className="aspect-square overflow-hidden rounded-img">
                <img src={c.image} alt={c.name} className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
              </div>
              <div className="flex items-start justify-between gap-2 px-2 pb-2 pt-4">
                <div>
                  <h3 className="text-[15px] font-semibold leading-tight lg:text-[17px]">{c.name}</h3>
                  <p className="mt-1 text-[13px] text-ink-muted">{c.count} varietà</p>
                </div>
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-bg transition-colors group-hover:bg-primary group-hover:text-primary-ink"><ArrowUpRight size={16} /></span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProductCard({ p }) {
  return (
    <article className="group flex flex-col">
      <div className="relative aspect-square overflow-hidden rounded-img bg-surface">
        <img src={p.image} alt={p.name} className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        {p.badge && <span className="absolute left-3 top-3 rounded-full bg-bg px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em]">{p.badge}</span>}
      </div>
      <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
        <div className="min-w-0">
          <h3 className="text-[15px] font-semibold leading-snug lg:text-[16px]">{p.name}</h3>
          <p className="mt-0.5 truncate text-[13px] text-ink-muted">{p.size}</p>
        </div>
        <p className="shrink-0 text-[15px] font-semibold tabular-nums lg:text-[16px]">{formatPrice(p.price)}</p>
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-[auto_1fr]">
        <QuantityStepper variant={theme.components.stepper} className="w-full sm:w-auto" />
        <AddToCartButton small className="w-full px-2! text-[13px]! sm:text-[14px]!" />
      </div>
    </article>
  )
}

function Catalog() {
  const filters = ['Tutte', ...categories.map((c) => c.short)]
  return (
    <section id="catalogo" className="border-t border-line py-24 lg:py-32">
      <div className={container}>
        <SectionHead n="03" label={sectionTitles.catalog.eyebrow} title={sectionTitles.catalog.title}>
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:px-0">
            {filters.map((f, i) => (
              <button key={f} className={`h-10 shrink-0 rounded-full px-4 text-[14px] font-medium transition-colors ${i === 0 ? 'bg-primary text-primary-ink' : 'bg-surface text-ink-muted hover:text-ink'}`}>{f}</button>
            ))}
          </div>
        </SectionHead>
        <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 lg:mt-14 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14">
          {featured.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
        <div className="mt-14 flex justify-center">
          <a href="#" className="btn btn-outline border-line! text-ink">Vedi tutto il catalogo <ArrowRight size={17} /></a>
        </div>
      </div>
    </section>
  )
}

function HowToOrder() {
  return (
    <section id="come-ordinare" className="px-3 lg:px-6">
      <div className="rounded-[24px] bg-surface py-20 lg:rounded-[32px] lg:py-28">
        <div className={`${container} grid gap-12 lg:grid-cols-12 lg:gap-10`}>
          <div className="lg:col-span-4">
            <Label n="04">{sectionTitles.order.eyebrow}</Label>
            <h2 className="mt-4 font-display text-[40px] font-bold leading-[0.98] tracking-[-0.04em] lg:text-[60px]">{sectionTitles.order.title}</h2>
            <p className="mt-6 max-w-sm text-[16px] leading-relaxed text-ink-muted">{sectionTitles.order.note}</p>
            <a href="#catalogo" className="btn btn-primary mt-8">Inizia dal catalogo <ArrowRight size={17} /></a>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2 lg:col-span-8 lg:gap-4">
            {orderSteps.map((s, i) => {
              const Icon = stepIcons[i]
              return (
                <li key={s.title} className="flex flex-col rounded-card bg-bg p-6 lg:min-h-[230px] lg:p-8">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-[15px] font-semibold tabular-nums text-ink-muted">0{i + 1}</span>
                    <span className="grid size-11 place-items-center rounded-full bg-accent/50 text-primary"><Icon size={19} /></span>
                  </div>
                  <h3 className="mt-8 font-display text-[22px] font-bold tracking-[-0.02em] lg:mt-auto">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{s.text}</p>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer id="contatti" className="overflow-hidden pt-24">
      <div className={`${container} grid gap-10 sm:grid-cols-2 lg:grid-cols-12`}>
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-ink-muted">Vivaio e azienda agricola a conduzione familiare. Vendita diretta dal produttore.</p>
          <div className="mt-6 flex gap-2">
            {company.social.map((s) => {
              const Icon = socialIcon[s.id]
              return <a key={s.id} href={s.href} aria-label={s.label} className="grid size-10 place-items-center rounded-full bg-surface transition-colors hover:bg-primary hover:text-primary-ink"><Icon size={18} /></a>
            })}
          </div>
        </div>
        <FooterCol title="Contatti" className="lg:col-span-3" items={[`${company.address}, ${company.city}`, company.phone, company.email]} />
        <FooterCol title="Orari" className="lg:col-span-3" items={company.hours.map((h) => `${h.days}  ${h.time}`)} />
        <FooterCol title="Azienda" className="lg:col-span-2" items={[company.legalName, company.vat, 'Privacy', 'Cookie']} />
      </div>
      <div className={`${container} mt-16 flex flex-col gap-2 border-t border-line py-6 text-[13px] text-ink-muted sm:flex-row sm:justify-between`}>
        <p>© 2027 {company.legalName}</p>
        <p>Contenuti e prezzi dimostrativi</p>
      </div>
      <p aria-hidden className="select-none whitespace-nowrap text-center font-display text-[25vw] font-extrabold leading-[0.74] tracking-[-0.07em] text-primary lg:text-[21vw]">le radici</p>
    </footer>
  )
}

function FooterCol({ title, items, className = '' }) {
  return (
    <div className={className}>
      <h4 className="text-[13px] font-semibold">{title}</h4>
      <ul className="mt-4 space-y-2.5 text-[14.5px] text-ink-muted">
        {items.map((it) => <li key={it} className="whitespace-pre-wrap">{it}</li>)}
      </ul>
    </div>
  )
}

export default function MinimalHome() {
  return (
    <ThemeScope theme={theme}>
      <Header />
      <main>
        <Hero />
        <About />
        <Categories />
        <Catalog />
        <HowToOrder />
      </main>
      <Footer />
      <PresentationBar current={theme.number} />
    </ThemeScope>
  )
}
