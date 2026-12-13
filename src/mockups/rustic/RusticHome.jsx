import { useState } from 'react'
import ThemeScope from '../../theme/ThemeScope.jsx'
import theme from '../../theme/themes/rustic.js'
import PresentationBar from '../../components/PresentationBar.jsx'
import MobileMenu from '../../components/MobileMenu.jsx'
import QuantityStepper from '../../components/QuantityStepper.jsx'
import AddToCartButton from '../../components/AddToCartButton.jsx'
import { company, navigation, cartDemoCount } from '../../data/company.js'
import { categories } from '../../data/categories.js'
import { pickProducts, formatPrice } from '../../data/products.js'
import { hero, about, orderSteps, sectionTitles } from '../../data/content.js'
import { images } from '../../data/images.js'
import { ArrowRight, BasketIcon, MenuIcon, Phone, Mail, Pin, Clock, Check, socialIcon } from '../../components/icons.jsx'
import { Emblem, Ornament, HandCircle, HandArrow, Tape } from './decor.jsx'

const featured = pickProducts(['arancio', 'lavanda', 'basilico', 'bosso', 'menta', 'orchidea'])
const categoryName = Object.fromEntries(categories.map((c) => [c.id, c.short]))
const container = 'mx-auto w-full max-w-[1240px] px-5 sm:px-8'
const roman = ['I', 'II', 'III', 'IV']

function TopBar() {
  const items = ['Vendita diretta dal produttore', 'Ritiro in azienda', 'Consegne in tutta la Campania']
  return (
    <div className="bg-accent text-accent-ink">
      <div className={`${container} flex h-10 items-center justify-center gap-6 text-[12.5px] font-semibold uppercase tracking-[0.14em]`}>
        {items.map((t, i) => (
          <span key={t} className={`items-center gap-6 ${i ? 'hidden md:flex' : 'flex'}`}>
            {i > 0 && <span className="text-primary">✦</span>}{t}
          </span>
        ))}
      </div>
    </div>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header>
      {/* Desktop */}
      <div className={`${container} hidden grid-cols-3 items-center py-6 lg:grid`}>
        <div className="space-y-1 text-[14px] text-ink-muted">
          <p className="flex items-center gap-2"><Phone size={16} /> {company.phone}</p>
          <p className="flex items-center gap-2"><Clock size={16} /> Bottega aperta oggi · 8:00 – 19:00</p>
        </div>
        <a href="#" className="justify-self-center"><Emblem className="size-[118px]" /></a>
        <a href="#" className="flex items-center gap-3 justify-self-end border-2 border-ink px-4 py-2.5 font-semibold transition-colors hover:bg-ink hover:text-bg">
          <BasketIcon size={20} /> Il tuo cesto
          <span className="grid size-6 place-items-center rounded-full bg-primary text-[12px] text-primary-ink">{cartDemoCount}</span>
        </a>
      </div>
      <nav className={`${container} hidden lg:block`}>
        <div className="flex items-center justify-center gap-8 border-y-[3px] border-double border-ink/40 py-3.5">
          {navigation.map((n, i) => (
            <span key={n.label} className="flex items-center gap-8">
              {i > 0 && <span className="text-[10px] text-primary">◆</span>}
              <a href={n.href} className={`font-display text-[17px] font-semibold ${n.active ? 'text-primary' : 'text-ink hover:text-primary'}`}>{n.label}</a>
            </span>
          ))}
        </div>
      </nav>
      {/* Mobile */}
      <div className="flex items-center justify-between border-b-[3px] border-double border-ink/40 px-4 py-3 lg:hidden">
        <button onClick={() => setOpen(true)} aria-label="Apri menu" className="grid size-11 place-items-center border-2 border-ink"><MenuIcon size={20} /></button>
        <a href="#" className="flex items-center gap-2.5">
          <Emblem className="size-14" />
        </a>
        <a href="#" aria-label="Il tuo cesto" className="relative grid size-11 place-items-center border-2 border-ink">
          <BasketIcon size={20} />
          <span className="absolute -right-2 -top-2 grid size-5 place-items-center rounded-full bg-primary text-[11px] font-bold text-primary-ink">{cartDemoCount}</span>
        </a>
      </div>
      <MobileMenu open={open} onClose={() => setOpen(false)} className="paper-grain bg-bg text-ink" linkClassName="font-display text-4xl font-semibold border-b border-line pb-4">
        <Emblem className="mx-auto mt-auto size-28" />
      </MobileMenu>
    </header>
  )
}

function Hero() {
  return (
    <section className="py-12 lg:py-20">
      <div className={`${container} grid items-center gap-14 lg:grid-cols-12 lg:gap-12`}>
        <div className="lg:col-span-7">
          <p className="flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.2em] text-ink-muted">
            <span className="h-[2px] w-10 bg-primary" /> {hero.eyebrow}
          </p>
          <h1 className="mt-6 font-display text-[46px] font-semibold leading-[1] tracking-[-0.02em] text-balance sm:text-[64px] lg:text-[88px] lg:leading-[0.96]">
            La terra che coltiviamo <em className="font-normal text-primary">da tre generazioni</em>
          </h1>
          <p className="mt-7 max-w-xl text-[18px] leading-relaxed text-ink-muted lg:text-[19px]">{hero.text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a href="#catalogo" className="btn btn-primary">{hero.cta} <ArrowRight size={17} /></a>
            <a href="#come-ordinare" className="btn btn-outline text-ink">Come si ordina</a>
            <span className="ml-3 hidden rotate-[-4deg] items-center gap-2 text-primary xl:flex">
              <HandArrow className="w-14 -scale-x-100" />
              <span className="font-accent text-[25px] leading-[0.95]">dal nostro campo<br />al tuo giardino!</span>
            </span>
          </div>
          <dl className="mt-12 grid grid-cols-3 divide-x divide-line border-y border-line py-5">
            {company.stats.map((s) => (
              <div key={s.label} className="px-3 first:pl-0 sm:px-6">
                <dt className="font-display text-[30px] font-semibold leading-none text-accent lg:text-[38px]">{s.value}</dt>
                <dd className="mt-1.5 text-[13px] leading-snug text-ink-muted sm:text-[14px]">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-[460px] pb-10 lg:col-span-5">
          <div className="absolute -left-2 top-14 w-[62%] rotate-[-7deg] bg-light p-2.5 pb-10 shadow-card sm:-left-10">
            <img src={images.aboutRaisedBeds} alt="" className="photo-warm aspect-square w-full object-cover" />
            <span className="absolute bottom-2 left-3 font-accent text-[20px] text-ink-muted">l'orto di famiglia</span>
          </div>
          <div className="relative ml-auto w-[80%] rotate-[2.5deg] bg-light p-3 pb-14 shadow-card">
            <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-[-3deg]" />
            <img src={images.heroGreenhouseDoor} alt="L'ingresso della nostra serra" className="photo-warm aspect-[4/5] w-full object-cover" />
            <span className="absolute bottom-3 left-4 font-accent text-[26px] text-ink">La serra grande, aprile</span>
          </div>
          <div className="absolute -bottom-3 right-1 grid size-[124px] rotate-[12deg] place-items-center rounded-full bg-primary text-center text-primary-ink shadow-card sm:right-[-14px]">
            <span className="font-display text-[11px] font-semibold uppercase leading-tight tracking-[0.08em]">Prezzi<br /><span className="text-[22px] normal-case italic tracking-normal">del</span><br />produttore</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="chi-siamo" className="border-y border-line bg-surface py-20 lg:py-28">
      <div className={container}>
        <div className="text-center">
          <p className="text-[12px] font-bold uppercase tracking-[0.24em] text-primary">{about.eyebrow}</p>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-[38px] font-semibold leading-[1.05] text-balance lg:text-[60px]">{about.title}</h2>
          <Ornament className="mt-6" />
        </div>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-5 text-[17px] leading-[1.75] text-ink-muted lg:col-span-4">
            <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-[76px] first-letter:font-semibold first-letter:leading-[0.8] first-letter:text-primary">{about.text[0]}</p>
            <p>{about.text[1]}</p>
          </div>

          <figure className="relative mx-auto w-[86%] max-w-[380px] rotate-[-2deg] bg-light p-3 pb-14 shadow-card lg:col-span-4 lg:w-full">
            <Tape className="-top-3 left-6 rotate-[-8deg]" />
            <Tape className="-top-3 right-6 rotate-[7deg]" />
            <img src={images.aboutFarmer} alt="Raccolta del mattino nei nostri campi" className="photo-warm aspect-[4/5] w-full object-cover" />
            <figcaption className="absolute bottom-3 left-4 font-accent text-[26px] text-ink">La raccolta del mattino</figcaption>
          </figure>

          <div className="lg:col-span-4">
            <blockquote className="border-l-[3px] border-primary pl-6">
              <p className="font-display text-[28px] italic leading-snug lg:text-[32px]">“Una pianta sana si riconosce dalle radici. Per questo le coltiviamo noi, una per una.”</p>
              <footer className="mt-4 font-accent text-[30px] text-primary">{about.signature}</footer>
            </blockquote>
            <ul className="mt-10 space-y-4">
              {about.values.map((v) => (
                <li key={v.title} className="flex gap-4">
                  <span className="relative mt-0.5 grid size-9 shrink-0 place-items-center text-accent">
                    <HandCircle className="absolute inset-0" /><Check size={16} stroke={2.4} />
                  </span>
                  <div>
                    <p className="font-display text-[19px] font-semibold">{v.title}</p>
                    <p className="text-[15px] text-ink-muted">{v.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Categories() {
  return (
    <section className="py-20 lg:py-28">
      <div className={container}>
        <div className="flex flex-col items-start gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.24em] text-primary">{sectionTitles.categories.eyebrow}</p>
            <h2 className="mt-3 font-display text-[38px] font-semibold leading-none lg:text-[56px]">Le nostre coltivazioni</h2>
          </div>
          <p className="max-w-sm text-[16px] text-ink-muted">Quattro reparti, oltre 230 varietà coltivate ogni stagione nei nostri campi e nelle serre.</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {categories.map((c, i) => (
            <a key={c.id} href="#catalogo" className="group grid grid-cols-[110px_1fr] items-center gap-5 border-b border-line pb-5 sm:block sm:border-0 sm:pb-0">
              <div className="border border-line bg-light p-2 shadow-card">
                <div className="overflow-hidden border border-line">
                  <img src={c.image} alt={c.name} className="photo-warm aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:aspect-[4/5]" />
                </div>
              </div>
              <div className="sm:mt-5">
                <p className="font-display text-[15px] italic text-primary">{roman[i]}.</p>
                <h3 className="font-display text-[23px] font-semibold leading-tight lg:text-[25px]">{c.name}</h3>
                <p className="mt-1.5 text-[15px] leading-snug text-ink-muted">{c.description}</p>
                <span className="mt-3 inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.12em] text-primary">
                  {c.count} varietà <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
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
    <article className="relative flex flex-col border border-line bg-light p-4 shadow-card">
      <div className="grid grid-cols-[120px_1fr] gap-4 sm:block">
        <div className="relative">
          <img src={p.image} alt={p.name} className="photo-warm aspect-square w-full object-cover" />
          {p.badge && <span className="absolute left-0 top-3 hidden bg-accent px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-accent-ink sm:block">{p.badge}</span>}
        </div>
        <div className="sm:mt-5 sm:border-t-2 sm:border-dashed sm:border-line sm:pt-4">
          <p className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-accent">{categoryName[p.category]}</p>
          <h3 className="mt-1 font-display text-[22px] font-semibold leading-tight sm:text-[25px]">{p.name}</h3>
          <p className="font-display text-[15px] italic text-ink-muted">{p.latin}</p>
          <p className="mt-1 text-[14px] text-ink-muted">{p.size}</p>
          <p className="mt-2 font-display text-[24px] font-bold text-primary sm:hidden">{formatPrice(p.price)}</p>
        </div>
      </div>
      <div className="absolute right-6 top-6 hidden size-[84px] rotate-[8deg] place-items-center rounded-full border-2 border-dashed border-primary-ink/60 bg-primary text-primary-ink shadow-card outline-[3px] outline-primary sm:grid">
        <span className="font-display text-[21px] font-bold leading-none">{formatPrice(p.price)}</span>
      </div>
      <div className="mt-5 flex gap-2 sm:mt-auto sm:pt-5">
        <QuantityStepper variant={theme.components.stepper} />
        <AddToCartButton small className="flex-1 px-3!" />
      </div>
    </article>
  )
}

function Catalog() {
  return (
    <section id="catalogo" className="border-t border-line py-20 lg:py-28">
      <div className={container}>
        <div className="text-center">
          <p className="text-[12px] font-bold uppercase tracking-[0.24em] text-primary">{sectionTitles.catalog.eyebrow}</p>
          <h2 className="mt-3 font-display text-[38px] font-semibold leading-none lg:text-[56px]">{sectionTitles.catalog.title}</h2>
          <p className="mt-3 rotate-[-2deg] font-accent text-[28px] text-accent">appena uscite dalla serra</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {featured.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
        <div className="mt-12 text-center">
          <a href="#" className="btn btn-outline text-ink">Sfoglia tutto il catalogo <ArrowRight size={16} /></a>
        </div>
      </div>
    </section>
  )
}

function HowToOrder() {
  return (
    <section id="come-ordinare" className="paper-grain bg-accent py-20 text-accent-ink lg:py-28">
      <div className={container}>
        <div className="text-center">
          <p className="text-[12px] font-bold uppercase tracking-[0.24em] text-accent-ink/70">{sectionTitles.order.eyebrow}</p>
          <h2 className="mt-3 font-display text-[38px] font-semibold leading-none lg:text-[56px]">Come funziona un ordine</h2>
          <p className="mt-3 font-accent text-[26px] text-accent-ink/80">semplice, come in bottega</p>
        </div>
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {orderSteps.map((s, i) => (
            <li key={s.title} className="relative flex gap-5 lg:block lg:text-center">
              <span className="relative grid size-20 shrink-0 place-items-center lg:mx-auto lg:size-24">
                <HandCircle className="absolute inset-0 text-accent-ink/70" />
                <span className="font-display text-[38px] italic">{i + 1}</span>
              </span>
              {i < 3 && <HandArrow className="absolute -right-10 top-6 hidden w-20 text-accent-ink/40 lg:block" />}
              <div>
                <h3 className="font-display text-[23px] font-semibold lg:mt-5">{s.title}</h3>
                <p className="mt-2 text-[15.5px] leading-relaxed text-accent-ink/75 lg:mx-auto lg:max-w-[15rem]">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mx-auto mt-14 max-w-2xl border-2 border-dashed border-accent-ink/35 px-6 py-5 text-center">
          <p className="text-[16px]"><strong className="font-semibold">Nessun pagamento online.</strong> Paghi solo dopo la nostra telefonata di conferma: in contanti al ritiro, con bonifico o carta in bottega.</p>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer id="contatti" className="bg-dark pb-24 pt-16 text-dark-ink lg:pb-8 lg:pt-20">
      <div className={container}>
        <div className="grid gap-12 lg:grid-cols-[auto_1fr] lg:gap-20">
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <Emblem tone="light" className="size-32" />
            <p className="mt-5 max-w-[16rem] font-accent text-[24px] leading-tight text-dark-muted">Fatto con le mani, cresciuto con il sole della Campania.</p>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <FooterBlock title="La bottega">
              <li className="flex gap-2.5"><Pin size={17} className="mt-0.5 shrink-0" />{company.address}<br />{company.city}</li>
            </FooterBlock>
            <FooterBlock title="Orari">
              {company.hours.map((h) => <li key={h.days}><span className="font-semibold">{h.days}</span><br /><span className="text-dark-muted">{h.time}</span></li>)}
            </FooterBlock>
            <FooterBlock title="Scrivici">
              <li className="flex gap-2.5"><Phone size={17} className="shrink-0" />{company.phone}</li>
              <li className="flex gap-2.5"><Mail size={17} className="shrink-0" />{company.email}</li>
            </FooterBlock>
            <FooterBlock title="Seguici">
              {company.social.map((s) => {
                const Icon = socialIcon[s.id]
                return <li key={s.id}><a href={s.href} className="flex items-center gap-2.5 hover:text-primary"><Icon size={17} />{s.label}</a></li>
              })}
            </FooterBlock>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-2 border-t border-dark-ink/15 pt-6 text-[13px] text-dark-muted sm:flex-row sm:justify-between">
          <p>© 2027 {company.legalName} · {company.vat}</p>
          <p>Privacy · Cookie · Contenuti dimostrativi</p>
        </div>
      </div>
    </footer>
  )
}

function FooterBlock({ title, children }) {
  return (
    <div>
      <h4 className="font-display text-[19px] font-semibold italic">{title}</h4>
      <span className="mt-2 block h-[2px] w-8 bg-primary" />
      <ul className="mt-4 space-y-3 text-[15px] leading-snug">{children}</ul>
    </div>
  )
}

export default function RusticHome() {
  return (
    <ThemeScope theme={theme}>
      <div className="paper-grain">
        <TopBar />
        <Header />
        <main>
          <Hero />
          <About />
          <Categories />
          <Catalog />
          <HowToOrder />
        </main>
        <Footer />
      </div>
      <PresentationBar current={theme.number} />
    </ThemeScope>
  )
}
