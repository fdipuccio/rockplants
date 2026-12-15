import { useCatalog } from '../../api/CatalogContext.js'
import { sectionTitles } from '../../data/content.js'
import { ArrowRight } from '../icons.jsx'
import ProductCard from './ProductCard.jsx'
import ProductCardSkeleton from './ProductCardSkeleton.jsx'
import SectionHead from './SectionHead.jsx'
import { container } from './layout.js'

const HOME_LIMIT = 8
const chip = 'h-10 shrink-0 rounded-full px-4 text-[14px] font-medium transition-colors'

export default function Catalog() {
  const { status, products, categories, activeCategory, setActiveCategory, reload } = useCatalog()

  // "Tutte" mostra i prodotti in evidenza (o i primi, se nessuno lo è); una categoria mostra i suoi prodotti.
  const featured = products.filter((p) => p.featured)
  const base = activeCategory ? products.filter((p) => p.category === activeCategory) : featured.length ? featured : products
  const visible = base.slice(0, HOME_LIMIT)

  return (
    <section id="catalogo" className="border-t border-line py-24 lg:py-32">
      <div className={container}>
        <SectionHead n="03" label={sectionTitles.catalog.eyebrow} title={sectionTitles.catalog.title}>
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:px-0">
            <button onClick={() => setActiveCategory(null)} className={`${chip} ${!activeCategory ? 'bg-primary text-primary-ink' : 'bg-surface text-ink-muted hover:text-ink'}`}>Tutte</button>
            {categories.map((c) => (
              <button key={c.slug} onClick={() => setActiveCategory(c.slug)} className={`${chip} ${activeCategory === c.slug ? 'bg-primary text-primary-ink' : 'bg-surface text-ink-muted hover:text-ink'}`}>{c.shortName}</button>
            ))}
          </div>
        </SectionHead>

        <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 lg:mt-14 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14">
          {status === 'loading' && Array.from({ length: HOME_LIMIT }, (_, i) => <ProductCardSkeleton key={i} />)}
          {status === 'ready' && visible.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>

        {status === 'error' && (
          <div className="mt-10 rounded-card bg-surface p-8 text-center lg:mt-14">
            <p className="text-ink-muted">Non riusciamo a caricare il catalogo in questo momento.</p>
            <button onClick={reload} className="btn btn-outline mt-5 border-line! text-ink">Riprova</button>
          </div>
        )}
        {status === 'ready' && visible.length === 0 && (
          <p className="mt-10 rounded-card bg-surface p-8 text-center text-ink-muted lg:mt-14">Nessuna pianta disponibile in questa categoria.</p>
        )}

        <div className="mt-14 flex justify-center">
          <a href="#" className="btn btn-outline border-line! text-ink">Vedi tutto il catalogo <ArrowRight size={17} /></a>
        </div>
      </div>
    </section>
  )
}
