import { categories } from '../../data/categories.js'
import { sectionTitles } from '../../data/content.js'
import { ArrowRight, ArrowUpRight } from '../icons.jsx'
import SectionHead from './SectionHead.jsx'
import { container } from './layout.js'

export default function Categories() {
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
