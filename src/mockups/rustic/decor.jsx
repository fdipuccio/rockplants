// Elementi grafici "artigianali" del Mockup 3
import { company } from '../../data/company.js'

export function Emblem({ className = '', tone = 'ink' }) {
  const c = tone === 'light' ? 'var(--c-dark-ink)' : 'var(--c-ink)'
  const accent = tone === 'light' ? 'var(--c-dark-ink)' : 'var(--c-primary)'
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label={company.legalName}>
      <defs>
        <path id={`rus-top-${tone}`} d="M100 100m-72 0a72 72 0 1 1 144 0" />
        <path id={`rus-bot-${tone}`} d="M28 100a72 72 0 0 0 144 0" />
      </defs>
      <circle cx="100" cy="100" r="96" fill="none" stroke={c} strokeWidth="2.5" />
      <circle cx="100" cy="100" r="89" fill="none" stroke={c} strokeWidth="1" />
      <circle cx="100" cy="100" r="56" fill="none" stroke={c} strokeWidth="1" />
      <text fill={c} fontSize="15" letterSpacing="3.5" fontFamily="var(--f-body)" fontWeight="700">
        <textPath href={`#rus-top-${tone}`} startOffset="50%" textAnchor="middle">AZIENDA AGRICOLA</textPath>
      </text>
      <text fill={c} fontSize="13" letterSpacing="4" fontFamily="var(--f-body)" fontWeight="700">
        <textPath href={`#rus-bot-${tone}`} startOffset="50%" textAnchor="middle" dominantBaseline="hanging">· DAL {company.founded} ·</textPath>
      </text>
      <text x="100" y="98" textAnchor="middle" fill={c} fontFamily="var(--f-display)" fontStyle="italic" fontWeight="600" fontSize="27">Le Radici</text>
      <g transform="translate(86 104)" stroke={accent} strokeWidth="1.6" fill="none" strokeLinecap="round">
        <path d="M14 26V6" /><path d="M14 12c-5-1-8-5-8-9 5 1 8 4 8 9Zm0 0c5-1 8-5 8-9-5 1-8 4-8 9Zm0 7c-5-1-8-5-8-9 5 1 8 4 8 9Zm0 0c5-1 8-5 8-9-5 1-8 4-8 9Z" />
      </g>
    </svg>
  )
}

export function Ornament({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-4 text-primary ${className}`} aria-hidden>
      <span className="h-px w-16 bg-current opacity-50" />
      <svg viewBox="0 0 60 20" className="h-4 w-12" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
        <path d="M2 10h56" /><path d="M30 10c-4-6-10-7-14-5 3 4 8 6 14 5Zm0 0c4-6 10-7 14-5-3 4-8 6-14 5Zm0 0c-4 6-10 7-14 5 3-4 8-6 14-5Zm0 0c4 6 10 7 14 5-3-4-8-6-14-5Z" />
      </svg>
      <span className="h-px w-16 bg-current opacity-50" />
    </div>
  )
}

export function HandCircle({ className = '' }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
      <path d="M52 6C26 4 7 22 8 48c1 27 22 45 47 44 25-1 39-22 37-46C90 22 72 7 46 9" />
    </svg>
  )
}

export function HandArrow({ className = '' }) {
  return (
    <svg viewBox="0 0 120 60" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 40c20-26 58-34 104-14" /><path d="M96 14l13 12-16 6" />
    </svg>
  )
}

export function Tape({ className = '' }) {
  return <span aria-hidden className={`absolute h-7 w-24 bg-surface-alt/80 shadow-sm ${className}`} />
}
