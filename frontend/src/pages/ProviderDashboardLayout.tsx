import { DashboardLayout } from '../components/DashboardLayout'

export function ProviderDashboardLayout() {
  const providerLinks = [
    { to: '/provider', label: 'Dashboard', end: true },
    { to: '/provider/skills', label: 'My Skills' },
    { to: '/provider/vehicles', label: 'My Vehicles' },
    { to: '/provider/equipment', label: 'My Equipment' },
    { to: '/provider/driver', label: 'Driver Profile' },
    { to: '/provider/listings', label: 'My Listings', end: true },
    { to: '/provider/listings/active', label: 'Active Listings' },
    { to: '/provider/listings/inactive', label: 'Inactive Listings' },
    { to: '/provider/profile', label: 'Profile Management' },
  ]

  return <DashboardLayout title="Provider dashboard" links={providerLinks} />
}
