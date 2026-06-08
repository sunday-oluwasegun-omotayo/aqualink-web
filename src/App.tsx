import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/auth/LoginPage'
import DashboardPage from './pages/dashboard/DashboardPage'
import FarmsPage from './pages/farms/FarmsPage'
import CooperativesPage from './pages/cooperatives/CooperativesPage'
import PricesPage from './pages/prices/PricesPage'
import Layout from './components/layout/Layout'

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem('aqualink_token')
  return token ? <>{children}</> : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
          <Route index element={<DashboardPage />} />
          <Route path="farms" element={<FarmsPage />} />
          <Route path="cooperatives" element={<CooperativesPage />} />
          <Route path="prices" element={<PricesPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}