import { useState } from 'react'
import ThemeScope from '../../theme/ThemeScope.jsx'
import theme from '../../theme/themes/botanical.js'
import PresentationBar from '../../components/PresentationBar.jsx'
import MobileMenu from '../../components/MobileMenu.jsx'
import QuantityStepper from '../../components/QuantityStepper.jsx'
import AddToCartButton from '../../components/AddToCartButton.jsx'
import { company, navigation, cartDemoCount } from '../../data/company.js'
import { categories } from '../../data/categories.js'
import { pickProducts, formatPrice } from '../../data/products.js'
import { hero, about, orderSteps, sectionTitles } from '../../data/content.js'
import { images } from '../../data/images.js'
import { ArrowRight, ArrowUpRight, ArrowDown, BagIcon, socialIcon } from '../../components/icons.jsx'

const [featuredProduct, ...gridProducts] = pickProducts(['ficus', 'monstera', 'bonsai', 'orchidea', 'arancio'])
const categoryName = Object.fromEntries(categories.map((c) => [c.id, c.name]))
const container = 'mx-auto w-full max-w-[1480px] px-5 sm:px-8 lg:px-14'
const roman = ['I', 'II', 'III', 'IV']

function Label({ children, tone = 'gold', className = '' }) {
  const color = tone === 'gold' ? 'text-primary' : 'text-light-ink/55'
  return (
    <p className={`flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.22em] sm:text-[11px] sm:tracking-[0.32em] ${color} ${className}`}>
      <span className="h-px w-10 bg-current" /> {children}
    </p>
  )
}

function Logo() {
  return (
    <a href="#" className="flex flex-col leading-none">
      <span className="whitespace-nowrap font-display text-[19px] font-medium tracking-[0.24em] lg:text-[24px] lg:tracking-[0.32em]">LE RADICI</span>
      <span className="mt-1.5 text-[8.5px] font-semibold uppercase tracking-[0.5em] text-primary">Botanica · dal {company.founded}</span>
    </a>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className={`${container} flex h-20 items-center justify-between border-b border-ink/15 lg:h-28`}>
        <Logo />
        <div className="flex items-center gap-6 lg:gap-10">
          <nav className="hidden items-center gap-10 text-[11px] font-semibold uppercase tracking-[0.28em] lg:flex">
            {navigation.map((n) => (
              <a key={n.label} href={n.href} className={`transition-colors hover:text-primary ${n.active ? 'text-primary' : 'text-ink/85'}`}>{n.label}</a>
            ))}
          </nav>
          <span className="hidden h-8 w-px bg-ink/20 lg:block" />
          <a href="#" className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.28em]">
            <span className="hidden sm:inline">Carrello </span><BagIcon size={20} stroke={1.3} className="inline sm:hidden" /> <span className="font-display text-[15px] italic tracking-normal text-primary">(0{cartDemoCount})</span>
          </a>
          <button onClick={() => setOpen(true)} aria-label="Apri menu" className="flex flex-col gap-1.5 lg:hidden">
            <span className="h-px w-7 bg-ink" /><span className="ml-auto h-px w-4 bg-ink" />
          </button>
        </div>
      </div>
      <MobileMenu open={open} onClose={() => setOpen(false)} className="bg-bg text-ink" linkClassName="font-display text-[44px] italic leading-tight">
        <p className="mt-auto text-[11px] uppercase tracking-[0.3em] text-primary">{company.phone}</p>
      </MobileMenu>
    </header>
  )
}

function Hero() {
  return (
    <section className="relative flex min-h-[760px] flex-col justify-end overflow-hidden lg:h-screen lg:min-h-[820px]">
      <img src={images.heroJungle} alt="Serra con piante tropicali" className="photo-deep absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/45 to-bg/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-bg/70 via-transparent to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-bg/80 to-transparent" />

      <p className="absolute right-6 top-1/2 hidden origin-right -translate-y-1/2 translate-x-1/2 rotate-90 text-[10px] font-semibold uppercase tracking-[0.5em] text-ink/60 lg:block">
        Vivaio in {company.region} — dal {company.founded}
      </p>

      <div className={`${container} relative grid gap-10 pb-14 lg:grid-cols-12 lg:items-end lg:pb-20`}>
        <div className="lg:col-span-8">
          <Label>{hero.eyebrow}</Label>
          <h1 className="mt-7 font-display text-[54px] font-normal leading-[0.95] tracking-[-0.02em] sm:text-[84px] lg:text-[128px] lg:leading-[0.9]">
            Coltivate <br className="hidden sm:block" />con <em className="text-primary">pazienza</em>.
          </h1>
        </div>
        <div className="lg:col-span-4 lg:pb-4">
          <p className="max-w-sm text-[15.5px] font-light leading-[1.8] text-ink/80">{hero.text}</p>
          <div className="mt-8 flex flex-wrap items-center gap-7">
            <a href="#catalogo" className="btn btn-primary">{hero.cta}</a>
            <a href="#chi-siamo" className="btn btn-link px-0! text-ink">Chi siamo</a>
          </div>
        </div>
      </div>
      <div className={`${container} relative hidden items-center justify-between border-t border-ink/15 py-6 text-[10px] font-semibold uppercase tracking-[0.36em] text-ink/60 lg:flex`}>
        <span className="flex items-center gap-3"><ArrowDown size={14} /> Scorri</span>
        <span>Ornamentali · Da frutto · Aromatiche · Da giardino</span>
        <span className="font-display text-[14px] italic tracking-normal text-primary">01 <span className="text-ink/40">/ 05</span></span>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="chi-siamo" className="bg-light py-24 text-light-ink lg:py-36">
      <div className={`${container} grid gap-16 lg:grid-cols-12 lg:gap-8`}>
        <div className="relative lg:col-span-6">
          <img src={images.aboutHandsPlant} alt="Mani che sostengono una pianta" className="photo-deep aspect-[4/5] w-[82%] object-cover lg:w-[78%]" />
          <img src={images.textureLeaves} alt="" className="photo-deep absolute -bottom-10 right-0 aspect-[3/4] w-[42%] border-[10px] border-light object-cover lg:bottom-[-60px]" />
          <span className="absolute left-[82%] top-10 hidden -translate-x-1/2 font-display text-[120px] italic leading-none text-primary/50 lg:block">“</span>
        </div>
        <div className="flex flex-col justify-center lg:col-span-5 lg:col-start-8">
          <Label tone="ink">{about.eyebrow}</Label>
          <h2 className="mt-7 font-display text-[42px] font-normal leading-[1.02] tracking-[-0.01em] lg:text-[66px]">
            Tre generazioni, <em>una sola</em> passione per la terra
          </h2>
          <div className="mt-8 space-y-5 text-[15.5px] font-light leading-[1.85] text-light-ink/70">
            {about.text.map((p) => <p key={p.slice(0, 12)}>{p}</p>)}
          </div>
          <p className="mt-8 font-display text-[22px] italic">{about.signature}</p>
          <dl className="mt-12 grid grid-cols-3 border-t border-light-ink/15">
            {company.stats.map((s) => (
              <div key={s.label} className="pt-6">
                <dt className="font-display text-[38px] leading-none lg:text-[52px]">{s.value}</dt>
                <dd className="mt-3 pr-2 text-[10.5px] font-semibold uppercase leading-relaxed tracking-[0.2em] text-light-ink/55">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

function Categories() {
  const layout = [
    'lg:col-span-6 lg:row-span-2 aspect-[4/5] lg:aspect-auto',
    'lg:col-span-6 aspect-[4/3] lg:aspect-auto',
    'lg:col-span-3 aspect-[4/3] lg:aspect-auto',
    'lg:col-span-3 aspect-[4/3] lg:aspect-auto',
  ]
  return (
    <section className="py-24 lg:py-36">
      <div className={container}>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Label>{sectionTitles.categories.eyebrow}</Label>
            <h2 className="mt-6 font-display text-[44px] font-normal leading-none lg:text-[80px]">Le <em className="text-primary">collezioni</em></h2>
          </div>
          <p className="max-w-md text-[15px] font-light leading-[1.8] text-ink-muted lg:col-span-4 lg:col-start-9">Quattro collezioni curate, coltivate nelle nostre serre e selezionate pianta per pianta.</p>
        </div>
        <div className="mt-14 grid gap-4 lg:mt-20 lg:h-[860px] lg:grid-cols-12 lg:grid-rows-2 lg:gap-5">
          {categories.map((c, i) => (
            <a key={c.id} href="#catalogo" className={`group relative overflow-hidden ${layout[i]}`}>
              <img src={c.image} alt={c.name} className="photo-deep absolute inset-0 size-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-bg/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 lg:p-8">
                <div>
                  <p className="font-display text-[15px] italic text-primary">{roman[i]}.</p>
                  <h3 className={`mt-1 font-display font-normal leading-tight ${i === 0 ? 'text-[34px] lg:text-[48px]' : 'text-[28px] lg:text-[32px]'}`}>{c.name}</h3>
                  <p className="mt-2 text-[10.5px] font-semibold uppercase tracking-[0.3em] text-ink/70">{c.count} varietà</p>
                </div>
                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-ink/40 transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-ink">
                  <ArrowUpRight size={18} stroke={1.3} />
                </span>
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
      <div className="relative overflow-hidden bg-surface">
        <img src={p.image} alt={p.name} className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.04]" />
        {p.badge && <span className="absolute left-4 top-4 border border-ink/30 bg-bg/60 px-3 py-1.5 text-[9.5px] font-semibold uppercase tracking-[0.28em] backdrop-blur">{p.badge}</span>}
      </div>
      <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.3em] text-primary">{categoryName[p.category]}</p>
      <div className="mt-2 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-[24px] font-normal leading-tight lg:text-[26px]">{p.name}</h3>
        <span className="shrink-0 font-display text-[20px] italic">{formatPrice(p.price)}</span>
      </div>
      <p className="mt-1 text-[13px] font-light text-ink-muted">{p.size}</p>
      <div className="mt-6 flex items-end justify-between gap-4">
        <QuantityStepper variant={theme.components.stepper} size={14} />
        <AddToCartButton variant="link" icon={null} className="text-primary hover:text-primary-hover" label="Aggiungi al carrello" />
      </div>
    </article>
  )
}

function FeaturedProduct({ p }) {
  return (
    <article className="flex flex-col">
      <div className="relative overflow-hidden bg-surface">
        <img src={p.image} alt={p.name} className="aspect-[4/5] w-full object-cover lg:aspect-[3/4]" />
        <span className="absolute left-5 top-5 bg-primary px-3.5 py-2 text-[9.5px] font-semibold uppercase tracking-[0.3em] text-primary-ink">Pianta del mese</span>
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-primary">{categoryName[p.category]} · {p.latin}</p>
          <h3 className="mt-3 font-display text-[40px] font-normal leading-none lg:text-[52px]">{p.name}</h3>
          <p className="mt-4 max-w-md text-[14.5px] font-light leading-[1.8] text-ink-muted">Foglie ampie a forma di lira, portamento scultoreo. Coltivata in serra per due anni prima della vendita. {p.size}.</p>
        </div>
        <p className="font-display text-[34px] italic">{formatPrice(p.price)}</p>
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-line pt-6">
        <QuantityStepper variant={theme.components.stepper} size={14} />
        <AddToCartButton className="flex-1" />
      </div>
    </article>
  )
}

function Catalog() {
  return (
    <section id="catalogo" className="bg-dark py-24 lg:py-36">
      <div className={container}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Label>{sectionTitles.catalog.eyebrow}</Label>
            <h2 className="mt-6 font-display text-[44px] font-normal leading-none lg:text-[80px]">Selezione <em className="text-primary">del mese</em></h2>
          </div>
          <a href="#" className="btn btn-outline self-start text-ink lg:self-auto">Esplora il catalogo <ArrowRight size={15} stroke={1.3} /></a>
        </div>
        <div className="mt-14 grid gap-16 lg:mt-20 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5 lg:pt-24"><FeaturedProduct p={featuredProduct} /></div>
          <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:col-span-7">
            {gridProducts.map((p, i) => (
              <div key={p.id} className={i % 2 ? 'sm:mt-24' : ''}><ProductCard p={p} /></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function HowToOrder() {
  return (
    <section id="come-ordinare" className="bg-light py-24 text-light-ink lg:py-36">
      <div className={`${container} grid gap-14 lg:grid-cols-12 lg:gap-8`}>
        <div className="lg:col-span-4">
          <Label tone="ink">{sectionTitles.order.eyebrow}</Label>
          <h2 className="mt-6 font-display text-[44px] font-normal leading-[1] lg:text-[68px]">Ordinare, <em>semplicemente</em></h2>
          <p className="mt-8 max-w-xs text-[15px] font-light leading-[1.8] text-light-ink/65">{sectionTitles.order.note}</p>
        </div>
        <ol className="lg:col-span-7 lg:col-start-6">
          {orderSteps.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[56px_1fr] gap-x-6 gap-y-2 border-t border-light-ink/15 py-8 last:border-b sm:grid-cols-[90px_1fr_1fr] sm:items-baseline lg:py-10">
              <span className="font-display text-[34px] italic leading-none text-light-ink/35 lg:text-[44px]">{roman[i]}.</span>
              <h3 className="font-display text-[26px] font-normal leading-tight lg:text-[32px]">{s.title}</h3>
              <p className="col-start-2 text-[14.5px] font-light leading-[1.75] text-light-ink/65 sm:col-start-3">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer id="contatti" className="pt-24 lg:pt-32">
      <div className={container}>
        <div className="grid gap-10 border-b border-line pb-16 lg:grid-cols-12 lg:items-end lg:pb-24">
          <h2 className="font-display text-[44px] font-normal leading-[1] lg:col-span-8 lg:text-[88px]">
            Vieni a trovarci <em className="text-primary">in vivaio</em>
          </h2>
          <div className="lg:col-span-4 lg:justify-self-end">
            <a href="#" className="btn btn-outline text-ink">Pianifica una visita <ArrowRight size={15} stroke={1.3} /></a>
          </div>
        </div>
        <div className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4"><Logo /><p className="mt-6 max-w-xs text-[14px] font-light leading-[1.8] text-ink-muted">{company.legalName}. Vendita diretta dal produttore, ritiro in azienda e consegna in {company.region}.</p></div>
          <FooterCol title="Indirizzo" className="lg:col-span-2"><li>{company.address}</li><li>{company.city}</li></FooterCol>
          <FooterCol title="Contatti" className="lg:col-span-2"><li>{company.phone}</li><li>{company.email}</li></FooterCol>
          <FooterCol title="Orari" className="lg:col-span-2">{company.hours.map((h) => <li key={h.days}>{h.days}<br /><span className="text-ink-muted">{h.time}</span></li>)}</FooterCol>
          <FooterCol title="Social" className="lg:col-span-2">
            {company.social.map((s) => {
              const Icon = socialIcon[s.id]
              return <li key={s.id}><a href={s.href} className="flex items-center gap-3 hover:text-primary"><Icon size={16} stroke={1.3} /> {s.label}</a></li>
            })}
          </FooterCol>
        </div>
        <div className="flex flex-col gap-2 border-t border-line py-7 pb-24 text-[10.5px] font-semibold uppercase tracking-[0.24em] text-ink-muted sm:flex-row sm:justify-between lg:pb-7">
          <p>© 2027 {company.name} · {company.vat}</p>
          <p>Privacy — Cookie — Contenuti dimostrativi</p>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, className = '', children }) {
  return (
    <div className={className}>
      <h4 className="text-[10px] font-semibold uppercase tracking-[0.32em] text-primary">{title}</h4>
      <ul className="mt-5 space-y-3 text-[14px] font-light leading-relaxed">{children}</ul>
    </div>
  )
}

export default function BotanicalHome() {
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
