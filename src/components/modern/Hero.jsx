import { company } from '../../data/company.js'
import { hero } from '../../data/content.js'
import { homeContent } from '../../data/homeContent.js'
import { images } from '../../data/images.js'
import { ArrowRight, ArrowUpRight, Check } from '../icons.jsx'
import { container } from './layout.js'

const h = homeContent.hero

export default function Hero() {
  const stats = [...company.stats, h.extraStat]
  return (
    <section className="pt-12 lg:pt-20">
      <div className={`${container} grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10`}>
        <div className="lg:col-span-8">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1.5 text-[13px] font-medium text-ink-muted">
            <span className="size-2 rounded-full bg-accent" /> {hero.eyebrow}
          </p>
          <h1 className="font-display text-[50px] font-bold leading-[0.94] tracking-[-0.045em] sm:text-[80px] lg:text-[112px]">
            {h.headingBefore}
            <span className="mx-3 inline-block h-[0.72em] w-[1.6em] translate-y-[0.06em] overflow-hidden rounded-full align-baseline lg:mx-5">
              <img src={images.aboutSeedlingTrays} alt="" className="size-full object-cover" />
            </span>
            {`${h.headingAfter} `}<span className="text-ink-muted/60">{h.headingMuted}</span>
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
          <img src={images.heroShop} alt={h.imageAlt} className="size-full object-cover" />
          <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-3 sm:right-auto lg:bottom-8 lg:left-8">
            <div className="rounded-[16px] bg-bg/95 p-4 backdrop-blur sm:w-[300px]">
              <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-ink-muted">{h.banner.eyebrow}</p>
              <p className="mt-1 font-display text-[22px] font-bold tracking-tight">{h.banner.title}</p>
              <div className="mt-3 flex items-center justify-between border-t border-line pt-3 text-[13px]">
                <span className="text-ink-muted">{h.banner.meta}</span>
                <ArrowUpRight size={18} />
              </div>
            </div>
          </div>
          <div className="absolute right-8 top-8 hidden items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-[13px] font-medium text-primary-ink lg:flex">
            <Check size={16} /> {h.pill}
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
