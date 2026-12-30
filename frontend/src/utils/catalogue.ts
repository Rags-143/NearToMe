import { listings } from '../data/listings'
import type { ManagedListing, UserAccount } from '../types/account'
import type { Listing } from '../types/marketplace'
import type { EquipmentRecord } from '../types/equipment'
import type { VehicleRecord } from '../types/transport'
import {
  demoListingPhoto,
  profilePhotoSrc,
} from './images'
import { getEquipmentTypeName, imageForEquipmentType } from './equipment'
import { getSkillById, imageForSkill } from './skills'
import { getVehicleTypeName, imageForVehicleType } from './transport'

function priceAmountFrom(listing: ManagedListing): number {
  if (listing.priceUnit === 'negotiable') {
    return 0
  }
  const amount = Number(listing.price)
  return Number.isNaN(amount) ? 0 : amount
}

function displayPrice(listing: ManagedListing): string {
  if (listing.priceUnit === 'negotiable') {
    return 'Negotiable'
  }
  return listing.price.trim().startsWith('₹')
    ? listing.price.trim()
    : `₹${listing.price.trim()}`
}

export function managedListingToPublic(
  listing: ManagedListing,
  owner: UserAccount | undefined,
  vehicle: VehicleRecord | undefined,
  equipment?: EquipmentRecord,
): Listing {
  const skill = getSkillById(listing.skillId)
  const listingPhotos =
    listing.listingPhotos.length > 0
      ? listing.listingPhotos
      : vehicle?.photos.length
        ? vehicle.photos
        : equipment?.photos.length
          ? equipment.photos
          : [
              demoListingPhoto(
                listing.id,
                listing.imageSrc ||
                  (listing.skillId
                    ? imageForSkill(listing.skillId)
                    : listing.equipmentTypeId
                      ? imageForEquipmentType(listing.equipmentTypeId)
                      : imageForVehicleType(listing.vehicleTypeId)),
                listing.title,
              ),
            ]
  const imageSrc = listingPhotos[0]?.previewUrl || listing.imageSrc
  const providerName = owner?.fullName ?? 'Sample provider'
  const driverProfile = owner?.driverProfile
  const listingKind = listing.listingKind ?? 'service'
  const vehicleTypeId = listing.vehicleTypeId || vehicle?.vehicleTypeId || ''
  const vehicleTypeIds =
    listingKind === 'driver-only'
      ? (driverProfile?.vehicleTypeIds ?? [])
      : vehicleTypeId
        ? [vehicleTypeId]
        : []

  return {
    id: listing.id,
    title: listing.title,
    categoryId: listing.categoryId,
    skillId: listing.skillId,
    skillName:
      skill?.name ??
      (vehicleTypeId
        ? getVehicleTypeName(vehicleTypeId)
        : listing.equipmentTypeId
          ? getEquipmentTypeName(listing.equipmentTypeId)
          : ''),
    providerId: listing.ownerId,
    location: listing.location,
    pinCode: listing.pinCode,
    serviceRadiusKm: listing.serviceRadiusKm,
    price: displayPrice(listing),
    priceAmount: priceAmountFrom(listing),
    priceUnit: listing.priceUnit,
    providerName,
    providerBio: owner
      ? `${owner.fullName} offers services from ${owner.villageTown}, ${owner.district}.`
      : 'Sample provider listing created in this demonstration session.',
    providerPhotoSrc: profilePhotoSrc(owner?.profilePhoto, providerName),
    providerPhotoAlt: `${providerName} profile photo`,
    imageSrc,
    imageAlt: listing.title,
    listingPhotos,
    description: listing.description,
    availability: listing.availability,
    phone: owner?.mobile ?? '9000000000',
    whatsapp: owner?.mobile ?? '9000000000',
    distanceKm: 3.5,
    listingKind,
    vehicleId: listing.vehicleId,
    vehicleTypeId,
    vehicleTypeIds,
    vehicleRegistration: vehicle?.registrationNumber ?? '',
    equipmentId: listing.equipmentId ?? '',
    equipmentTypeId: listing.equipmentTypeId || equipment?.equipmentTypeId || '',
    equipmentName: equipment?.name ?? '',
    rentalConditions:
      vehicle?.rentalConditions || equipment?.rentalConditions || '',
    licenceNumber: driverProfile?.licenceNumber ?? '',
    licenceStatus: driverProfile?.licenceStatus ?? '',
    drivingExperienceYears: driverProfile?.experienceYears ?? 0,
  }
}

export function buildCatalogueListings(
  managedListings: ManagedListing[],
  users: UserAccount[],
  vehicles: VehicleRecord[] = [],
  equipmentItems: EquipmentRecord[] = [],
): Listing[] {
  const published = managedListings
    .filter((listing) => listing.status === 'active')
    .map((listing) =>
      managedListingToPublic(
        listing,
        users.find((user) => user.id === listing.ownerId),
        vehicles.find((vehicle) => vehicle.id === listing.vehicleId),
        equipmentItems.find((item) => item.id === listing.equipmentId),
      ),
    )

  const sampleById = new Map(listings.map((listing) => [listing.id, listing]))
  const sampleListings = listings.map((listing) => {
    const owner = users.find((user) => user.id === listing.providerId)
    const vehicle = vehicles.find((item) => item.id === listing.vehicleId)
    if (!owner?.profilePhoto && !vehicle) {
      return listing
    }
    return {
      ...listing,
      providerPhotoSrc: owner?.profilePhoto?.previewUrl ?? listing.providerPhotoSrc,
      providerPhotoAlt: owner
        ? `${owner.fullName} profile photo`
        : listing.providerPhotoAlt,
      vehicleRegistration:
        vehicle?.registrationNumber || listing.vehicleRegistration,
      rentalConditions: vehicle?.rentalConditions || listing.rentalConditions,
      imageSrc: vehicle?.photos[0]?.previewUrl || listing.imageSrc,
      listingPhotos: vehicle?.photos.length ? vehicle.photos : listing.listingPhotos,
    }
  })

  return [
    ...sampleListings,
    ...published.filter((listing) => !sampleById.has(listing.id)),
  ]
}
