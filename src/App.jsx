import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import AdminLayout from './components/admin/AdminLayout'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import PropertiesPage from './pages/PropertiesPage'
import PropertyDetailPage from './pages/PropertyDetailPage'
import AdminInquiriesPage from './pages/admin/AdminInquiriesPage'
import AdminPropertiesPage from './pages/admin/AdminPropertiesPage'
import AdminPropertyEditPage from './pages/admin/AdminPropertyEditPage'
import AdminPropertyNewPage from './pages/admin/AdminPropertyNewPage'
import LoginPage from './pages/admin/LoginPage'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="propiedades" element={<PropertiesPage />} />
        <Route path="propiedades/:slug" element={<PropertyDetailPage />} />
        <Route path="contacto" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      <Route path="admin/login" element={<LoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/propiedades" replace />} />
          <Route path="propiedades" element={<AdminPropertiesPage />} />
          <Route
            path="propiedades/nueva"
            element={<AdminPropertyNewPage />}
          />
          <Route
            path="propiedades/:id/editar"
            element={<AdminPropertyEditPage />}
          />
          <Route path="consultas" element={<AdminInquiriesPage />} />
          <Route
            path="*"
            element={<Navigate to="/admin/propiedades" replace />}
          />
        </Route>
      </Route>
    </Routes>
  )
}

export default App
