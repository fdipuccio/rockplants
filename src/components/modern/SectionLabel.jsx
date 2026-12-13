export default function SectionLabel({ n, children }) {
  return (
    <p className="flex items-center gap-2 text-[13px] font-medium text-ink-muted">
      <span className="font-display tabular-nums text-ink">({n})</span> {children}
    </p>
  )
}
