import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { AuthContext, type AuthContextValue } from './auth-context'
import {
  demoAccounts,
  demoManagedListings,
  demoRecentlyViewedIds,
  demoSavedListingIds,
} from '../data/accounts'
import { demoEquipment } from '../data/equipment'
import { demoVehicles } from '../data/transport'
import type {
  AccountMode,
  AuthSession,
  ManagedListing,
  ProfileFormValues,
  RegisterFormValues,
  UserAccount,
} from '../types/account'
import type { EquipmentRecord } from '../types/equipment'
import type { StoredImage } from '../types/images'
import type { DriverFormValues, VehicleRecord } from '../types/transport'
import { buildCatalogueListings } from '../utils/catalogue'
import {
  canUseMode,
  defaultModeForCapability,
} from '../utils/accountMode'
import {
  demoLicencePhoto,
  demoListingPhoto,
  demoProfilePhoto,
  isProviderAccount,
} from '../utils/images'
import { isSkillId } from '../utils/skills'
import {
  formToDriverProfile,
  hasDriverCapability,
  isDrivingSkill,
  uniqueProviderCapabilities,
  uniqueVehicleTypeIds,
} from '../utils/transport'

const USERS_KEY = 'neartome-demo-users'
const SESSION_KEY = 'neartome-demo-session'
const SAVED_KEY = 'neartome-demo-saved'
const RECENT_KEY = 'neartome-demo-recent'
const LISTINGS_KEY = 'neartome-demo-managed-listings'
const VEHICLES_KEY = 'neartome-demo-vehicles'
const EQUIPMENT_KEY = 'neartome-demo-equipment'

const retiredDemoUserIds = new Set([
  'user-driver',
  'user-vehicle-owner',
  'user-driver-owner',
])
const retiredDemoListingIds = new Set([
  'managed-kavita-driver',
  'managed-nitin-car',
  'managed-nitin-tempo',
  'managed-farhan-driver',
  'managed-farhan-car',
  'managed-farhan-car-driver',
])
const retiredDemoVehicleIds = new Set([
  'vehicle-nitin-car',
  'vehicle-nitin-tempo',
  'vehicle-farhan-car',
  'vehicle-farhan-tempo',
])

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = sessionStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function writeJson(key: string, value: unknown) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Large local previews can exceed session storage. Keep the in-memory copy.
  }
}

function createId(prefix: string): string {
  return `${prefix}-${Date.now()}`
}

function uniqueSkillIds(skillIds: string[] | undefined): string[] {
  return [...new Set((skillIds ?? []).filter((skillId) => isSkillId(skillId)))]
}

function assignProfilePhoto(
  userId: string,
  photo: StoredImage | null | undefined,
): StoredImage | null {
  if (!photo?.previewUrl) {
    return null
  }
  return {
    ...photo,
    kind: 'profile',
    storageKey: `profile-photos/${userId}`,
  }
}

function normalizeUser(user: UserAccount): UserAccount {
  const demo = demoAccounts.find((item) => item.id === user.id)
  const profilePhoto =
    user.profilePhoto?.previewUrl
      ? user.profilePhoto
      : (demo?.profilePhoto ??
        (isProviderAccount(user.capability)
          ? demoProfilePhoto(user.id, user.fullName)
          : null))
  const providerCapabilities = uniqueProviderCapabilities(
    user.providerCapabilities ?? demo?.providerCapabilities ?? [],
  )
  const skillIds = uniqueSkillIds(user.skillIds ?? demo?.skillIds ?? [])
  const offersDriving =
    hasDriverCapability(providerCapabilities) ||
    skillIds.some((skillId) => isDrivingSkill(skillId))
  const driverProfile = offersDriving
    ? (user.driverProfile ?? demo?.driverProfile ?? null)
    : user.driverProfile ?? null

  return {
    ...user,
    skillIds,
    profilePhoto,
    providerCapabilities: offersDriving
      ? uniqueProviderCapabilities([...providerCapabilities, 'driver'])
      : providerCapabilities,
    driverProfile: driverProfile
      ? {
          ...driverProfile,
          licencePhoto:
            driverProfile.licencePhoto?.previewUrl
              ? driverProfile.licencePhoto
              : (demo?.driverProfile?.licencePhoto ??
                demoLicencePhoto(user.id)),
          vehicleTypeIds: uniqueVehicleTypeIds(driverProfile.vehicleTypeIds),
        }
      : null,
  }
}

function normalizeManagedListing(listing: ManagedListing): ManagedListing {
  const demo = demoManagedListings.find((item) => item.id === listing.id)
  const imageSrc = listing.imageSrc || demo?.imageSrc || '/images/electrician.svg'
  const listingPhotos =
    listing.listingPhotos && listing.listingPhotos.length > 0
      ? listing.listingPhotos
      : (demo?.listingPhotos ?? [
          demoListingPhoto(listing.id, imageSrc, listing.title),
        ])

  return {
    ...listing,
    skillId: listing.skillId ?? demo?.skillId ?? '',
    serviceRadiusKm: listing.serviceRadiusKm ?? demo?.serviceRadiusKm ?? 10,
    availability:
      listing.availability ?? demo?.availability ?? 'Available this week',
    imageSrc: listingPhotos[0]?.previewUrl ?? imageSrc,
    listingPhotos,
    listingKind: listing.listingKind ?? demo?.listingKind ?? 'service',
    vehicleId: listing.vehicleId ?? demo?.vehicleId ?? '',
    vehicleTypeId: listing.vehicleTypeId ?? demo?.vehicleTypeId ?? '',
    equipmentId: listing.equipmentId || demo?.equipmentId || '',
    equipmentTypeId: listing.equipmentTypeId || demo?.equipmentTypeId || '',
  }
}

function normalizeVehicle(vehicle: VehicleRecord): VehicleRecord {
  const demo = demoVehicles.find((item) => item.id === vehicle.id)
  return {
    ...vehicle,
    photos:
      vehicle.photos && vehicle.photos.length > 0
        ? vehicle.photos
        : (demo?.photos ?? []),
    status: vehicle.status ?? demo?.status ?? 'active',
  }
}

function normalizeEquipment(equipment: EquipmentRecord): EquipmentRecord {
  const demo = demoEquipment.find((item) => item.id === equipment.id)
  return {
    ...equipment,
    photos:
      equipment.photos && equipment.photos.length > 0
        ? equipment.photos
        : (demo?.photos ?? []),
    status: equipment.status ?? demo?.status ?? 'active',
  }
}

function mergeById<T extends { id: string }>(stored: T[], demos: T[]): T[] {
  const missing = demos.filter(
    (demo) => !stored.some((item) => item.id === demo.id),
  )
  return [...stored, ...missing]
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<UserAccount[]>(() => {
    const stored = readJson<UserAccount[]>(USERS_KEY, [])
      .map(normalizeUser)
      .filter((user) => !retiredDemoUserIds.has(user.id))
    if (stored.length === 0) {
      return demoAccounts
    }
    return mergeById(stored, demoAccounts.map(normalizeUser))
  })
  const [session, setSession] = useState<AuthSession | null>(() => {
    const storedSession = readJson<AuthSession | null>(SESSION_KEY, null)
    if (storedSession && retiredDemoUserIds.has(storedSession.userId)) {
      return null
    }
    return storedSession
  })
  const [savedByUser, setSavedByUser] = useState<Record<string, string[]>>(() =>
    readJson(SAVED_KEY, demoSavedListingIds),
  )
  const [recentByUser, setRecentByUser] = useState<Record<string, string[]>>(
    () => readJson(RECENT_KEY, demoRecentlyViewedIds),
  )
  const [managedListings, setManagedListings] = useState<ManagedListing[]>(() => {
    const stored = readJson<ManagedListing[]>(LISTINGS_KEY, [])
      .map(normalizeManagedListing)
      .filter(
        (listing) =>
          !retiredDemoListingIds.has(listing.id) &&
          !retiredDemoUserIds.has(listing.ownerId),
      )
    if (stored.length === 0) {
      return demoManagedListings
    }
    return mergeById(stored, demoManagedListings.map(normalizeManagedListing))
  })
  const [vehicles, setVehicles] = useState<VehicleRecord[]>(() => {
    const stored = readJson<VehicleRecord[]>(VEHICLES_KEY, [])
      .map(normalizeVehicle)
      .filter(
        (vehicle) =>
          !retiredDemoVehicleIds.has(vehicle.id) &&
          !retiredDemoUserIds.has(vehicle.ownerId),
      )
    if (stored.length === 0) {
      return demoVehicles
    }
    return mergeById(stored, demoVehicles.map(normalizeVehicle))
  })
  const [equipment, setEquipment] = useState<EquipmentRecord[]>(() => {
    const stored = readJson<EquipmentRecord[]>(EQUIPMENT_KEY, []).map(
      normalizeEquipment,
    )
    if (stored.length === 0) {
      return demoEquipment
    }
    return mergeById(stored, demoEquipment.map(normalizeEquipment))
  })

  const user = users.find((item) => item.id === session?.userId) ?? null
  const mode = user && session ? session.mode : null

  useEffect(() => {
    writeJson(USERS_KEY, users)
    writeJson(SESSION_KEY, session)
    writeJson(LISTINGS_KEY, managedListings)
    writeJson(VEHICLES_KEY, vehicles)
  }, [managedListings, session, users, vehicles])
  const catalogueListings = useMemo(
    () => buildCatalogueListings(managedListings, users, vehicles, equipment),
    [equipment, managedListings, users, vehicles],
  )

  const value = useMemo<AuthContextValue>(() => {
    function persistUsers(nextUsers: UserAccount[]) {
      setUsers(nextUsers)
      writeJson(USERS_KEY, nextUsers)
    }

    function persistSession(nextSession: AuthSession | null) {
      setSession(nextSession)
      writeJson(SESSION_KEY, nextSession)
    }

    function persistVehicles(nextVehicles: VehicleRecord[]) {
      setVehicles(nextVehicles)
      writeJson(VEHICLES_KEY, nextVehicles)
    }

    function persistEquipment(nextEquipment: EquipmentRecord[]) {
      setEquipment(nextEquipment)
      writeJson(EQUIPMENT_KEY, nextEquipment)
    }

    function persistListings(nextListings: ManagedListing[]) {
      setManagedListings(nextListings)
      writeJson(LISTINGS_KEY, nextListings)
    }

    return {
      user,
      mode,
      managedListings: user
        ? managedListings.filter((listing) => listing.ownerId === user.id)
        : [],
      vehicles: user
        ? vehicles.filter((vehicle) => vehicle.ownerId === user.id)
        : [],
      equipment: user
        ? equipment.filter((item) => item.ownerId === user.id)
        : [],
      catalogueListings,
      savedListingIds: user ? (savedByUser[user.id] ?? []) : [],
      recentlyViewedIds: user ? (recentByUser[user.id] ?? []) : [],
      login: (identifier: string) => {
        const needle = identifier.trim().toLowerCase()
        const match = users.find(
          (item) =>
            item.mobile === identifier.trim() ||
            item.email.toLowerCase() === needle,
        )
        if (!match) {
          return null
        }
        persistSession({
          userId: match.id,
          mode: defaultModeForCapability(match.capability),
        })
        return match
      },
      register: (values: RegisterFormValues) => {
        const mobile = values.mobile.trim()
        const email = values.email.trim().toLowerCase()
        const duplicate = users.find(
          (item) =>
            item.mobile === mobile ||
            (email.length > 0 && item.email.toLowerCase() === email),
        )
        if (duplicate) {
          return 'An account with this mobile number or email already exists.'
        }
        const capability = values.capability === '' ? 'customer' : values.capability
        const userId = createId('user')
        const skillIds =
          capability === 'customer' ? [] : uniqueSkillIds(values.skillIds)
        const offersDriving =
          capability !== 'customer' &&
          (hasDriverCapability(values.providerCapabilities) ||
            skillIds.some((skillId) => isDrivingSkill(skillId)))
        const providerCapabilities =
          capability === 'customer'
            ? []
            : uniqueProviderCapabilities([
                ...values.providerCapabilities,
                ...(offersDriving ? (['driver'] as const) : []),
              ])
        const nextUser: UserAccount = {
          id: userId,
          fullName: values.fullName.trim(),
          mobile: values.mobile.trim(),
          email: values.email.trim(),
          villageTown: values.villageTown.trim(),
          district: values.district.trim(),
          state: values.state,
          pinCode: values.pinCode.trim(),
          capability,
          skillIds,
          profilePhoto: isProviderAccount(capability)
            ? assignProfilePhoto(userId, values.profilePhoto)
            : null,
          providerCapabilities,
          driverProfile: offersDriving
            ? formToDriverProfile(values.driverProfile)
            : null,
        }
        persistUsers([...users, nextUser])
        persistSession({
          userId: nextUser.id,
          mode: defaultModeForCapability(nextUser.capability),
        })
        return nextUser
      },
      logout: () => persistSession(null),
      switchMode: () => {
        if (!user || !session || user.capability !== 'both') {
          return mode
        }
        const nextMode: AccountMode =
          session.mode === 'customer' ? 'provider' : 'customer'
        persistSession({ userId: user.id, mode: nextMode })
        return nextMode
      },
      setMode: (nextMode: AccountMode) => {
        if (!user || !canUseMode(user.capability, nextMode)) {
          return false
        }
        persistSession({ userId: user.id, mode: nextMode })
        return true
      },
      updateProfile: (values: ProfileFormValues) => {
        if (!user) {
          return
        }
        persistUsers(
          users.map((item) =>
            item.id === user.id
              ? {
                  ...item,
                  fullName: values.fullName.trim(),
                  mobile: values.mobile.trim(),
                  email: values.email.trim(),
                  villageTown: values.villageTown.trim(),
                  district: values.district.trim(),
                  state: values.state,
                  pinCode: values.pinCode.trim(),
                  profilePhoto: isProviderAccount(item.capability)
                    ? assignProfilePhoto(item.id, values.profilePhoto)
                    : item.profilePhoto,
                  providerCapabilities: isProviderAccount(item.capability)
                    ? uniqueProviderCapabilities(values.providerCapabilities)
                    : [],
                  driverProfile: hasDriverCapability(values.providerCapabilities)
                    ? item.driverProfile
                    : null,
                }
              : item,
          ),
        )
      },
      updateProviderSkills: (skillIds: string[]) => {
        if (!user || user.capability === 'customer') {
          return
        }
        const nextSkillIds = uniqueSkillIds(skillIds)
        const offersDriving = nextSkillIds.some((skillId) =>
          isDrivingSkill(skillId),
        )
        persistUsers(
          users.map((item) =>
            item.id === user.id
              ? {
                  ...item,
                  skillIds: nextSkillIds,
                  providerCapabilities: offersDriving
                    ? uniqueProviderCapabilities([
                        ...item.providerCapabilities,
                        'driver',
                      ])
                    : item.providerCapabilities,
                }
              : item,
          ),
        )
      },
      updateProviderCapabilities: (capabilities) => {
        if (!user || user.capability === 'customer') {
          return
        }
        const providerCapabilities = uniqueProviderCapabilities(capabilities)
        persistUsers(
          users.map((item) =>
            item.id === user.id
              ? {
                  ...item,
                  providerCapabilities,
                  driverProfile: hasDriverCapability(providerCapabilities)
                    ? item.driverProfile
                    : null,
                }
              : item,
          ),
        )
      },
      updateDriverProfile: (values: DriverFormValues) => {
        if (!user || user.capability === 'customer') {
          return
        }
        persistUsers(
          users.map((item) =>
            item.id === user.id
              ? {
                  ...item,
                  providerCapabilities: uniqueProviderCapabilities([
                    ...item.providerCapabilities,
                    'driver',
                  ]),
                  driverProfile: formToDriverProfile(values),
                }
              : item,
          ),
        )
      },
      saveVehicle: (vehicle: VehicleRecord) => {
        if (user && user.capability !== 'customer') {
          persistUsers(
            users.map((item) =>
              item.id === user.id
                ? {
                    ...item,
                    providerCapabilities: uniqueProviderCapabilities([
                      ...item.providerCapabilities,
                      'vehicle-owner',
                    ]),
                  }
                : item,
            ),
          )
        }
        const exists = vehicles.some((item) => item.id === vehicle.id)
        persistVehicles(
          exists
            ? vehicles.map((item) => (item.id === vehicle.id ? vehicle : item))
            : [vehicle, ...vehicles],
        )
      },
      setVehicleStatus: (vehicleId, status) => {
        persistVehicles(
          vehicles.map((item) =>
            item.id === vehicleId ? { ...item, status } : item,
          ),
        )
      },
      deleteVehicle: (vehicleId) => {
        persistVehicles(vehicles.filter((item) => item.id !== vehicleId))
        persistListings(
          managedListings.filter((listing) => listing.vehicleId !== vehicleId),
        )
      },
      saveEquipment: (nextEquipment) => {
        const exists = equipment.some((item) => item.id === nextEquipment.id)
        persistEquipment(
          exists
            ? equipment.map((item) =>
                item.id === nextEquipment.id ? nextEquipment : item,
              )
            : [nextEquipment, ...equipment],
        )
      },
      setEquipmentStatus: (equipmentId, status) => {
        persistEquipment(
          equipment.map((item) =>
            item.id === equipmentId ? { ...item, status } : item,
          ),
        )
      },
      deleteEquipment: (equipmentId) => {
        persistEquipment(equipment.filter((item) => item.id !== equipmentId))
        persistListings(
          managedListings.filter((listing) => listing.equipmentId !== equipmentId),
        )
      },
      toggleSavedListing: (listingId: string) => {
        if (!user) {
          return
        }
        const current = savedByUser[user.id] ?? []
        const nextIds = current.includes(listingId)
          ? current.filter((id) => id !== listingId)
          : [...current, listingId]
        const next = { ...savedByUser, [user.id]: nextIds }
        setSavedByUser(next)
        writeJson(SAVED_KEY, next)
      },
      recordRecentlyViewed: (listingId: string) => {
        if (!user) {
          return
        }
        const current = recentByUser[user.id] ?? []
        if (current[0] === listingId) {
          return
        }
        const nextIds = [listingId, ...current.filter((id) => id !== listingId)].slice(
          0,
          6,
        )
        const next = { ...recentByUser, [user.id]: nextIds }
        setRecentByUser(next)
        writeJson(RECENT_KEY, next)
      },
      saveManagedListing: (listing: ManagedListing) => {
        const exists = managedListings.some((item) => item.id === listing.id)
        persistListings(
          exists
            ? managedListings.map((item) =>
                item.id === listing.id ? listing : item,
              )
            : [listing, ...managedListings],
        )
      },
      setListingStatus: (listingId, status) => {
        persistListings(
          managedListings.map((item) =>
            item.id === listingId ? { ...item, status } : item,
          ),
        )
      },
      deleteManagedListing: (listingId) => {
        persistListings(
          managedListings.filter((listing) => listing.id !== listingId),
        )
      },
    }
  }, [
    catalogueListings,
    equipment,
    managedListings,
    mode,
    recentByUser,
    savedByUser,
    session,
    user,
    users,
    vehicles,
  ])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
