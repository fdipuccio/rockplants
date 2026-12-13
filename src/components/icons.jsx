// Icone SVG lineari: ereditano colore (currentColor) e spessore dal contesto.
const base = (props) => ({
  width: props.size ?? 20,
  height: props.size ?? 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: props.stroke ?? 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  className: props.className,
})

export const CartIcon = (p) => (
  <svg {...base(p)}><path d="M3 4h2l2.2 10.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L20.5 8H6.2" /><circle cx="9.5" cy="19.5" r="1.2" /><circle cx="17" cy="19.5" r="1.2" /></svg>
)
export const BagIcon = (p) => (
  <svg {...base(p)}><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></svg>
)
export const BasketIcon = (p) => (
  <svg {...base(p)}><path d="M3 10h18l-2 9H5l-2-9Z" /><path d="m7.5 10 3-6M16.5 10l-3-6M8 14v2M12 14v2M16 14v2" /></svg>
)
export const MenuIcon = (p) => (<svg {...base(p)}><path d="M4 7h16M4 12h16M4 17h10" /></svg>)
export const CloseIcon = (p) => (<svg {...base(p)}><path d="M6 6l12 12M18 6 6 18" /></svg>)
export const ArrowRight = (p) => (<svg {...base(p)}><path d="M4 12h15M13 6l6 6-6 6" /></svg>)
export const ArrowUpRight = (p) => (<svg {...base(p)}><path d="M7 17 17 7M8 7h9v9" /></svg>)
export const ArrowLeft = (p) => (<svg {...base(p)}><path d="M20 12H5M11 6l-6 6 6 6" /></svg>)
export const ArrowDown = (p) => (<svg {...base(p)}><path d="M12 4v15M6 13l6 6 6-6" /></svg>)
export const Plus = (p) => (<svg {...base(p)}><path d="M12 5v14M5 12h14" /></svg>)
export const Minus = (p) => (<svg {...base(p)}><path d="M5 12h14" /></svg>)
export const Check = (p) => (<svg {...base(p)}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>)
export const Search = (p) => (<svg {...base(p)}><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>)
export const Phone = (p) => (<svg {...base(p)}><path d="M5 4h3.5l1.6 4-2.2 1.4a11 11 0 0 0 6.7 6.7l1.4-2.2 4 1.6V19a1.5 1.5 0 0 1-1.6 1.5A16 16 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4Z" /></svg>)
export const Mail = (p) => (<svg {...base(p)}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></svg>)
export const Pin = (p) => (<svg {...base(p)}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>)
export const Clock = (p) => (<svg {...base(p)}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>)
export const Leaf = (p) => (<svg {...base(p)}><path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15" /><path d="M5 19 13 11" /></svg>)
export const Sprout = (p) => (<svg {...base(p)}><path d="M12 20v-8" /><path d="M12 12c0-4 3-6.5 7-6.5 0 4-3 6.5-7 6.5Z" /><path d="M12 14c0-3-2.4-5-5.5-5 0 3 2.4 5 5.5 5Z" /></svg>)
export const Hand = (p) => (<svg {...base(p)}><path d="M7 12V6.5a1.5 1.5 0 0 1 3 0V11m0-5.5a1.5 1.5 0 0 1 3 0V11m0-4a1.5 1.5 0 0 1 3 0v4m0-2a1.5 1.5 0 0 1 3 0v5a6 6 0 0 1-6 6h-1.5a6 6 0 0 1-4.6-2.2L4 15.2a1.5 1.5 0 0 1 2.3-1.9L7 14" /></svg>)
export const Chat = (p) => (<svg {...base(p)}><path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12Z" /></svg>)
export const Send = (p) => (<svg {...base(p)}><path d="M20.5 3.5 10 14M20.5 3.5 14 21l-4-7-7-4 17.5-6.5Z" /></svg>)
export const Truck = (p) => (<svg {...base(p)}><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="18" r="1.6" /><circle cx="17" cy="18" r="1.6" /></svg>)

export const Instagram = (p) => (<svg {...base(p)}><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".6" fill="currentColor" /></svg>)
export const Facebook = (p) => (<svg {...base(p)}><path d="M14.5 8H17V4.5h-2.5A3.5 3.5 0 0 0 11 8v2.5H8.5V14H11v6.5h3.5V14H17l.5-3.5h-3V8.5a.5.5 0 0 1 .5-.5Z" /></svg>)
export const Whatsapp = (p) => (<svg {...base(p)}><path d="M4 20l1.2-4A8 8 0 1 1 8 18.8L4 20Z" /><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8a4.5 4.5 0 0 1-2.3-2.3l.8-1-1-2-1.5.5Z" /></svg>)

export const socialIcon = { instagram: Instagram, facebook: Facebook, whatsapp: Whatsapp }
