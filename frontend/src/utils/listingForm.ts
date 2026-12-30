import type { ListingFormValues, ManagedListing } from '../types/account'

export function emptyListingForm(
  skillId = '',
  location = '',
  pinCode = '',
  extras: Partial<ListingFormValues> = {},
): ListingFormValues {
  return {
    title: '',
    categoryId: skillId ? 'people-skills' : '',
    skillId,
    location,
    pinCode,
    serviceRadiusKm: '10',
    price: '',
    priceUnit: 'per visit',
    description: '',
    availability: '',
    status: 'active',
    listingPhotos: [],
    listingKind: 'service',
    vehicleId: '',
    equipmentId: '',
    equipmentTypeId: '',
    ...extras,
  }
}

export function listingToFormValues(listing: ManagedListing): ListingFormValues {
  return {
    title: listing.title,
    categoryId: listing.categoryId,
    skillId: listing.skillId,
    location: listing.location,
    pinCode: listing.pinCode,
    serviceRadiusKm: String(listing.serviceRadiusKm),
    price: listing.price,
    priceUnit: listing.priceUnit,
    description: listing.description,
    availability: listing.availability,
    status: listing.status,
    listingPhotos: listing.listingPhotos ?? [],
    listingKind: listing.listingKind ?? 'service',
    vehicleId: listing.vehicleId ?? '',
    equipmentId: listing.equipmentId ?? '',
    equipmentTypeId: listing.equipmentTypeId ?? '',
  }
}
