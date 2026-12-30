import type { Listing } from '../types/marketplace'
import { ListingCard } from './ListingCard'

interface ListingResultsProps {
  listings: Listing[]
}

export function ListingResults({ listings }: ListingResultsProps) {
  if (listings.length === 0) {
    return (
      <p className="empty-state">
        No matching listings yet. Try another service name, location, or
        category.
      </p>
    )
  }

  return (
    <div className="listing-grid">
      {listings.map((listing) => (
        <ListingCard key={listing.id} listing={listing} />
      ))}
    </div>
  )
}
