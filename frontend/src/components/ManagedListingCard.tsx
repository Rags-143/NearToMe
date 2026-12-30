import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import type { ManagedListing } from '../types/account'
import { getEquipmentTypeName } from '../utils/equipment'
import { getSkillById } from '../utils/skills'
import { publicAsset } from '../utils/publicAsset'
import { getVehicleTypeName, listingKindLabel } from '../utils/transport'
import { ConfirmDialog } from './ConfirmDialog'

interface ManagedListingCardProps {
  listing: ManagedListing
}

export function ManagedListingCard({ listing }: ManagedListingCardProps) {
  const { setListingStatus, deleteManagedListing } = useAuth()
  const [confirmOpen, setConfirmOpen] = useState(false)
  const skillName = listing.skillId
    ? (getSkillById(listing.skillId)?.name ?? listing.skillId)
    : ''
  const vehicleName = listing.vehicleTypeId
    ? getVehicleTypeName(listing.vehicleTypeId)
    : ''
  const equipmentName = listing.equipmentTypeId
    ? getEquipmentTypeName(listing.equipmentTypeId)
    : ''

  return (
    <article className="managed-list__item">
      <img
        src={publicAsset(
          listing.listingPhotos?.[0]?.previewUrl || listing.imageSrc,
        )}
        alt=""
      />
      <div>
        <h3>{listing.title}</h3>
        <p>
          {listing.listingKind && listing.listingKind !== 'service'
            ? `${listingKindLabel(listing.listingKind)} · `
            : ''}
          {skillName ? `${skillName} · ` : ''}
          {vehicleName ? `${vehicleName} · ` : ''}
          {equipmentName ? `${equipmentName} · ` : ''}
          {listing.location} · {listing.pinCode}
        </p>
        <p>
          {listing.priceUnit === 'negotiable'
            ? 'Negotiable'
            : `₹${listing.price} ${listing.priceUnit}`}
        </p>
        <p>
          {listing.serviceRadiusKm} km radius · {listing.availability}
        </p>
        <p className="managed-list__status">{listing.status}</p>
      </div>
      <div className="managed-list__actions">
        <Link
          to={`/provider/listings/${listing.id}/edit`}
          className="btn btn--secondary"
        >
          Edit
        </Link>
        <button
          type="button"
          className="btn btn--secondary"
          onClick={() =>
            setListingStatus(
              listing.id,
              listing.status === 'active' ? 'inactive' : 'active',
            )
          }
        >
          {listing.status === 'active' ? 'Mark inactive' : 'Mark active'}
        </button>
        <button
          type="button"
          className="btn btn--danger"
          onClick={() => setConfirmOpen(true)}
        >
          Delete
        </button>
      </div>
      <ConfirmDialog
        open={confirmOpen}
        title="Delete this listing?"
        message={`"${listing.title}" will be removed from this provider account. This cannot be undone.`}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          deleteManagedListing(listing.id)
          setConfirmOpen(false)
        }}
      />
    </article>
  )
}
