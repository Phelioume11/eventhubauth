import './App.css'
import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppWrapper } from './modules/app/components/AppWrapper'
import { Layout } from './modules/app/components/Layout'
import { PrivateRoute } from './modules/app/components/PrivateRoute'
import { SessionLoader } from './modules/app/components/SessionLoader'
import { LoginPage } from './modules/auth/react/pages/LoginPage'
import { RegisterPage } from './modules/auth/react/pages/RegisterPage'

const EventsPage = lazy(() => import('./modules/events/react/pages/EventsPage'))
const CreateEventPage = lazy(() => import('./modules/events/react/pages/CreateEventPage'))
const ProfilePage = lazy(() =>
  import('./modules/profile/react/pages/ProfilePage').then((m) => ({ default: m.ProfilePage }))
)

function App() {

  return (
    <AppWrapper>
      <BrowserRouter>
        <SessionLoader>
          <Layout>
            <Suspense fallback={<p className="page-message">Chargement...</p>}>
              <Routes>
                <Route path="/" element={<Navigate to="/events" />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/events" element={<PrivateRoute><EventsPage /></PrivateRoute>} />
                <Route path="/events/new" element={<PrivateRoute><CreateEventPage /></PrivateRoute>} />
                <Route path="/profile" element={<PrivateRoute><ProfilePage /></PrivateRoute>} />
              </Routes>
            </Suspense>
          </Layout>
        </SessionLoader>
      </BrowserRouter>
    </AppWrapper>

  )
}

export default App
