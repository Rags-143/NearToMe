import type {
  AccountCapability,
  FieldErrors,
  ListingFormValues,
  LoginFormValues,
  ProfileFormValues,
  RegisterFormValues,
} from '../types/account'
import type { StoredImage } from '../types/images'
import type { EquipmentFormValues } from '../types/equipment'
import type { DriverFormValues, VehicleFormValues } from '../types/transport'
import { isEquipmentTypeId } from './equipment'
import { isProviderAccount } from './images'
import { isSkillId } from './skills'
import { hasDriverCapability, isDrivingSkill, isVehicleTypeId } from './transport'

const mobilePattern = /^[6-9]\d{9}$/
const pinPattern = /^\d{6}$/
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function isAccountCapability(value: string): value is AccountCapability {
  return value === 'customer' || value === 'provider' || value === 'both'
}

function required(value: string, label: string): string | undefined {
  if (value.trim().length === 0) {
    return `${label} is required.`
  }
  return undefined
}

export function validateMobile(value: string): string | undefined {
  const trimmed = value.trim()
  if (!trimmed) {
    return 'Mobile number is required.'
  }
  if (!mobilePattern.test(trimmed)) {
    return 'Enter a valid 10-digit Indian mobile number.'
  }
  return undefined
}

export function validateEmail(value: string, optional = true): string | undefined {
  const trimmed = value.trim()
  if (!trimmed) {
    return optional ? undefined : 'Email is required.'
  }
  if (!emailPattern.test(trimmed)) {
    return 'Enter a valid email address.'
  }
  return undefined
}

export function validatePassword(value: string): string | undefined {
  if (!value) {
    return 'Password is required.'
  }
  if (value.length < 8) {
    return 'Password must be at least 8 characters.'
  }
  return undefined
}

export function validatePinCode(value: string): string | undefined {
  if (!value.trim()) {
    return 'PIN code is required.'
  }
  if (!pinPattern.test(value.trim())) {
    return 'Enter a valid 6-digit PIN code.'
  }
  return undefined
}

export function validateRegisterForm(
  values: RegisterFormValues,
): FieldErrors<keyof RegisterFormValues> {
  const errors: FieldErrors<keyof RegisterFormValues> = {}

  errors.fullName = required(values.fullName, 'Full name')
  errors.mobile = validateMobile(values.mobile)
  errors.email = validateEmail(values.email, true)
  errors.password = validatePassword(values.password)
  errors.villageTown = required(values.villageTown, 'Village / Town')
  errors.district = required(values.district, 'District')
  errors.state = required(values.state, 'State')
  errors.pinCode = validatePinCode(values.pinCode)

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Confirm password is required.'
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match.'
  }

  if (!values.capability) {
    errors.capability = 'Select Customer, Provider, or Both.'
  }

  if (isProviderAccount(values.capability)) {
    errors.profilePhoto = validateProfilePhoto(values.profilePhoto)
    if (
      hasDriverCapability(values.providerCapabilities) ||
      values.skillIds.some((skillId) => isDrivingSkill(skillId))
    ) {
      const driverErrors = validateDriverForm(values.driverProfile)
      if (Object.keys(driverErrors).length > 0) {
        errors.driverProfile =
          'Upload a driving licence and complete the driver profile details.'
      }
    }
  }

  return compactErrors(errors)
}

function validateProfilePhoto(photo: StoredImage | null): string | undefined {
  if (!photo?.previewUrl) {
    return 'Upload a profile photo.'
  }
  return undefined
}

export function validateLoginForm(
  values: LoginFormValues,
): FieldErrors<keyof LoginFormValues> {
  const errors: FieldErrors<keyof LoginFormValues> = {}
  const identifier = values.identifier.trim()

  if (!identifier) {
    errors.identifier = 'Enter a mobile number or email.'
  } else if (identifier.includes('@')) {
    errors.identifier = validateEmail(identifier, false)
  } else {
    errors.identifier = validateMobile(identifier)
  }

  errors.password = validatePassword(values.password)
  return compactErrors(errors)
}

export function validateProfileForm(
  values: ProfileFormValues,
  requirePhoto = false,
): FieldErrors<keyof ProfileFormValues> {
  return compactErrors({
    fullName: required(values.fullName, 'Full name'),
    mobile: validateMobile(values.mobile),
    email: validateEmail(values.email, true),
    villageTown: required(values.villageTown, 'Village / Town'),
    district: required(values.district, 'District'),
    state: required(values.state, 'State'),
    pinCode: validatePinCode(values.pinCode),
    profilePhoto: requirePhoto
      ? validateProfilePhoto(values.profilePhoto)
      : undefined,
  })
}

export function validateListingForm(
  values: ListingFormValues,
): FieldErrors<keyof ListingFormValues> {
  const errors: FieldErrors<keyof ListingFormValues> = {
    title: required(values.title, 'Title'),
    location: required(values.location, 'Service location'),
    pinCode: validatePinCode(values.pinCode),
    priceUnit: required(values.priceUnit, 'Pricing unit'),
    description: required(values.description, 'Description'),
    availability: required(values.availability, 'Availability'),
  }

  if (values.listingKind === 'service' && !values.categoryId) {
    errors.categoryId = 'Select a category.'
  }

  if (values.listingKind === 'service' && values.categoryId === 'people-skills') {
    if (!values.skillId) {
      errors.skillId = 'Select a skill subcategory.'
    } else if (!isSkillId(values.skillId)) {
      errors.skillId = 'Select a skill from the master list.'
    }
  }

  if (
    values.listingKind === 'service' &&
    values.categoryId === 'equipment-machinery'
  ) {
    if (!values.equipmentTypeId || !isEquipmentTypeId(values.equipmentTypeId)) {
      errors.equipmentTypeId = 'Select an equipment subcategory.'
    }
  }

  if (
    (values.listingKind === 'vehicle-only' ||
      values.listingKind === 'vehicle-with-driver') &&
    !values.vehicleId
  ) {
    errors.vehicleId = 'Select a vehicle from this account.'
  }

  const radius = Number(values.serviceRadiusKm)
  if (!values.serviceRadiusKm.trim()) {
    errors.serviceRadiusKm = 'Service radius is required.'
  } else if (Number.isNaN(radius) || radius <= 0) {
    errors.serviceRadiusKm = 'Enter a service radius in kilometres.'
  }

  if (values.priceUnit !== 'negotiable') {
    errors.price = required(values.price, 'Price')
    if (values.price.trim() && Number.isNaN(Number(values.price))) {
      errors.price = 'Enter a numeric price.'
    }
  }

  return compactErrors(errors)
}

export function validateDriverForm(
  values: DriverFormValues,
): FieldErrors<keyof DriverFormValues> {
  const errors: FieldErrors<keyof DriverFormValues> = {
    licenceNumber: required(values.licenceNumber, 'Driving licence number'),
    experienceYears: required(values.experienceYears, 'Driving experience'),
    preferredLocations: required(
      values.preferredLocations,
      'Preferred working locations',
    ),
    expectedCharges: required(values.expectedCharges, 'Expected charges'),
    priceUnit: required(values.priceUnit, 'Pricing unit'),
    availability: required(values.availability, 'Availability'),
  }

  if (!values.licenceStatus) {
    errors.licenceStatus = 'Select a licence verification status.'
  }
  if (!values.licencePhoto?.previewUrl) {
    errors.licencePhoto = 'Upload a driving licence photo.'
  }
  if (values.vehicleTypeIds.length === 0) {
    errors.vehicleTypeIds = 'Select at least one vehicle type you can drive.'
  }
  const years = Number(values.experienceYears)
  if (values.experienceYears.trim() && (Number.isNaN(years) || years < 0)) {
    errors.experienceYears = 'Enter driving experience in years.'
  }
  if (
    values.priceUnit !== 'negotiable' &&
    values.expectedCharges.trim() &&
    Number.isNaN(Number(values.expectedCharges))
  ) {
    errors.expectedCharges = 'Enter numeric expected charges.'
  }

  return compactErrors(errors)
}

export function validateVehicleForm(
  values: VehicleFormValues,
): FieldErrors<keyof VehicleFormValues> {
  const errors: FieldErrors<keyof VehicleFormValues> = {
    registrationNumber: required(
      values.registrationNumber,
      'Vehicle registration number',
    ),
    location: required(values.location, 'Vehicle location'),
    pinCode: validatePinCode(values.pinCode),
    availability: required(values.availability, 'Vehicle availability'),
    priceUnit: required(values.priceUnit, 'Pricing unit'),
    rentalConditions: required(values.rentalConditions, 'Rental conditions'),
  }

  if (!values.vehicleTypeId || !isVehicleTypeId(values.vehicleTypeId)) {
    errors.vehicleTypeId = 'Select a vehicle type.'
  }
  if (values.photos.length === 0) {
    errors.photos = 'Upload at least one vehicle photo.'
  }
  if (values.priceUnit !== 'negotiable') {
    errors.rentalPrice = required(values.rentalPrice, 'Rental price')
    if (values.rentalPrice.trim() && Number.isNaN(Number(values.rentalPrice))) {
      errors.rentalPrice = 'Enter a numeric rental price.'
    }
  }

  return compactErrors(errors)
}

export function validateEquipmentForm(
  values: EquipmentFormValues,
): FieldErrors<keyof EquipmentFormValues> {
  const errors: FieldErrors<keyof EquipmentFormValues> = {
    name: required(values.name, 'Equipment name'),
    location: required(values.location, 'Equipment location'),
    pinCode: validatePinCode(values.pinCode),
    availability: required(values.availability, 'Equipment availability'),
    priceUnit: required(values.priceUnit, 'Pricing unit'),
    rentalConditions: required(values.rentalConditions, 'Rental conditions'),
  }

  if (!values.equipmentTypeId || !isEquipmentTypeId(values.equipmentTypeId)) {
    errors.equipmentTypeId = 'Select an equipment type.'
  }
  if (values.photos.length === 0) {
    errors.photos = 'Upload at least one equipment photo.'
  }
  if (values.priceUnit !== 'negotiable') {
    errors.rentalPrice = required(values.rentalPrice, 'Rental price')
    if (values.rentalPrice.trim() && Number.isNaN(Number(values.rentalPrice))) {
      errors.rentalPrice = 'Enter a numeric rental price.'
    }
  }

  return compactErrors(errors)
}

export function validateForgotPassword(identifier: string): string | undefined {
  const trimmed = identifier.trim()
  if (!trimmed) {
    return 'Enter a mobile number or email.'
  }
  if (trimmed.includes('@')) {
    return validateEmail(trimmed, false)
  }
  return validateMobile(trimmed)
}

function compactErrors<T extends string>(
  errors: FieldErrors<T>,
): FieldErrors<T> {
  const next: FieldErrors<T> = {}
  for (const [key, value] of Object.entries(errors) as Array<[T, string | undefined]>) {
    if (value) {
      next[key] = value
    }
  }
  return next
}
