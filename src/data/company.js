// Dati aziendali DIMOSTRATIVI — da sostituire con quelli reali.
export const company = {
  name: 'Le Radici',
  legalName: 'Azienda Agricola Le Radici',
  descriptor: 'Azienda Agricola',
  founded: 1962,
  region: 'Campania',
  address: 'Contrada delle Serre 24',
  city: '80040 Località Campi (NA)',
  phone: '+39 081 000 0000',
  whatsapp: '+39 333 000 0000',
  email: 'ordini@leradici-demo.it',
  vat: 'P.IVA 01234567890',
  hours: [
    { days: 'Lun – Ven', time: '8:00 – 13:00 · 15:00 – 19:00' },
    { days: 'Sabato', time: '8:00 – 13:00' },
    { days: 'Domenica', time: 'Chiuso' },
  ],
  social: [
    { id: 'instagram', label: 'Instagram', handle: '@leradici.vivaio', href: '#' },
    { id: 'facebook', label: 'Facebook', handle: 'Le Radici Azienda Agricola', href: '#' },
    { id: 'whatsapp', label: 'WhatsApp', handle: '+39 333 000 0000', href: '#' },
  ],
  stats: [
    { value: '60+', label: 'anni di coltivazione' },
    { value: '350', label: 'varietà in vivaio' },
    { value: '4 ha', label: 'di serre e campi' },
  ],
}

export const navigation = [
  { label: 'Home', href: '#', active: true },
  { label: 'Catalogo', href: '#catalogo' },
  // Nascosto insieme alla sezione Chi siamo; decommentare per ripristinare.
  // { label: 'Chi siamo', href: '#chi-siamo' },
  { label: 'Contatti', href: '#contatti' },
]

export const cartDemoCount = 2
