import type { Listing } from '../types/marketplace'
import { ListingCard } from './ListingCard'

interface ListingGridProps {
  listings: Listing[]
  heading: string
  description: string
}

export function ListingGrid({
  listings,
  heading,
  description,
}: ListingGridProps) {
  return (
    <section className="section section--muted" id="listings" aria-labelledby="listings-heading">
      <div className="container">
        <div className="section__header">
          <p className="section__eyebrow">Nearby offers</p>
          <h2 id="listings-heading">{heading}</h2>
          <p>{description}</p>
        </div>

        {listings.length === 0 ? (
          <p className="empty-state">
            No matching listings yet. Try another service name or location.
          </p>
        ) : (
          <div className="listing-grid">
            {listings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
