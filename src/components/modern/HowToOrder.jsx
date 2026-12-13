import { orderSteps, sectionTitles } from '../../data/content.js'
import { ArrowRight, CartIcon, Leaf, Phone, Send } from '../icons.jsx'
import SectionLabel from './SectionLabel.jsx'
import { container } from './layout.js'

const stepIcons = [Leaf, CartIcon, Send, Phone]

export default function HowToOrder() {
  return (
    <section id="come-ordinare" className="px-3 lg:px-6">
      <div className="rounded-[24px] bg-surface py-20 lg:rounded-[32px] lg:py-28">
        <div className={`${container} grid gap-12 lg:grid-cols-12 lg:gap-10`}>
          <div className="lg:col-span-4">
            <SectionLabel n="04">{sectionTitles.order.eyebrow}</SectionLabel>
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
