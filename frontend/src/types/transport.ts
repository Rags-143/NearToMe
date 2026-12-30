import type { StoredImage } from './images'


export type ProviderServiceCapability = 'driver' | 'vehicle-owner'

export type LicenceStatus = 'unverified' | 'pending' | 'verified'

export type ListingKind =
  | 'service'
  | 'driver-only'
  | 'vehicle-only'
  | 'vehicle-with-driver'

export type OfferTypeFilter = 'all' | Exclude<ListingKind, 'service'>

export type VehicleTypeId =
  | 'car'
  | 'auto'
  | 'two-wheeler'
  | 'goods-vehicle'
  | 'mini-truck'
  | 'tempo'
  | 'tractor'
  | 'jcb'
  | 'truck'
  | 'tractor-trailer'
  | 'other-vehicle'

export interface VehicleType {
  id: VehicleTypeId
  name: string
  iconSrc: string
}

export const vehicleTypes: VehicleType[] = [
  { id: 'tractor', name: 'Tractor', iconSrc: '/images/tractor.svg' },
  { id: 'car', name: 'Car', iconSrc: '/images/car-rental.svg' },
  { id: 'jcb', name: 'JCB', iconSrc: '/images/jcb.svg' },
  { id: 'truck', name: 'Truck', iconSrc: '/images/goods-vehicle.svg' },
  { id: 'mini-truck', name: 'Mini Truck', iconSrc: '/images/mini-truck.svg' },
  {
    id: 'tractor-trailer',
    name: 'Tractor Trailer',
    iconSrc: '/images/tractor.svg',
  },
  { id: 'other-vehicle', name: 'Other vehicles', iconSrc: '/images/car-rental.svg' },
  { id: 'auto', name: 'Auto rickshaw', iconSrc: '/images/car-rental.svg' },
  { id: 'two-wheeler', name: 'Two-wheeler', iconSrc: '/images/car-rental.svg' },
  { id: 'goods-vehicle', name: 'Goods vehicle', iconSrc: '/images/goods-vehicle.svg' },
  { id: 'tempo', name: 'Tempo', iconSrc: '/images/mini-truck.svg' },
]

export const dashboardVehicleTypes = vehicleTypes.filter((item) =>
  [
    'tractor',
    'car',
    'jcb',
    'truck',
    'mini-truck',
    'tractor-trailer',
    'other-vehicle',
  ].includes(item.id),
)

export const vehicleRentalPriceUnits = [
  'per hour',
  'per day',
  'per km',
  'per trip',
  'negotiable',
] as const

export type VehicleRentalPriceUnit = (typeof vehicleRentalPriceUnits)[number]

export interface DriverProfile {
  licenceNumber: string
  licenceStatus: LicenceStatus
  licencePhoto: StoredImage | null
  vehicleTypeIds: VehicleTypeId[]
  experienceYears: number
  preferredLocations: string[]
  expectedCharges: string
  priceUnit: string
  availability: string
}

export interface DriverFormValues {
  licenceNumber: string
  licenceStatus: LicenceStatus | ''
  licencePhoto: StoredImage | null
  vehicleTypeIds: VehicleTypeId[]
  experienceYears: string
  preferredLocations: string
  expectedCharges: string
  priceUnit: string
  availability: string
}

export interface VehicleRecord {
  id: string
  ownerId: string
  vehicleTypeId: VehicleTypeId
  registrationNumber: string
  photos: StoredImage[]
  location: string
  pinCode: string
  availability: string
  rentalPrice: string
  priceUnit: string
  rentalConditions: string
  status: 'active' | 'inactive'
}

export interface VehicleFormValues {
  vehicleTypeId: VehicleTypeId | ''
  registrationNumber: string
  photos: StoredImage[]
  location: string
  pinCode: string
  availability: string
  rentalPrice: string
  priceUnit: string
  rentalConditions: string
  status: 'active' | 'inactive'
}
