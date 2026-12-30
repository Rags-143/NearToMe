import { vehicleTypes } from '../types/transport'
import type {
  DriverFormValues,
  DriverProfile,
  ListingKind,
  OfferTypeFilter,
  ProviderServiceCapability,
  VehicleFormValues,
  VehicleRecord,
  VehicleTypeId,
} from '../types/transport'

export function isProviderServiceCapability(
  value: string,
): value is ProviderServiceCapability {
  return value === 'driver' || value === 'vehicle-owner'
}

export function isVehicleTypeId(value: string): value is VehicleTypeId {
  return vehicleTypes.some((item) => item.id === value)
}

export function isListingKind(value: string): value is ListingKind {
  return (
    value === 'service' ||
    value === 'driver-only' ||
    value === 'vehicle-only' ||
    value === 'vehicle-with-driver'
  )
}

export function isOfferTypeFilter(value: string): value is OfferTypeFilter {
  return (
    value === 'all' ||
    value === 'driver-only' ||
    value === 'vehicle-only' ||
    value === 'vehicle-with-driver'
  )
}

export function getVehicleTypeName(vehicleTypeId: string): string {
  return vehicleTypes.find((item) => item.id === vehicleTypeId)?.name ?? vehicleTypeId
}

export function hasDriverCapability(
  capabilities: ProviderServiceCapability[] | undefined,
): boolean {
  return (capabilities ?? []).includes('driver')
}

export function hasVehicleOwnerCapability(
  capabilities: ProviderServiceCapability[] | undefined,
): boolean {
  return (capabilities ?? []).includes('vehicle-owner')
}

export function uniqueVehicleTypeIds(
  vehicleTypeIds: string[] | undefined,
): VehicleTypeId[] {
  return [...new Set((vehicleTypeIds ?? []).filter(isVehicleTypeId))]
}

export function uniqueProviderCapabilities(
  capabilities: string[] | undefined,
): ProviderServiceCapability[] {
  return [...new Set((capabilities ?? []).filter(isProviderServiceCapability))]
}

export function emptyDriverForm(): DriverFormValues {
  return {
    licenceNumber: '',
    licenceStatus: 'unverified',
    licencePhoto: null,
    vehicleTypeIds: [],
    experienceYears: '',
    preferredLocations: '',
    expectedCharges: '',
    priceUnit: 'per day',
    availability: '',
  }
}

export function driverProfileToForm(
  profile: DriverProfile | null | undefined,
): DriverFormValues {
  if (!profile) {
    return emptyDriverForm()
  }
  return {
    licenceNumber: profile.licenceNumber,
    licenceStatus: profile.licenceStatus,
    licencePhoto: profile.licencePhoto ?? null,
    vehicleTypeIds: profile.vehicleTypeIds,
    experienceYears: String(profile.experienceYears),
    preferredLocations: profile.preferredLocations.join(', '),
    expectedCharges: profile.expectedCharges,
    priceUnit: profile.priceUnit,
    availability: profile.availability,
  }
}

export function formToDriverProfile(values: DriverFormValues): DriverProfile {
  return {
    licenceNumber: values.licenceNumber.trim().toUpperCase(),
    licenceStatus: values.licenceStatus === '' ? 'unverified' : values.licenceStatus,
    licencePhoto: values.licencePhoto,
    vehicleTypeIds: uniqueVehicleTypeIds(values.vehicleTypeIds),
    experienceYears: Number(values.experienceYears),
    preferredLocations: values.preferredLocations
      .split(',')
      .map((item) => item.trim())
      .filter((item) => item.length > 0),
    expectedCharges: values.expectedCharges.trim(),
    priceUnit: values.priceUnit,
    availability: values.availability.trim(),
  }
}

export function emptyVehicleForm(
  location = '',
  pinCode = '',
): VehicleFormValues {
  return {
    vehicleTypeId: '',
    registrationNumber: '',
    photos: [],
    location,
    pinCode,
    availability: '',
    rentalPrice: '',
    priceUnit: 'per day',
    rentalConditions: '',
    status: 'active',
  }
}

export function vehicleToFormValues(vehicle: VehicleRecord): VehicleFormValues {
  return {
    vehicleTypeId: vehicle.vehicleTypeId,
    registrationNumber: vehicle.registrationNumber,
    photos: vehicle.photos,
    location: vehicle.location,
    pinCode: vehicle.pinCode,
    availability: vehicle.availability,
    rentalPrice: vehicle.rentalPrice,
    priceUnit: vehicle.priceUnit,
    rentalConditions: vehicle.rentalConditions,
    status: vehicle.status,
  }
}

export function listingKindLabel(kind: ListingKind | undefined): string {
  if (kind === 'driver-only') {
    return 'Only Driver'
  }
  if (kind === 'vehicle-only') {
    return 'Only Vehicle'
  }
  if (kind === 'vehicle-with-driver') {
    return 'Vehicle with Driver'
  }
  return 'Service'
}

export function imageForVehicleType(vehicleTypeId: string): string {
  const match = vehicleTypes.find((item) => item.id === vehicleTypeId)
  if (match) {
    return match.iconSrc
  }
  if (vehicleTypeId === 'tractor' || vehicleTypeId === 'tractor-trailer') {
    return '/images/tractor.svg'
  }
  if (vehicleTypeId === 'jcb') {
    return '/images/jcb.svg'
  }
  if (vehicleTypeId === 'goods-vehicle' || vehicleTypeId === 'truck') {
    return '/images/goods-vehicle.svg'
  }
  if (vehicleTypeId === 'mini-truck' || vehicleTypeId === 'tempo') {
    return '/images/mini-truck.svg'
  }
  return '/images/car-rental.svg'
}

export function isDrivingSkill(skillId: string): boolean {
  return (
    skillId === 'driving' ||
    skillId === 'tractor-driving' ||
    skillId === 'jcb-operation'
  )
}

export function canOfferDriverServices(
  capabilities: ProviderServiceCapability[] | undefined,
  skillIds: string[] | undefined,
  driverProfile: { licenceNumber?: string; licencePhoto?: { previewUrl?: string } | null } | null | undefined,
): boolean {
  const hasLicence =
    Boolean(driverProfile?.licenceNumber) &&
    Boolean(driverProfile?.licencePhoto?.previewUrl)
  return (
    hasLicence &&
    (hasDriverCapability(capabilities) ||
      (skillIds ?? []).some((skillId) => isDrivingSkill(skillId)))
  )
}
