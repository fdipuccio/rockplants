// Elementi decorativi organici del Mockup 1
export function OliveSprig({ className = '', leaves = 9 }) {
  const items = Array.from({ length: leaves }, (_, i) => {
    const t = (i + 1) / (leaves + 1)
    const x = 20 + t * 200
    const y = 150 - Math.sin(t * Math.PI * 0.9) * 70 - t * 30
    const side = i % 2 ? 1 : -1
    return { x, y, r: -35 + side * 48 - t * 20, side }
  })
  return (
    <svg viewBox="0 0 240 170" fill="none" className={className} aria-hidden>
      <path d="M10 160C70 120 130 70 230 40" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      {items.map((l, i) => (
        <ellipse key={i} cx={l.x} cy={l.y + l.side * 9} rx="17" ry="5.2" transform={`rotate(${l.r} ${l.x} ${l.y + l.side * 9})`} stroke="currentColor" strokeWidth="1.2" />
      ))}
      <circle cx="120" cy="104" r="5" fill="currentColor" opacity=".55" />
      <circle cx="176" cy="74" r="4.2" fill="currentColor" opacity=".55" />
    </svg>
  )
}

export function Blob({ className = '' }) {
  return (
    <svg viewBox="0 0 600 600" className={className} aria-hidden>
      <path fill="currentColor" d="M421 72c62 33 117 92 128 161 11 70-21 150-70 210-50 60-117 100-190 101-74 1-153-37-198-99S27 297 47 226 132 92 200 62s159-23 221 10Z" />
    </svg>
  )
}

export function RotatingBadge({ text, className = '' }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <defs><path id="nat-circle" d="M100 100m-74 0a74 74 0 1 1 148 0a74 74 0 1 1-148 0" /></defs>
      <circle cx="100" cy="100" r="98" fill="currentColor" />
      <text fill="var(--c-primary-ink)" fontSize="15.5" letterSpacing="4.2" fontFamily="var(--f-body)" fontWeight="500">
        <textPath href="#nat-circle">{text}</textPath>
      </text>
      <g transform="translate(76 70) scale(2)" stroke="var(--c-primary-ink)" strokeWidth="1.1" fill="none" strokeLinecap="round">
        <path d="M12 26V12" /><path d="M12 12c0-5 3.5-8 9-8 0 5-3.5 8-9 8Z" /><path d="M12 16c0-4-3-6.5-7.5-6.5 0 4 3 6.5 7.5 6.5Z" />
      </g>
    </svg>
  )
}

export function Logo({ className = '' }) {
  return (
    <a href="#" className={`flex flex-col items-center leading-none ${className}`}>
      <span className="flex items-center gap-2">
        <svg viewBox="0 0 32 32" className="size-7 text-primary" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
          <path d="M16 29V14" /><path d="M16 14c0-6 4-10 11-10 0 6-4 10-11 10Z" /><path d="M16 19c0-5-3.5-8-9-8 0 5 3.5 8 9 8Z" />
        </svg>
        <span className="font-display text-[30px] font-medium italic tracking-tight text-ink">Le Radici</span>
      </span>
      <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.34em] text-ink-muted">Azienda Agricola</span>
    </a>
  )
}
