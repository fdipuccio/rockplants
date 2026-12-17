import { Sprout } from '../icons.jsx'

export default function Logo() {
  return (
    <a href="#" className="flex items-center gap-2.5">
      <span className="grid size-8 place-items-center rounded-[9px] bg-primary text-primary-ink">
        <Sprout size={18} stroke={1.9} />
      </span>
      <span className="font-display text-[19px] font-bold tracking-[-0.03em]">
        rock plants<span className="text-ink-muted font-medium">.</span>
      </span>
    </a>
  )
}
