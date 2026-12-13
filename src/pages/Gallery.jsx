import { Link } from 'react-router-dom'
import { themes } from '../theme/index.js'
import { company } from '../data/company.js'
import { ArrowUpRight } from '../components/icons.jsx'

const fontName = (stack) => stack.split(',')[0].replaceAll('"', '')
const swatchKeys = ['bg', 'surface', 'primary', 'accent', 'ink', 'dark', 'light']

function Preview({ theme }) {
  return (
    <div className="relative pb-10 pr-6 sm:pr-14">
      {/* Browser desktop */}
      <div className="overflow-hidden rounded-[10px] border border-deck-line bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,.35)] transition-transform duration-500 group-hover:-translate-y-1">
        <div className="flex h-7 items-center gap-1.5 border-b border-deck-line bg-[#f7f6f3] px-3">
          <span className="size-2 rounded-full bg-deck-line" /><span className="size-2 rounded-full bg-deck-line" /><span className="size-2 rounded-full bg-deck-line" />
          <span className="ml-3 h-3.5 flex-1 rounded-full bg-white" />
        </div>
        <img src={`/previews/mockup-${theme.number}-desktop.jpg`} alt={`Anteprima desktop ${theme.name}`} className="aspect-[16/10] w-full object-cover object-top" loading="lazy" />
      </div>
      {/* Telefono */}
      <div className="absolute bottom-0 right-0 w-[24%] min-w-[92px] overflow-hidden rounded-[18px] border-[4px] border-deck-ink bg-deck-ink shadow-[0_24px_40px_-18px_rgba(0,0,0,.5)] transition-transform duration-500 group-hover:-translate-y-2">
        <img src={`/previews/mockup-${theme.number}-mobile.jpg`} alt={`Anteprima mobile ${theme.name}`} className="aspect-[390/780] w-full rounded-[13px] object-cover object-top" loading="lazy" />
      </div>
    </div>
  )
}

export default function Gallery() {
  return (
    <div className="min-h-screen bg-deck-bg font-deck text-deck-ink">
      <header className="mx-auto flex max-w-[1360px] items-center justify-between px-5 py-6 text-[13px] sm:px-10">
        <span className="font-semibold">{company.legalName}</span>
        <span className="text-deck-muted">Presentazione · Dicembre 2026</span>
      </header>

      <section className="mx-auto max-w-[1360px] px-5 pb-16 pt-10 sm:px-10 lg:pb-24 lg:pt-20">
        <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-deck-muted">Proposte grafiche · Homepage</p>
        <h1 className="mt-5 max-w-4xl text-[44px] font-semibold leading-[0.98] tracking-[-0.035em] sm:text-[68px] lg:text-[88px]">
          Quattro direzioni creative per il nuovo sito
        </h1>
        <div className="mt-10 grid gap-8 border-t border-deck-line pt-8 sm:grid-cols-3">
          <p className="text-[15px] leading-relaxed text-deck-muted sm:col-span-2 sm:max-w-xl">
            Ogni proposta presenta la stessa homepage — contenuti, catalogo e flusso d’ordine — con un’identità visiva diversa: layout, tipografia, palette, fotografia e componenti. Clicca su una proposta per aprirla a schermo intero.
          </p>
          <ul className="space-y-1.5 text-[14px]">
            <li className="flex justify-between border-b border-deck-line pb-1.5"><span className="text-deck-muted">Formato</span> Desktop + Smartphone</li>
            <li className="flex justify-between border-b border-deck-line pb-1.5"><span className="text-deck-muted">Pagine</span> Homepage</li>
            <li className="flex justify-between"><span className="text-deck-muted">Stato</span> Mockup statici</li>
          </ul>
        </div>
      </section>

      <main className="mx-auto grid max-w-[1360px] gap-x-12 gap-y-20 px-5 pb-28 sm:px-10 lg:grid-cols-2 lg:gap-y-24">
        {themes.map((t) => (
          <Link key={t.id} to={`/mockup-${t.number}`} className="group block">
            <Preview theme={t} />
            <div className="mt-8 grid grid-cols-[auto_1fr_auto] items-start gap-5">
              <span className="text-[56px] font-semibold leading-[0.8] tracking-[-0.05em] text-deck-line transition-colors group-hover:text-deck-ink">0{t.number}</span>
              <div>
                <h2 className="text-[26px] font-semibold tracking-[-0.02em]">{t.name}</h2>
                <p className="mt-0.5 text-[14px] text-deck-muted">{t.tagline}</p>
              </div>
              <span className="grid size-11 place-items-center rounded-full border border-deck-line transition-colors group-hover:border-deck-ink group-hover:bg-deck-ink group-hover:text-white">
                <ArrowUpRight size={18} />
              </span>
            </div>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-deck-muted">{t.description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-deck-line pt-5 text-[13px]">
              <div className="flex -space-x-1.5">
                {[...new Set(swatchKeys.map((k) => t.colors[k]))].map((c) => (
                  <span key={c} title={c} className="size-7 rounded-full border-2 border-deck-bg" style={{ background: c }} />
                ))}
              </div>
              <p><span className="text-deck-muted">Titoli</span> <span style={{ fontFamily: t.fonts.display }} className="text-[16px]">{fontName(t.fonts.display)}</span></p>
              <p><span className="text-deck-muted">Testi</span> <span style={{ fontFamily: t.fonts.body }}>{fontName(t.fonts.body)}</span></p>
            </div>
          </Link>
        ))}
      </main>

      <footer className="border-t border-deck-line">
        <p className="mx-auto max-w-[1360px] px-5 py-8 text-[13px] text-deck-muted sm:px-10">
          Mockup statici a scopo di valutazione grafica. Testi, prezzi e prodotti sono dimostrativi; fotografie con licenza Unsplash / CC0 (vedi IMAGE_CREDITS.md).
        </p>
      </footer>
    </div>
  )
}
