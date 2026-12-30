import { Link } from 'react-router-dom'
import { ListingResults } from '../components/ListingResults'
import { ProfileForm } from '../components/ProfileForm'
import { useAuth } from '../context/useAuth'
import type { Listing } from '../types/marketplace'

function listingsFromIds(ids: string[], source: Listing[]) {
  return ids
    .map((id) => source.find((listing) => listing.id === id))
    .filter((listing) => listing !== undefined)
}

export function CustomerHomePage() {
  const { user, savedListingIds, recentlyViewedIds } = useAuth()

  return (
    <div className="dashboard-panel">
      <h1>Welcome, {user?.fullName}</h1>
      <p>Search nearby services, review saved listings, and manage your profile.</p>
      <div className="dashboard-cards">
        <Link to="/explore" className="dashboard-card">
          <h2>Search Services</h2>
          <p>Open Explore Services to find people, equipment, and vehicles.</p>
        </Link>
        <Link to="/customer/saved" className="dashboard-card">
          <h2>Saved Listings</h2>
          <p>{`${savedListingIds.length} sample listing${savedListingIds.length === 1 ? '' : 's'} saved.`}</p>
        </Link>
        <Link to="/customer/recent" className="dashboard-card">
          <h2>Recently Viewed Listings</h2>
          <p>{`${recentlyViewedIds.length} sample listing${recentlyViewedIds.length === 1 ? '' : 's'} viewed.`}</p>
        </Link>
        <Link to="/customer/profile" className="dashboard-card">
          <h2>Profile Management</h2>
          <p>Update your demonstration account details.</p>
        </Link>
      </div>
    </div>
  )
}

export function CustomerSavedPage() {
  const { savedListingIds, catalogueListings } = useAuth()
  return (
    <div className="dashboard-panel">
      <h1>Saved Listings</h1>
      <ListingResults listings={listingsFromIds(savedListingIds, catalogueListings)} />
    </div>
  )
}

export function CustomerRecentPage() {
  const { recentlyViewedIds, catalogueListings } = useAuth()
  return (
    <div className="dashboard-panel">
      <h1>Recently Viewed Listings</h1>
      <ListingResults
        listings={listingsFromIds(recentlyViewedIds, catalogueListings)}
      />
    </div>
  )
}

export function CustomerProfilePage() {
  return (
    <div className="dashboard-panel">
      <ProfileForm />
    </div>
  )
}
