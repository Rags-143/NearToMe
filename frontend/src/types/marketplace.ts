import type { StoredImage } from './images'
import type { ListingKind, OfferTypeFilter } from './transport'

export type CategoryId =
  | 'people-skills'
  | 'equipment-machinery'
  | 'vehicles-transportation'

export type SortOption =
  | 'price-asc'
  | 'price-desc'
  | 'distance-asc'
  | 'distance-desc'

export interface Category {
  id: CategoryId
  name: string
  description: string
  listingCount: number
}

export interface Listing {
  id: string
  title: string
  categoryId: CategoryId
  skillId: string
  skillName: string
  providerId: string
  location: string
  pinCode: string
  serviceRadiusKm: number
  price: string
  priceAmount: number
  priceUnit: string
  providerName: string
  providerBio: string
  providerPhotoSrc: string
  providerPhotoAlt: string
  imageSrc: string
  imageAlt: string
  listingPhotos: StoredImage[]
  description: string
  availability: string
  phone: string
  whatsapp: string
  distanceKm: number
  listingKind: ListingKind
  vehicleId: string
  vehicleTypeId: string
  vehicleTypeIds: string[]
  vehicleRegistration: string
  equipmentId: string
  equipmentTypeId: string
  equipmentName: string
  rentalConditions: string
  licenceNumber: string
  licenceStatus: string
  drivingExperienceYears: number
}

export interface SearchValues {
  query: string
  location: string
}

export interface ListingFilters extends SearchValues {
  categoryId: CategoryId | 'all'
  skillId: string
  sort: SortOption
  offerType: OfferTypeFilter
  vehicleTypeId: string
  minPrice: string
  maxPrice: string
  availability: string
}
