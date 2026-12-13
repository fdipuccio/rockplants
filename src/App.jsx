import { Routes, Route, Navigate } from 'react-router-dom'
import Gallery from './pages/Gallery.jsx'
import NaturalHome from './mockups/natural/NaturalHome.jsx'
import MinimalHome from './mockups/minimal/MinimalHome.jsx'
import RusticHome from './mockups/rustic/RusticHome.jsx'
import BotanicalHome from './mockups/botanical/BotanicalHome.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Gallery />} />
      <Route path="/mockup-1" element={<NaturalHome />} />
      <Route path="/mockup-2" element={<MinimalHome />} />
      <Route path="/mockup-3" element={<RusticHome />} />
      <Route path="/mockup-4" element={<BotanicalHome />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
