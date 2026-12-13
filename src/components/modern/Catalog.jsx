import { categories } from '../../data/categories.js'
import { sectionTitles } from '../../data/content.js'
import { featuredProductIds } from '../../data/homeContent.js'
import { pickProducts } from '../../data/products.js'
import { ArrowRight } from '../icons.jsx'
import ProductCard from './ProductCard.jsx'
import SectionHead from './SectionHead.jsx'
import { container } from './layout.js'

const featured = pickProducts(featuredProductIds)

export default function Catalog() {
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
