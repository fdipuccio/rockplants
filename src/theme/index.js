import natural from './themes/natural.js'
import minimal from './themes/minimal.js'
import rustic from './themes/rustic.js'
import botanical from './themes/botanical.js'

export const themes = [natural, minimal, rustic, botanical]
export const themeById = Object.fromEntries(themes.map((t) => [t.id, t]))

/** Converte un oggetto tema in variabili CSS (consumate da index.css). */
export function themeToCssVars(t) {
  const c = t.colors
  const b = t.button
  return {
    '--c-bg': c.bg,
    '--c-surface': c.surface,
    '--c-surface-alt': c.surfaceAlt,
    '--c-ink': c.ink,
    '--c-ink-muted': c.inkMuted,
    '--c-line': c.line,
    '--c-primary': c.primary,
    '--c-primary-hover': c.primaryHover,
    '--c-primary-ink': c.primaryInk,
    '--c-accent': c.accent,
    '--c-accent-ink': c.accentInk,
    '--c-dark': c.dark,
    '--c-dark-ink': c.darkInk,
    '--c-dark-muted': c.darkMuted,
    '--c-light': c.light,
    '--c-light-ink': c.lightInk,
    '--f-display': t.fonts.display,
    '--f-body': t.fonts.body,
    '--f-accent': t.fonts.accent,
    '--r-btn': t.radius.btn,
    '--r-card': t.radius.card,
    '--r-img': t.radius.img,
    '--r-input': t.radius.input,
    '--s-card': t.shadow.card,
    '--btn-px': b.px,
    '--btn-py': b.py,
    '--btn-px-base': b.px,
    '--btn-py-base': b.py,
    '--btn-fs': b.fs,
    '--btn-fs-base': b.fs,
    '--btn-fw': b.fw,
    '--btn-ls': b.ls,
    '--btn-tt': b.tt,
    '--btn-bw': b.bw,
  }
}
