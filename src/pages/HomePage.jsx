import CatalogProvider from '../api/CatalogProvider.jsx'
import ThemeScope from '../theme/ThemeScope.jsx'
import { defaultTheme } from '../theme/index.js'
import CartProvider from '../cart/CartProvider.jsx'
import CartDrawer from '../components/cart/CartDrawer.jsx'
import Header from '../components/modern/Header.jsx'
import Hero from '../components/modern/Hero.jsx'
import About from '../components/modern/About.jsx'
// Sezione nascosta (il negozio vende soltanto, non coltiva): decommentare per ripristinarla.
// import Categories from '../components/modern/Categories.jsx'
import Catalog from '../components/modern/Catalog.jsx'
import HowToOrder from '../components/modern/HowToOrder.jsx'
import Footer from '../components/modern/Footer.jsx'

export default function HomePage() {
  return (
    <ThemeScope theme={defaultTheme}>
      <CatalogProvider>
       <CartProvider>
        <Header />
        <main>
          <Hero />
          <About />
          {/* <Categories /> */}
          <Catalog />
          <HowToOrder />
        </main>
        <Footer />
        <CartDrawer />
       </CartProvider>
      </CatalogProvider>
    </ThemeScope>
  )
}
