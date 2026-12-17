import { Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import AdminLoginPage from './pages/AdminLoginPage.jsx'
import AdminPhotosPage from './pages/AdminPhotosPage.jsx'
import LegalPage from './pages/LegalPage.jsx'
import AdminOrdersPage from './pages/AdminOrdersPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/privacy" element={<LegalPage doc="privacy" />} />
      <Route path="/cookie" element={<LegalPage doc="cookie" />} />
      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route path="/admin" element={<AdminOrdersPage />} />
      <Route path="/admin/foto" element={<AdminPhotosPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
