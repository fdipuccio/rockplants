// Segnaposto mostrato mentre il catalogo si carica (stesse proporzioni della scheda reale).
export default function ProductCardSkeleton() {
  return (
    <div className="flex animate-pulse flex-col" aria-hidden>
      <div className="aspect-square rounded-img bg-surface" />
      <div className="mt-4 space-y-2">
        <div className="h-4 w-3/4 rounded bg-surface" />
        <div className="h-3.5 w-1/2 rounded bg-surface" />
      </div>
      <div className="mt-4 h-11 rounded-btn bg-surface" />
    </div>
  )
}
