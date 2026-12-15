// Prodotti DIMOSTRATIVI (solo per il database locale di sviluppo). Prezzi in euro, convertiti in centesimi dal seed.
// `image` è il nome del file in seed/images/. I primi 8 (featured) compaiono in homepage, nell'ordine indicato.
export const products = [
  { slug: 'monstera', name: 'Monstera deliciosa', latin: 'Monstera deliciosa', size: 'Vaso Ø 19 cm', price: 29, category: 'ornamentali', featured: true, image: 'p-monstera.jpg',
    description: 'Grandi foglie lucide e forate, simbolo del verde da interno. Cresce bene in luce intensa ma non diretta.' },
  { slug: 'sansevieria', name: 'Sansevieria', latin: 'Dracaena trifasciata', size: 'Vaso Ø 17 cm', price: 18.5, category: 'ornamentali', featured: true, image: 'p-sansevieria.jpg',
    description: 'Robusta e quasi indistruttibile: tollera poca luce e dimenticanze nelle annaffiature.' },
  { slug: 'ficus', name: 'Ficus lyrata', latin: 'Ficus lyrata', size: 'Vaso Ø 21 cm · h 90 cm', price: 42, category: 'ornamentali', badge: 'Novità', featured: true, image: 'p-ficus.jpg',
    description: 'Foglie ampie a forma di lira e portamento scultoreo. Ama la luce e va tenuta lontana dalle correnti.' },
  { slug: 'lavanda', name: 'Lavanda', latin: 'Lavandula angustifolia', size: 'Vaso Ø 14 cm', price: 6.5, category: 'aromatiche', badge: 'Di stagione', featured: true, image: 'p-lavanda.jpg',
    description: 'Fioritura profumata e molto amata dalle api. Pieno sole e poca acqua.' },
  { slug: 'menta', name: 'Menta piperita', latin: 'Mentha × piperita', size: 'Vaso Ø 12 cm', price: 3.2, category: 'aromatiche', featured: true, image: 'p-menta.jpg',
    description: 'Aromatica vigorosa dal profumo intenso, ideale per infusi e dolci. Preferisce terreno fresco.' },
  { slug: 'bonsai', name: 'Bonsai di ginepro', latin: 'Juniperus chinensis', size: 'Vaso in ceramica', price: 45, category: 'ornamentali', badge: 'Pezzo unico', featured: true, image: 'p-bonsai.jpg',
    description: 'Esemplare formato a mano, fornito con vaso in ceramica. Adatto a esterni luminosi.' },
  { slug: 'arancio', name: 'Arancio Tarocco', latin: 'Citrus sinensis', size: 'Vaso Ø 24 cm · h 120 cm', price: 38, category: 'frutto', badge: 'Coltivato da noi', featured: true, image: 'p-arancio.jpg',
    description: 'Agrume dai frutti succosi e dalla polpa rossa. Coltivato in azienda, già in produzione.' },
  { slug: 'bosso', name: 'Bosso a sfera', latin: 'Buxus sempervirens', size: 'Vaso Ø 22 cm', price: 24, category: 'giardino', featured: true, image: 'p-bosso.jpg',
    description: 'Sempreverde compatto, potato a sfera. Perfetto per ingressi, terrazzi e bordure formali.' },
  { slug: 'basilico', name: 'Basilico genovese', latin: 'Ocimum basilicum', size: 'Vaso Ø 12 cm', price: 2.9, category: 'aromatiche', image: 'p-basilico.jpg',
    description: 'Il basilico classico per il pesto: foglie tenere e molto profumate. Da tenere al sole e al caldo.' },
  { slug: 'orchidea', name: 'Orchidea Phalaenopsis', latin: 'Phalaenopsis', size: 'Vaso Ø 12 cm', price: 16.9, category: 'ornamentali', image: 'p-orchidea.jpg',
    description: 'Fioritura lunga e raffinata. Luce abbondante senza sole diretto e annaffiature moderate.' },
]
