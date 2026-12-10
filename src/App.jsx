import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './Component/Common/Navbar'
import Footer from './Component/Common/Footer'
import RouteEffects from './Component/Common/RouteEffects'
import HomePage from './Component/Pages/HomePage'
import Campaigns from './Component/Pages/Campaigns'
import About from './Component/Pages/About'
import Donor from './Component/Pages/Donor'
import Contact from './Component/Pages/Contact'
import Login from './Component/Pages/Login'
import NotFound from './Component/Pages/NotFound'
import Signup from './Component/Pages/Signup'

// ---------- Dashboard pages ----------
import DashboardLayout from './Component/Dashboard/DashboardLayout'
import Overview from './Component/Dashboard/Overview'
import Donations from './Component/Dashboard/Donations'
import Donors from './Component/Dashboard/Donors'
import Charities from './Component/Dashboard/Charities'
import ManageCampaigns from './Component/Dashboard/ManageCampaigns'
import Authority from './Component/Dashboard/Authority'
import Beneficiaries from './Component/Dashboard/Beneficiaries'
import Reports from './Component/Dashboard/Reports'
import Settings from './Component/Dashboard/Settings'

const SiteLayout = () => (
  <div className="flex min-h-screen flex-col">
    <Navbar />
    <main className="flex-1">
      <Outlet />
    </main>
    <Footer />
  </div>
)

const DonationRedirect = () => {
  const { search } = useLocation()
  return (
    <Navigate
      to={{ pathname: '/contact', search: search || '?topic=donation' }}
      replace
    />
  )
}

const App = () => (
  <>
    <RouteEffects />
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/campaigns" element={<Campaigns />} />
        <Route path="/about" element={<About />} />
        <Route path="/donor" element={<Donor />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/donate" element={<DonationRedirect />} />
        <Route path="/get-started" element={<Navigate to="/signup" replace />} />
      </Route>

      {/* ================= DASHBOARD ROUTES (Alag Layout) ================= */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<Overview />} />
        <Route path="donations" element={<Donations />} />
        <Route path="donors" element={<Donors />} />
        <Route path="charities" element={<Charities />} />
        <Route path="campaigns" element={<ManageCampaigns />} />
        <Route path="authority" element={<Authority />} />
        <Route path="beneficiaries" element={<Beneficiaries />} />
        <Route path="reports" element={<Reports />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  </>
)

export default App