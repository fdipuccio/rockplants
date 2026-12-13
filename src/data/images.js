// Catalogo centralizzato delle immagini (file in /public/images).
// Crediti e licenze: vedi IMAGE_CREDITS.md nella root del progetto.
const img = (name) => `/images/${name}.jpg`

export const images = {
  heroGarden: img('hero-garden'),
  heroShop: img('hero-shop'),
  heroGreenhouseDoor: img('hero-greenhouse-door'),
  heroJungle: img('hero-jungle'),
  aboutHandsSeedlings: img('about-hands-seedlings'),
  aboutSeedlingTrays: img('about-seedling-trays'),
  aboutFarmer: img('about-farmer'),
  aboutHandsPlant: img('about-hands-plant'),
  aboutNurseryHand: img('about-nursery-hand'),
  aboutRaisedBeds: img('about-raised-beds'),
  textureLeaves: img('texture-leaves'),
  catOrnamentali: img('cat-ornamentali'),
  catFrutto: img('cat-frutto'),
  catAromatiche: img('cat-aromatiche'),
  catGiardino: img('cat-giardino'),
  catGiardinoAllium: img('cat-giardino-allium'),
}

export const productImage = (id) => img(`p-${id}`)
