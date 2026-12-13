import { useState } from 'react'
import ThemeScope from '../../theme/ThemeScope.jsx'
import theme from '../../theme/themes/natural.js'
import PresentationBar from '../../components/PresentationBar.jsx'
import MobileMenu from '../../components/MobileMenu.jsx'
import QuantityStepper from '../../components/QuantityStepper.jsx'
import AddToCartButton from '../../components/AddToCartButton.jsx'
import { company, navigation, cartDemoCount } from '../../data/company.js'
import { categories } from '../../data/categories.js'
import { pickProducts, formatPrice } from '../../data/products.js'
import { hero, about, orderSteps, sectionTitles } from '../../data/content.js'
import { images } from '../../data/images.js'
import { ArrowRight, BagIcon, MenuIcon, Sprout, Hand, Chat, Phone, Mail, Pin, Clock, Leaf, socialIcon } from '../../components/icons.jsx'
import { OliveSprig, Blob, RotatingBadge, Logo } from './decor.jsx'

const featured = pickProducts(['lavanda', 'arancio', 'bosso', 'basilico', 'ficus', 'orchidea'])
const container = 'mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12'

function Eyebrow({ children, center }) {
  return (
    <p className={`flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-primary sm:text-[12px] sm:tracking-[0.28em] ${center ? 'justify-center' : ''}`}>
      <span className="h-px w-8 bg-primary/50" />
      {children}
      {center && <span className="h-px w-8 bg-primary/50" />}
    </p>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="relative z-20">
      <div className={`${container} grid grid-cols-[auto_1fr_auto] items-center py-5 lg:grid-cols-3 lg:py-7`}>
        <button className="grid size-11 place-items-center rounded-full border border-line lg:hidden" onClick={() => setOpen(true)} aria-label="Apri menu">
          <MenuIcon size={20} />
        </button>
        <nav className="hidden items-center gap-9 text-[15px] lg:flex">
          {navigation.map((n) => (
            <a key={n.label} href={n.href} className={`relative py-1 transition-colors hover:text-primary ${n.active ? 'text-ink' : 'text-ink-muted'}`}>
              {n.label}
              {n.active && <span className="absolute -bottom-1 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-primary" />}
            </a>
          ))}
        </nav>
        <Logo className="justify-self-center" />
        <div className="flex items-center justify-end gap-6">
          <a href="#contatti" className="hidden items-center gap-2 text-[14px] text-ink-muted xl:flex">
            <Phone size={17} /> {company.phone}
          </a>
          <a href="#" className="relative grid size-11 place-items-center rounded-full bg-surface transition-colors hover:bg-surface-alt" aria-label="Carrello">
            <BagIcon size={20} />
            <span className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-primary text-[11px] font-medium text-primary-ink">{cartDemoCount}</span>
          </a>
        </div>
      </div>
      <MobileMenu open={open} onClose={() => setOpen(false)} className="bg-bg text-ink" linkClassName="font-display text-4xl italic">
        <div className="mt-auto space-y-2 border-t border-line pt-6 text-sm text-ink-muted">
          <p>{company.phone}</p><p>{company.email}</p>
        </div>
      </MobileMenu>
    </header>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-4 lg:pb-32 lg:pt-10">
      <div className={`${container} grid items-center gap-12 lg:grid-cols-12 lg:gap-8`}>
        <div className="relative z-10 lg:col-span-6 lg:pr-6">
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 className="mt-6 font-display text-[46px] font-medium leading-[1.02] tracking-[-0.01em] text-balance sm:text-[64px] lg:text-[84px] lg:leading-[0.98]">
            Piante coltivate <em className="font-normal text-primary">con pazienza</em>, pronte per il tuo giardino
          </h1>
          <p className="mt-7 max-w-[30rem] text-[17px] font-light leading-relaxed text-ink-muted lg:text-lg">{hero.text}</p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href="#catalogo" className="btn btn-primary">
              {hero.cta} <ArrowRight size={18} />
            </a>
            <a href="#come-ordinare" className="btn text-ink underline decoration-line underline-offset-8 hover:decoration-primary">Come ordinare</a>
          </div>
          <div className="mt-12 flex items-center gap-5 border-t border-line pt-6 text-[14px] text-ink-muted">
            <span className="flex items-center gap-2"><Leaf size={17} className="text-primary" /> Ritiro in azienda</span>
            <span className="h-4 w-px bg-line" />
            <span className="flex items-center gap-2"><Sprout size={17} className="text-primary" /> Consegna in Campania</span>
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <Blob className="absolute -right-24 -top-10 w-[115%] text-surface lg:-right-16 lg:-top-16" />
          <OliveSprig className="absolute -left-6 top-6 hidden w-56 -rotate-12 text-primary/40 lg:block" />
          <div className="relative mx-auto w-[86%] max-w-[520px] lg:ml-auto lg:mr-6">
            <div className="aspect-[4/5] overflow-hidden rounded-b-[32px] rounded-t-[999px] shadow-card">
              <img src={images.heroGarden} alt="Mani che reggono una pianta appena estratta dal vaso" className="size-full object-cover" />
            </div>
            <div className="absolute -bottom-8 -left-10 size-32 overflow-hidden rounded-full border-[7px] border-bg shadow-card sm:size-44 lg:-left-20">
              <img src={images.catAromatiche} alt="" className="size-full object-cover" />
            </div>
            <RotatingBadge text="COLTIVATO IN CAMPANIA · DAL 1962 · " className="absolute -right-5 top-[12%] size-28 text-primary sm:size-36 lg:-right-14" />
          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  const icons = [Sprout, Hand, Chat]
  return (
    <section id="chi-siamo" className="px-3 sm:px-5 lg:px-8">
      <div className="relative overflow-hidden rounded-[32px] bg-surface py-20 lg:rounded-[48px] lg:py-28">
        <OliveSprig className="absolute -right-10 bottom-8 w-72 rotate-[160deg] text-primary/25" />
        <div className={`${container} grid items-center gap-14 lg:grid-cols-2 lg:gap-20`}>
          <div className="relative order-2 lg:order-1">
            <div className="aspect-[5/6] overflow-hidden rounded-img">
              <img src={images.aboutHandsSeedlings} alt="Mani che trapiantano piantine" className="size-full object-cover" />
            </div>
            <div className="absolute -bottom-10 right-4 w-[42%] overflow-hidden rounded-t-[999px] rounded-b-[20px] border-[6px] border-surface lg:-right-10">
              <img src={images.aboutNurseryHand} alt="" className="aspect-[3/4] w-full object-cover" />
            </div>
            <div className="absolute left-5 top-5 rounded-full bg-light/95 px-5 py-3 text-center shadow-card">
              <span className="block text-[10px] uppercase tracking-[0.25em] text-ink-muted">dal</span>
              <span className="block font-display text-3xl leading-none text-primary">{company.founded}</span>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <Eyebrow>{about.eyebrow}</Eyebrow>
            <h2 className="mt-5 font-display text-[40px] font-medium leading-[1.05] text-balance lg:text-[60px]">
              Tre generazioni con le <em className="font-normal text-primary">mani nella terra</em>
            </h2>
            <div className="mt-7 space-y-4 text-[16.5px] font-light leading-relaxed text-ink-muted">
              {about.text.map((p) => <p key={p.slice(0, 12)}>{p}</p>)}
            </div>
            <p className="mt-6 font-display text-2xl italic text-ink">— {about.signature}</p>

            <ul className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
              {about.values.map((v, i) => {
                const Icon = icons[i]
                return (
                  <li key={v.title}>
                    <span className="grid size-11 place-items-center rounded-full bg-light text-primary"><Icon size={20} /></span>
                    <h3 className="mt-4 font-display text-[22px] font-semibold leading-tight">{v.title}</h3>
                    <p className="mt-1.5 text-[14.5px] font-light leading-snug text-ink-muted">{v.text}</p>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Categories() {
  return (
    <section className="py-24 lg:py-32">
      <div className={container}>
        <div className="text-center">
          <Eyebrow center>{sectionTitles.categories.eyebrow}</Eyebrow>
          <h2 className="mt-5 font-display text-[42px] font-medium leading-none lg:text-[64px]">
            Cosa <em className="font-normal text-primary">coltiviamo</em>
          </h2>
        </div>
      </div>
      <div className={`${container} no-scrollbar mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto lg:grid lg:grid-cols-4 lg:gap-8 lg:overflow-visible`}>
        {categories.map((c, i) => (
          <a key={c.id} href="#catalogo" className={`group w-[68%] shrink-0 snap-start sm:w-[40%] lg:w-auto ${i % 2 ? 'lg:mt-14' : ''}`}>
            <div className="aspect-[3/4] overflow-hidden rounded-b-[24px] rounded-t-[999px] bg-surface">
              <img src={c.image} alt={c.name} className="size-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="mt-5 flex items-end justify-between gap-3 px-1">
              <div>
                <h3 className="font-display text-[26px] font-medium leading-tight">{c.name}</h3>
                <p className="mt-1 text-[13px] uppercase tracking-[0.18em] text-ink-muted">{c.count} varietà</p>
              </div>
              <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-ink">
                <ArrowRight size={17} />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

function ProductCard({ p }) {
  return (
    <article className="flex w-[82%] shrink-0 snap-start flex-col rounded-card bg-light p-3 shadow-card sm:w-[46%] lg:w-auto">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-surface">
        <img src={p.image} alt={p.name} className="size-full object-cover" />
        {p.badge && <span className="absolute left-3 top-3 rounded-full bg-light/90 px-3.5 py-1.5 text-[12px] font-medium text-primary backdrop-blur">{p.badge}</span>}
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <p className="font-display text-[15px] italic text-ink-muted">{p.latin}</p>
        <div className="mt-0.5 flex items-baseline justify-between gap-4">
          <h3 className="font-display text-[27px] font-semibold leading-tight">{p.name}</h3>
          <span className="font-display text-[26px] font-medium text-primary">{formatPrice(p.price)}</span>
        </div>
        <p className="mt-1 text-[13.5px] font-light text-ink-muted">{p.size}</p>
        <div className="mt-auto flex items-center gap-2.5 pt-6">
          <QuantityStepper variant={theme.components.stepper} />
          <AddToCartButton small className="flex-1" />
        </div>
      </div>
    </article>
  )
}

function Catalog() {
  return (
    <section id="catalogo" className="bg-surface/60 py-24 lg:py-32">
      <div className={`${container} flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between`}>
        <div>
          <Eyebrow>{sectionTitles.catalog.eyebrow}</Eyebrow>
          <h2 className="mt-5 font-display text-[42px] font-medium leading-none lg:text-[64px]">
            Le piante <em className="font-normal text-primary">del momento</em>
          </h2>
        </div>
        <a href="#" className="group flex items-center gap-3 text-[15px] font-medium text-primary">
          Vedi tutto il catalogo
          <span className="grid size-10 place-items-center rounded-full border border-primary/40 transition-colors group-hover:bg-primary group-hover:text-primary-ink"><ArrowRight size={17} /></span>
        </a>
      </div>
      <div className={`${container} no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 lg:mt-16 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible`}>
        {featured.map((p) => <ProductCard key={p.id} p={p} />)}
      </div>
      <p className="mt-4 text-center text-[13px] text-ink-muted lg:hidden">Scorri per vedere altre piante →</p>
    </section>
  )
}

function HowToOrder() {
  const numerals = ['I', 'II', 'III', 'IV']
  return (
    <section id="come-ordinare" className="relative overflow-hidden py-24 lg:py-32">
      <OliveSprig className="absolute -left-16 top-10 w-80 text-primary/15" />
      <div className={container}>
        <div className="text-center">
          <Eyebrow center>{sectionTitles.order.eyebrow}</Eyebrow>
          <h2 className="mt-5 font-display text-[42px] font-medium leading-none lg:text-[64px]">
            Ordinare è <em className="font-normal text-primary">semplice</em>
          </h2>
        </div>
        <div className="relative mt-16 lg:mt-20">
          <svg className="absolute left-[12%] right-[12%] top-10 hidden h-10 w-[76%] text-line lg:block" viewBox="0 0 800 40" preserveAspectRatio="none" fill="none">
            <path d="M0 20C100 -5 166 45 266 20s166-25 266 0 166 25 268 0" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 7" />
          </svg>
          <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {orderSteps.map((s, i) => (
              <li key={s.title} className="flex gap-5 lg:flex-col lg:items-center lg:text-center">
                <span className="grid size-20 shrink-0 place-items-center rounded-full border border-line bg-bg font-display text-[34px] italic text-primary">{numerals[i]}</span>
                <div>
                  <h3 className="font-display text-[26px] font-semibold leading-tight lg:mt-6">{s.title}</h3>
                  <p className="mt-2 max-w-[17rem] text-[15px] font-light leading-relaxed text-ink-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-16 flex flex-col items-center gap-6">
          <p className="flex items-center gap-3 rounded-full bg-surface px-6 py-3 text-center text-[14.5px] text-ink-muted">
            <Leaf size={17} className="shrink-0 text-primary" /> {sectionTitles.order.note}
          </p>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer id="contatti" className="rounded-t-[36px] bg-dark pt-20 text-dark-ink lg:rounded-t-[56px] lg:pt-24">
      <div className={container}>
        <div className="grid gap-10 border-b border-dark-ink/15 pb-14 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <p className="font-display text-[56px] italic leading-none lg:text-[96px]">{company.name}</p>
            <p className="mt-4 max-w-md text-[16px] font-light text-dark-muted">Vieni a trovarci in vivaio: passeggiare tra le serre è il modo migliore per scegliere.</p>
          </div>
          <OliveSprig className="hidden w-64 justify-self-end text-dark-ink/30 lg:block" />
        </div>
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h4 className="text-[12px] uppercase tracking-[0.25em] text-dark-muted">Contatti</h4>
            <ul className="mt-5 space-y-3 text-[15px] font-light">
              <li className="flex gap-3"><Pin size={18} className="mt-0.5 shrink-0" /> {company.address}<br />{company.city}</li>
              <li className="flex gap-3"><Phone size={18} className="shrink-0" /> {company.phone}</li>
              <li className="flex gap-3"><Mail size={18} className="shrink-0" /> {company.email}</li>
            </ul>
          </div>
          <div>
            <h4 className="text-[12px] uppercase tracking-[0.25em] text-dark-muted">Orari vivaio</h4>
            <ul className="mt-5 space-y-3 text-[15px] font-light">
              {company.hours.map((h) => <li key={h.days} className="flex gap-3"><Clock size={18} className="mt-0.5 shrink-0" /><span><span className="block">{h.days}</span><span className="text-dark-muted">{h.time}</span></span></li>)}
            </ul>
          </div>
          <div>
            <h4 className="text-[12px] uppercase tracking-[0.25em] text-dark-muted">Seguici</h4>
            <div className="mt-5 flex gap-3">
              {company.social.map((s) => {
                const Icon = socialIcon[s.id]
                return <a key={s.id} href={s.href} aria-label={s.label} className="grid size-12 place-items-center rounded-full border border-dark-ink/25 transition-colors hover:bg-dark-ink hover:text-dark"><Icon size={20} /></a>
              })}
            </div>
            <p className="mt-4 text-[14px] font-light text-dark-muted">{company.social[0].handle}</p>
          </div>
          <div>
            <h4 className="text-[12px] uppercase tracking-[0.25em] text-dark-muted">Azienda</h4>
            <ul className="mt-5 space-y-2 text-[15px] font-light">
              <li>{company.legalName}</li>
              <li className="text-dark-muted">{company.vat}</li>
              <li className="text-dark-muted">Vendita diretta dal produttore</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-3 border-t border-dark-ink/15 py-7 pb-24 text-[13px] text-dark-muted sm:flex-row sm:justify-between lg:pb-7">
          <p>© 2027 {company.legalName}. Contenuti dimostrativi.</p>
          <p className="flex gap-6"><a href="#">Privacy</a><a href="#">Cookie</a><a href="#">Condizioni di vendita</a></p>
        </div>
      </div>
    </footer>
  )
}

export default function NaturalHome() {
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
