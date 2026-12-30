import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/AppLayout'
import { ProtectedRoute } from './components/ProtectedRoute'
import { AuthProvider } from './context/AuthContext'
import { CategoryPage } from './pages/CategoryPage'
import { CustomerDashboardLayout } from './pages/CustomerDashboardLayout'
import {
  CustomerHomePage,
  CustomerProfilePage,
  CustomerRecentPage,
  CustomerSavedPage,
} from './pages/CustomerDashboardPages'
import { ExplorePage } from './pages/ExplorePage'
import { ForgotPasswordPage } from './pages/ForgotPasswordPage'
import { HomePage } from './pages/HomePage'
import { ListServicePage } from './pages/ListServicePage'
import { ListingDetailsPage } from './pages/ListingDetailsPage'
import { LoginPage } from './pages/LoginPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProviderDashboardLayout } from './pages/ProviderDashboardLayout'
import {
  ProviderActiveListingsPage,
  ProviderEditListingPage,
  ProviderHomePage,
  ProviderInactiveListingsPage,
  ProviderListingsPage,
  ProviderNewListingPage,
  ProviderProfilePage,
} from './pages/ProviderDashboardPages'
import {
  ProviderNewSkillsPage,
  ProviderSkillsPage,
} from './pages/ProviderSkillsPage'
import {
  ProviderEditEquipmentPage,
  ProviderEquipmentPage,
  ProviderNewEquipmentPage,
} from './pages/ProviderEquipmentPages'
import {
  ProviderDriverProfilePage,
  ProviderEditVehiclePage,
  ProviderNewVehiclePage,
  ProviderVehiclesPage,
} from './pages/ProviderTransportPages'
import { RegisterPage } from './pages/RegisterPage'

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
      <AuthProvider>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/categories/:categoryId" element={<CategoryPage />} />
            <Route path="/listings/:listingId" element={<ListingDetailsPage />} />
            <Route path="/list-service" element={<ListServicePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />

            <Route element={<ProtectedRoute requiredMode="customer" />}>
              <Route path="/customer" element={<CustomerDashboardLayout />}>
                <Route index element={<CustomerHomePage />} />
                <Route path="saved" element={<CustomerSavedPage />} />
                <Route path="recent" element={<CustomerRecentPage />} />
                <Route path="profile" element={<CustomerProfilePage />} />
              </Route>
            </Route>

            <Route element={<ProtectedRoute requiredMode="provider" />}>
              <Route path="/provider" element={<ProviderDashboardLayout />}>
                <Route index element={<ProviderHomePage />} />
                <Route path="skills" element={<ProviderSkillsPage />} />
                <Route path="skills/new" element={<ProviderNewSkillsPage />} />
                <Route path="driver" element={<ProviderDriverProfilePage />} />
                <Route path="vehicles" element={<ProviderVehiclesPage />} />
                <Route path="vehicles/new" element={<ProviderNewVehiclePage />} />
                <Route
                  path="vehicles/:vehicleId/edit"
                  element={<ProviderEditVehiclePage />}
                />
                <Route path="equipment" element={<ProviderEquipmentPage />} />
                <Route
                  path="equipment/new"
                  element={<ProviderNewEquipmentPage />}
                />
                <Route
                  path="equipment/:equipmentId/edit"
                  element={<ProviderEditEquipmentPage />}
                />
                <Route path="listings" element={<ProviderListingsPage />} />
                <Route path="listings/new" element={<ProviderNewListingPage />} />
                <Route
                  path="listings/active"
                  element={<ProviderActiveListingsPage />}
                />
                <Route
                  path="listings/inactive"
                  element={<ProviderInactiveListingsPage />}
                />
                <Route
                  path="listings/:listingId/edit"
                  element={<ProviderEditListingPage />}
                />
                <Route path="profile" element={<ProviderProfilePage />} />
              </Route>
            </Route>

            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
