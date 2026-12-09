import { Suspense, lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import PagePlaceholder from './components/PagePlaceholder'
import ProtectedRoute from './components/ProtectedRoute'
import AdminGate from './components/admin/AdminGate'
import AdminLayout from './components/admin/AdminLayout'

const HomePage = lazy(() => import('./pages/HomePage'))
const PropertiesPage = lazy(() => import('./pages/PropertiesPage'))
const PropertyDetailPage = lazy(() => import('./pages/PropertyDetailPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const OwnerLeadPage = lazy(() => import('./pages/OwnerLeadPage'))
const SavedItemsPage = lazy(() => import('./pages/SavedItemsPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

const LoginPage = lazy(() => import('./pages/admin/LoginPage'))
const AdminPropertiesPage = lazy(() => import('./pages/admin/AdminPropertiesPage'))
const AdminPropertyNewPage = lazy(() => import('./pages/admin/AdminPropertyNewPage'))
const AdminPropertyEditPage = lazy(() => import('./pages/admin/AdminPropertyEditPage'))
const AdminInquiriesPage = lazy(() => import('./pages/admin/AdminInquiriesPage'))

const publicFallback = (
  <PagePlaceholder
    eyebrow="Cargando"
    title="Preparando la vista"
    description="Un momento, por favor."
  />
)

const adminFallback = (
  <AdminGate
    title="Cargando panel"
    description="Preparando el espacio de administración…"
    busy
  />
)

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route
          index
          element={
            <Suspense fallback={publicFallback}>
              <HomePage />
            </Suspense>
          }
        />
        <Route
          path="propiedades"
          element={
            <Suspense fallback={publicFallback}>
              <PropertiesPage />
            </Suspense>
          }
        />
        <Route
          path="propiedades/:slug"
          element={
            <Suspense fallback={publicFallback}>
              <PropertyDetailPage />
            </Suspense>
          }
        />
        <Route
          path="contacto"
          element={
            <Suspense fallback={publicFallback}>
              <ContactPage />
            </Suspense>
          }
        />
        <Route
          path="propietarios"
          element={
            <Suspense fallback={publicFallback}>
              <OwnerLeadPage />
            </Suspense>
          }
        />
        <Route
          path="guardados"
          element={
            <Suspense fallback={publicFallback}>
              <SavedItemsPage />
            </Suspense>
          }
        />
        <Route
          path="*"
          element={
            <Suspense fallback={publicFallback}>
              <NotFoundPage />
            </Suspense>
          }
        />
      </Route>

      <Route
        path="admin/login"
        element={
          <Suspense fallback={adminFallback}>
            <LoginPage />
          </Suspense>
        }
      />

      <Route element={<ProtectedRoute />}>
        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/propiedades" replace />} />
          <Route
            path="propiedades"
            element={
              <Suspense fallback={adminFallback}>
                <AdminPropertiesPage />
              </Suspense>
            }
          />
          <Route
            path="propiedades/nueva"
            element={
              <Suspense fallback={adminFallback}>
                <AdminPropertyNewPage />
              </Suspense>
            }
          />
          <Route
            path="propiedades/:id/editar"
            element={
              <Suspense fallback={adminFallback}>
                <AdminPropertyEditPage />
              </Suspense>
            }
          />
          <Route
            path="consultas"
            element={
              <Suspense fallback={adminFallback}>
                <AdminInquiriesPage />
              </Suspense>
            }
          />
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
