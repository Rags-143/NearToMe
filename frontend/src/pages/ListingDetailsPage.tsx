import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ProviderAvatar } from '../components/ProviderAvatar'
import { SampleBanner } from '../components/SampleBanner'
import { useAuth } from '../context/useAuth'
import { getCategoryById, getListingById } from '../utils/listings'
import { getSkillGroupBySkillId } from '../utils/skills'
import { getEquipmentTypeName } from '../utils/equipment'
import { getVehicleTypeName, listingKindLabel } from '../utils/transport'
import { publicAsset } from '../utils/publicAsset'
import { NotFoundPage } from './NotFoundPage'

export function ListingDetailsPage() {
  const { listingId = '' } = useParams()
  const { catalogueListings, recordRecentlyViewed } = useAuth()
  const listing = getListingById(listingId, catalogueListings)
  const viewedListingId = listing?.id

  useEffect(() => {
    if (viewedListingId) {
      recordRecentlyViewed(viewedListingId)
    }
  }, [recordRecentlyViewed, viewedListingId])

  if (!listing) {
    return <NotFoundPage />
  }

  const category = getCategoryById(listing.categoryId)
  const skillGroup = getSkillGroupBySkillId(listing.skillId)
  const whatsappUrl = `https://wa.me/91${listing.whatsapp}`
  const callUrl = `tel:+91${listing.phone}`
  const otherProviderListings = catalogueListings.filter(
    (item) =>
      item.providerId === listing.providerId && item.id !== listing.id,
  )

  return (
    <section className="section inner-page">
      <div className="container">
        <p className="breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/explore">Explore Services</Link>
          {category ? (
            <>
              <span>/</span>
              <Link to={`/categories/${category.id}`}>{category.name}</Link>
            </>
          ) : null}
          <span>/</span>
          <span>{listing.title}</span>
        </p>

        <SampleBanner />

        <article className="listing-details">
          <div className="listing-details__media">
            <img src={publicAsset(listing.imageSrc)} alt={listing.imageAlt} />
            {listing.listingPhotos.length > 1 ? (
              <div className="listing-gallery">
                {listing.listingPhotos.map((photo) => (
                  <img
                    key={photo.id}
                    src={publicAsset(photo.previewUrl)}
                    alt={listing.title}
                  />
                ))}
              </div>
            ) : null}
          </div>
          <div className="listing-details__content">
            <p className="section__eyebrow">Sample listing</p>
            <h1>{listing.title}</h1>
            <p className="listing-details__price">
              <strong>{listing.price}</strong>
              <span>{listing.priceUnit}</span>
            </p>
            <dl className="listing-details__meta">
              <div>
                <dt>Provider</dt>
                <dd className="listing-details__provider">
                  <ProviderAvatar
                    name={listing.providerName}
                    src={listing.providerPhotoSrc}
                    size="sm"
                  />
                  <span>{listing.providerName}</span>
                </dd>
              </div>
              {listing.listingKind !== 'service' ? (
                <div>
                  <dt>Offer type</dt>
                  <dd>{listingKindLabel(listing.listingKind)}</dd>
                </div>
              ) : null}
              {listing.listingKind === 'service' && listing.skillName && listing.categoryId === 'people-skills' ? (
                <div>
                  <dt>Skill category</dt>
                  <dd>
                    {listing.skillName}
                    {skillGroup ? ` · ${skillGroup.name}` : ''}
                  </dd>
                </div>
              ) : null}
              {listing.equipmentTypeId ? (
                <div>
                  <dt>Equipment subcategory</dt>
                  <dd>
                    {getEquipmentTypeName(listing.equipmentTypeId)}
                    {listing.equipmentName ? ` · ${listing.equipmentName}` : ''}
                  </dd>
                </div>
              ) : null}
              {listing.vehicleTypeId ? (
                <div>
                  <dt>Vehicle type</dt>
                  <dd>{getVehicleTypeName(listing.vehicleTypeId)}</dd>
                </div>
              ) : null}
              {listing.vehicleRegistration ? (
                <div>
                  <dt>Registration number</dt>
                  <dd>{listing.vehicleRegistration}</dd>
                </div>
              ) : null}
              {listing.licenceNumber ? (
                <div>
                  <dt>Driving licence</dt>
                  <dd>
                    {listing.licenceNumber}
                    {listing.licenceStatus ? ` · ${listing.licenceStatus}` : ''}
                    {listing.drivingExperienceYears
                      ? ` · ${listing.drivingExperienceYears} years`
                      : ''}
                  </dd>
                </div>
              ) : null}
              {listing.rentalConditions ? (
                <div>
                  <dt>Rental conditions</dt>
                  <dd>{listing.rentalConditions}</dd>
                </div>
              ) : null}
              <div>
                <dt>Service location</dt>
                <dd>
                  {listing.location} · {listing.pinCode}
                </dd>
              </div>
              <div>
                <dt>Service radius</dt>
                <dd>{listing.serviceRadiusKm} km</dd>
              </div>
              <div>
                <dt>Availability</dt>
                <dd>{listing.availability}</dd>
              </div>
              <div>
                <dt>Sample distance</dt>
                <dd>{listing.distanceKm.toFixed(1)} km</dd>
              </div>
            </dl>
            <div className="listing-details__copy">
              <h2>Description</h2>
              <p>{listing.description}</p>
            </div>
            <div className="listing-details__copy">
              <h2>Provider information</h2>
              <div className="listing-details__provider">
                <ProviderAvatar
                  name={listing.providerName}
                  src={listing.providerPhotoSrc}
                  size="md"
                />
                <p>{listing.providerName}</p>
              </div>
              <p>{listing.providerBio}</p>
              <p>Sample phone: +91 {listing.phone}</p>
              {otherProviderListings.length > 0 ? (
                <p>
                  This provider also offers:{' '}
                  {otherProviderListings.map((item, index) => (
                    <span key={item.id}>
                      {index > 0 ? ', ' : ''}
                      <Link to={`/listings/${item.id}`}>{item.title}</Link>
                    </span>
                  ))}
                </p>
              ) : null}
            </div>
            <div className="listing-details__actions">
              <a href={callUrl} className="btn btn--primary">
                Call Provider
              </a>
              <a
                href={whatsappUrl}
                className="btn btn--secondary"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
            </div>
            <p className="listing-details__note">
              Call and WhatsApp buttons use demonstration numbers and do not
              reach a real provider.
            </p>
          </div>
        </article>
      </div>
    </section>
  )
}
