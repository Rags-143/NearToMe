import { categories } from '../data/categories'
import { listings } from '../data/listings'
import type {
  Category,
  CategoryId,
  Listing,
  ListingFilters,
  SortOption,
} from '../types/marketplace'
import { getSkillById, skillSearchText } from './skills'

export function getCategoryById(categoryId: string): Category | undefined {
  return categories.find((category) => category.id === categoryId)
}

export function getListingById(
  listingId: string,
  source: Listing[] = listings,
): Listing | undefined {
  return source.find((listing) => listing.id === listingId)
}

export function getListingsByCategory(
  categoryId: CategoryId,
  source: Listing[] = listings,
): Listing[] {
  return source.filter((listing) => listing.categoryId === categoryId)
}

export function isCategoryId(value: string): value is CategoryId {
  return categories.some((category) => category.id === value)
}

export function isSortOption(value: string): value is SortOption {
  return (
    value === 'price-asc' ||
    value === 'price-desc' ||
    value === 'distance-asc' ||
    value === 'distance-desc'
  )
}

function listingSearchText(listing: Listing): string {
  const skill = getSkillById(listing.skillId)
  return [
    listing.title,
    listing.providerName,
    listing.skillName,
    listing.description,
    skill ? skillSearchText(skill) : '',
    listing.listingKind,
    listing.vehicleTypeId,
    listing.vehicleRegistration,
    listing.equipmentTypeId,
    listing.equipmentName,
    listing.licenceNumber,
  ]
    .join(' ')
    .toLowerCase()
}

function matchesQuery(listing: Listing, query: string): boolean {
  if (query.length === 0) {
    return true
  }

  return listingSearchText(listing).includes(query)
}

function matchesLocation(listing: Listing, location: string): boolean {
  if (location.length === 0) {
    return true
  }

  return (
    listing.location.toLowerCase().includes(location) ||
    listing.pinCode.includes(location)
  )
}

function matchesOfferType(listing: Listing, offerType: ListingFilters['offerType']): boolean {
  return offerType === 'all' || listing.listingKind === offerType
}

function matchesVehicleType(listing: Listing, vehicleTypeId: string): boolean {
  if (vehicleTypeId.length === 0) {
    return true
  }
  return (
    listing.vehicleTypeId === vehicleTypeId ||
    listing.vehicleTypeIds.includes(vehicleTypeId)
  )
}

function matchesPrice(listing: Listing, minPrice: string, maxPrice: string): boolean {
  const min = minPrice.trim() ? Number(minPrice) : Number.NaN
  const max = maxPrice.trim() ? Number(maxPrice) : Number.NaN
  if (!Number.isNaN(min) && listing.priceAmount < min) {
    return false
  }
  if (!Number.isNaN(max) && listing.priceUnit !== 'negotiable' && listing.priceAmount > max) {
    return false
  }
  return true
}

function matchesAvailability(listing: Listing, availability: string): boolean {
  if (availability.length === 0) {
    return true
  }
  return listing.availability.toLowerCase().includes(availability)
}

function sortListings(items: Listing[], sort: SortOption): Listing[] {
  const sorted = [...items]

  sorted.sort((left, right) => {
    if (sort === 'price-asc') {
      return left.priceAmount - right.priceAmount
    }
    if (sort === 'price-desc') {
      return right.priceAmount - left.priceAmount
    }
    if (sort === 'distance-asc') {
      return left.distanceKm - right.distanceKm
    }
    return right.distanceKm - left.distanceKm
  })

  return sorted
}

export function filterListings(
  filters: ListingFilters,
  source: Listing[] = listings,
): Listing[] {
  const query = filters.query.trim().toLowerCase()
  const location = filters.location.trim().toLowerCase()
  const availability = filters.availability.trim().toLowerCase()

  const matched = source.filter((listing) => {
    const matchesCategory =
      filters.categoryId === 'all' || listing.categoryId === filters.categoryId
    const matchesSkill =
      filters.skillId.length === 0 || listing.skillId === filters.skillId

    return (
      matchesCategory &&
      matchesSkill &&
      matchesQuery(listing, query) &&
      matchesLocation(listing, location) &&
      matchesOfferType(listing, filters.offerType) &&
      matchesVehicleType(listing, filters.vehicleTypeId) &&
      matchesPrice(listing, filters.minPrice, filters.maxPrice) &&
      matchesAvailability(listing, availability)
    )
  })

  return sortListings(matched, filters.sort)
}
