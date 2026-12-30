import type { ManagedListing } from '../types/account'

export type DashboardSectionId = 'skills' | 'vehicles' | 'equipment'

export function listingDashboardSection(
  listing: ManagedListing,
): DashboardSectionId {
  if (
    listing.listingKind === 'vehicle-only' ||
    listing.listingKind === 'vehicle-with-driver' ||
    (listing.categoryId === 'vehicles-transportation' &&
      listing.listingKind !== 'driver-only')
  ) {
    return 'vehicles'
  }
  if (
    listing.categoryId === 'equipment-machinery' ||
    listing.equipmentTypeId.length > 0
  ) {
    return 'equipment'
  }
  return 'skills'
}

export function listingsForSection(
  listings: ManagedListing[],
  section: DashboardSectionId,
): ManagedListing[] {
  return listings.filter((listing) => listingDashboardSection(listing) === section)
}
