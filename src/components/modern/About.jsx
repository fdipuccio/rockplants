import { about } from '../../data/content.js'
import { homeContent } from '../../data/homeContent.js'
import { images } from '../../data/images.js'
import { Check } from '../icons.jsx'
import SectionLabel from './SectionLabel.jsx'
import { container } from './layout.js'

const a = homeContent.about

export default function About() {
  return (
    <section id="chi-siamo" className="py-24 lg:py-32">
      <div className={`${container} grid gap-6 lg:grid-cols-12 lg:gap-10`}>
        <div className="lg:col-span-3"><SectionLabel n="01">{about.eyebrow}</SectionLabel></div>
        <h2 className="font-display text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-balance lg:col-span-9 lg:text-[48px]">
          {a.headingMain}{' '}
          <span className="text-ink-muted/55">{a.headingMuted}</span>
        </h2>
      </div>
      <div className={`${container} mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-10`}>
        <div className="lg:col-span-3" />
        <div className="overflow-hidden rounded-img lg:col-span-5">
          <img src={images.aboutHandsPlant} alt={a.imageAlt} className="aspect-[4/3] size-full object-cover lg:aspect-[4/4.2]" />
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
