// Categorie DIMOSTRATIVE (solo per il database locale di sviluppo).
// image_url punta a file statici del sito; variety_count è il numero "varietà" mostrato in vetrina
// (modificabile dal titolare; se nullo il sito mostra il numero di prodotti online).
export const categories = [
  { slug: 'ornamentali', name: 'Piante ornamentali', shortName: 'Ornamentali', description: 'Verde da interno e da terrazzo, scelto pianta per pianta.', varietyCount: 86, imageUrl: '/images/cat-ornamentali.jpg' },
  { slug: 'frutto', name: 'Alberi da frutto', shortName: 'Da frutto', description: 'Agrumi, olivi e antiche varietà della tradizione campana.', varietyCount: 42, imageUrl: '/images/cat-frutto.jpg' },
  { slug: 'aromatiche', name: 'Piante aromatiche', shortName: 'Aromatiche', description: 'Lavanda, salvia, basilico e rosmarino coltivati in pieno sole.', varietyCount: 38, imageUrl: '/images/cat-aromatiche.jpg' },
  { slug: 'giardino', name: 'Piante da giardino', shortName: 'Da giardino', description: 'Arbusti, siepi e fioriture per dare carattere agli spazi aperti.', varietyCount: 64, imageUrl: '/images/cat-giardino.jpg' },
]
