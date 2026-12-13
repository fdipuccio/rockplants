// Catalogo centralizzato delle immagini (file in /public/images).
// Crediti e licenze: vedi IMAGE_CREDITS.md nella root del progetto.
const img = (name) => `/images/${name}.jpg`

export const images = {
  heroShop: img('hero-shop'),
  aboutSeedlingTrays: img('about-seedling-trays'),
  aboutHandsPlant: img('about-hands-plant'),
}
