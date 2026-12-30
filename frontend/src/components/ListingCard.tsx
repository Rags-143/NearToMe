import { Link } from 'react-router-dom'
import type { Listing } from '../types/marketplace'
import { listingKindLabel } from '../utils/transport'
import { publicAsset } from '../utils/publicAsset'
import { ProviderAvatar } from './ProviderAvatar'

interface ListingCardProps {
  listing: Listing
}

export function ListingCard({ listing }: ListingCardProps) {
  return (
    <article className="listing-card">
      <div className="listing-card__media">
        <img src={publicAsset(listing.imageSrc)} alt={listing.imageAlt} />
        <span className="listing-card__badge">Sample</span>
      </div>
      <div className="listing-card__body">
        <h3>{listing.title}</h3>
        {listing.listingKind !== 'service' ? (
          <p className="listing-card__skill">{listingKindLabel(listing.listingKind)}</p>
        ) : listing.skillName ? (
          <p className="listing-card__skill">{listing.skillName}</p>
        ) : listing.equipmentName ? (
          <p className="listing-card__skill">{listing.equipmentName}</p>
        ) : null}
        <p className="listing-card__location">
          {listing.location} · {listing.pinCode}
        </p>
        <p className="listing-card__price">
          <strong>{listing.price}</strong>
          <span>{listing.priceUnit}</span>
        </p>
        <div className="listing-card__provider">
          <ProviderAvatar
            name={listing.providerName}
            src={listing.providerPhotoSrc}
            size="sm"
          />
          <p>{listing.providerName}</p>
        </div>
        <Link
          to={`/listings/${listing.id}`}
          className="btn btn--secondary listing-card__action"
        >
          View Details
        </Link>
      </div>
    </article>
  )
}
