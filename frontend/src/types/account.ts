import type { StoredImage } from './images'
import type {
  DriverFormValues,
  DriverProfile,
  ListingKind,
  ProviderServiceCapability,
} from './transport'

export type AccountCapability = 'customer' | 'provider' | 'both'

export type AccountMode = 'customer' | 'provider'

export type ListingStatus = 'active' | 'inactive'

export interface UserAccount {
  id: string
  fullName: string
  mobile: string
  email: string
  villageTown: string
  district: string
  state: string
  pinCode: string
  capability: AccountCapability
  skillIds: string[]
  profilePhoto: StoredImage | null
  providerCapabilities: ProviderServiceCapability[]
  driverProfile: DriverProfile | null
}

export interface AuthSession {
  userId: string
  mode: AccountMode
}

export interface RegisterFormValues {
  fullName: string
  mobile: string
  email: string
  password: string
  confirmPassword: string
  villageTown: string
  district: string
  state: string
  pinCode: string
  capability: AccountCapability | ''
  skillIds: string[]
  profilePhoto: StoredImage | null
  providerCapabilities: ProviderServiceCapability[]
  driverProfile: DriverFormValues
}

export interface LoginFormValues {
  identifier: string
  password: string
}

export interface ProfileFormValues {
  fullName: string
  mobile: string
  email: string
  villageTown: string
  district: string
  state: string
  pinCode: string
  profilePhoto: StoredImage | null
  providerCapabilities: ProviderServiceCapability[]
}

export interface ManagedListing {
  id: string
  ownerId: string
  title: string
  categoryId: 'people-skills' | 'equipment-machinery' | 'vehicles-transportation'
  skillId: string
  location: string
  pinCode: string
  serviceRadiusKm: number
  price: string
  priceUnit: string
  description: string
  availability: string
  status: ListingStatus
  imageSrc: string
  listingPhotos: StoredImage[]
  listingKind: ListingKind
  vehicleId: string
  vehicleTypeId: string
  equipmentId: string
  equipmentTypeId: string
}

export interface ListingFormValues {
  title: string
  categoryId: ManagedListing['categoryId'] | ''
  skillId: string
  location: string
  pinCode: string
  serviceRadiusKm: string
  price: string
  priceUnit: string
  description: string
  availability: string
  status: ListingStatus
  listingPhotos: StoredImage[]
  listingKind: ListingKind
  vehicleId: string
  equipmentId: string
  equipmentTypeId: string
}

export type FieldErrors<T extends string> = Partial<Record<T, string>>
