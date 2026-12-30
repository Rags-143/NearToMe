import { DashboardLayout } from '../components/DashboardLayout'

const customerLinks = [
  { to: '/customer', label: 'Dashboard', end: true },
  { to: '/explore', label: 'Search Services' },
  { to: '/customer/saved', label: 'Saved Listings' },
  { to: '/customer/recent', label: 'Recently Viewed Listings' },
  { to: '/customer/profile', label: 'Profile Management' },
]

export function CustomerDashboardLayout() {
  return <DashboardLayout title="Customer dashboard" links={customerLinks} />
}
