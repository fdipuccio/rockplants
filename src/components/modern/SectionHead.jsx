import SectionLabel from './SectionLabel.jsx'

export default function SectionHead({ n, label, title, children }) {
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <SectionLabel n={n}>{label}</SectionLabel>
        <h2 className="mt-4 font-display text-[40px] font-bold leading-none tracking-[-0.04em] lg:text-[64px]">{title}</h2>
      </div>
      {children}
    </div>
  )
}
