import { createContext } from 'react'
import type {
  AccountMode,
  ManagedListing,
  ProfileFormValues,
  RegisterFormValues,
  UserAccount,
} from '../types/account'
import type { EquipmentRecord } from '../types/equipment'
import type { Listing } from '../types/marketplace'
import type {
  DriverFormValues,
  ProviderServiceCapability,
  VehicleRecord,
} from '../types/transport'

export interface AuthContextValue {
  user: UserAccount | null
  mode: AccountMode | null
  managedListings: ManagedListing[]
  vehicles: VehicleRecord[]
  equipment: EquipmentRecord[]
  catalogueListings: Listing[]
  savedListingIds: string[]
  recentlyViewedIds: string[]
  login: (identifier: string) => UserAccount | null
  register: (values: RegisterFormValues) => UserAccount | string
  logout: () => void
  switchMode: () => AccountMode | null
  setMode: (mode: AccountMode) => boolean
  updateProfile: (values: ProfileFormValues) => void
  updateProviderSkills: (skillIds: string[]) => void
  updateProviderCapabilities: (
    capabilities: ProviderServiceCapability[],
  ) => void
  updateDriverProfile: (values: DriverFormValues) => void
  saveVehicle: (vehicle: VehicleRecord) => void
  setVehicleStatus: (
    vehicleId: string,
    status: VehicleRecord['status'],
  ) => void
  deleteVehicle: (vehicleId: string) => void
  saveEquipment: (equipment: EquipmentRecord) => void
  setEquipmentStatus: (
    equipmentId: string,
    status: EquipmentRecord['status'],
  ) => void
  deleteEquipment: (equipmentId: string) => void
  toggleSavedListing: (listingId: string) => void
  recordRecentlyViewed: (listingId: string) => void
  saveManagedListing: (listing: ManagedListing) => void
  setListingStatus: (listingId: string, status: ManagedListing['status']) => void
  deleteManagedListing: (listingId: string) => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)
