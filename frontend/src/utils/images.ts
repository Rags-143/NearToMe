import type { ImageKind, StoredImage } from '../types/images'

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024

export const ALLOWED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
] as const

export const ALLOWED_IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp'] as const

export const IMAGE_ACCEPT =
  'image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp'

const avatarColors = ['#0f766e', '#115e59', '#0e7490', '#1d4ed8', '#7c3aed', '#be185d']

function fileExtension(fileName: string): string {
  const index = fileName.lastIndexOf('.')
  return index >= 0 ? fileName.slice(index).toLowerCase() : ''
}

export function validateImageFile(file: File): string | undefined {
  const extension = fileExtension(file.name)
  const typeAllowed =
    ALLOWED_IMAGE_TYPES.includes(file.type as (typeof ALLOWED_IMAGE_TYPES)[number]) ||
    (file.type.length === 0 &&
      ALLOWED_IMAGE_EXTENSIONS.includes(
        extension as (typeof ALLOWED_IMAGE_EXTENSIONS)[number],
      ))
  const extensionAllowed = ALLOWED_IMAGE_EXTENSIONS.includes(
    extension as (typeof ALLOWED_IMAGE_EXTENSIONS)[number],
  )

  if (!typeAllowed || !extensionAllowed) {
    return 'Use a JPG, JPEG, PNG, or WEBP image.'
  }

  if (file.size > MAX_IMAGE_BYTES) {
    return 'Image must be 5 MB or smaller.'
  }

  if (file.size <= 0) {
    return 'The selected file is empty.'
  }

  return undefined
}

export function readImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result)
        return
      }
      reject(new Error('Unable to preview the selected image.'))
    }
    reader.onerror = () => {
      reject(new Error('Unable to preview the selected image.'))
    }
    reader.readAsDataURL(file)
  })
}

export function createStoredImage(
  file: File,
  previewUrl: string,
  kind: ImageKind,
  ownerId: string,
): StoredImage {
  const id = `${kind}-${Date.now()}-${Math.round(Math.random() * 1000)}`
  return {
    id,
    kind,
    fileName: file.name,
    mimeType: file.type || 'image/jpeg',
    sizeBytes: file.size,
    previewUrl,
    storageKey:
      kind === 'profile'
        ? `profile-photos/${ownerId}`
        : kind === 'licence'
          ? `licence-photos/${ownerId}`
          : kind === 'vehicle'
            ? `vehicle-photos/${ownerId}/${id}`
            : kind === 'equipment'
              ? `equipment-photos/${ownerId}/${id}`
              : `listing-photos/${ownerId}/${id}`,
  }
}

function initialsFromName(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter((part) => part.length > 0)
  if (parts.length === 0) {
    return 'P'
  }
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase()
  }
  return `${parts[0][0] ?? ''}${parts[1][0] ?? ''}`.toUpperCase()
}

function colorFromName(name: string): string {
  let hash = 0
  for (const char of name) {
    hash = (hash + char.charCodeAt(0)) % avatarColors.length
  }
  return avatarColors[hash] ?? avatarColors[0]
}

export function placeholderAvatar(name: string): string {
  const initials = initialsFromName(name)
  const background = colorFromName(name)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><rect width="160" height="160" rx="80" fill="${background}"/><text x="80" y="92" text-anchor="middle" font-family="Arial, sans-serif" font-size="52" font-weight="700" fill="#ffffff">${initials}</text></svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

export function demoProfilePhoto(ownerId: string, name: string): StoredImage {
  return {
    id: `profile-${ownerId}`,
    kind: 'profile',
    fileName: `${ownerId}.svg`,
    mimeType: 'image/svg+xml',
    sizeBytes: 0,
    previewUrl: placeholderAvatar(name),
    storageKey: `profile-photos/${ownerId}`,
  }
}

export function demoListingPhoto(
  listingId: string,
  previewUrl: string,
  title: string,
): StoredImage {
  return {
    id: `listing-${listingId}-photo-1`,
    kind: 'listing',
    fileName: title,
    mimeType: previewUrl.endsWith('.svg') ? 'image/svg+xml' : 'image/jpeg',
    sizeBytes: 0,
    previewUrl,
    storageKey: `listing-photos/${listingId}/1`,
  }
}

export function demoLicencePhoto(ownerId: string): StoredImage {
  return {
    id: `licence-${ownerId}`,
    kind: 'licence',
    fileName: 'driving-licence.svg',
    mimeType: 'image/svg+xml',
    sizeBytes: 0,
    previewUrl: '/images/driving-licence.svg',
    storageKey: `licence-photos/${ownerId}`,
  }
}

export function demoVehiclePhoto(
  vehicleId: string,
  previewUrl: string,
  title: string,
): StoredImage {
  return {
    id: `vehicle-${vehicleId}-photo-1`,
    kind: 'vehicle',
    fileName: title,
    mimeType: previewUrl.endsWith('.svg') ? 'image/svg+xml' : 'image/jpeg',
    sizeBytes: 0,
    previewUrl,
    storageKey: `vehicle-photos/${vehicleId}/1`,
  }
}

export function demoEquipmentPhoto(
  equipmentId: string,
  previewUrl: string,
  title: string,
): StoredImage {
  return {
    id: `equipment-${equipmentId}-photo-1`,
    kind: 'equipment',
    fileName: title,
    mimeType: previewUrl.endsWith('.svg') ? 'image/svg+xml' : 'image/jpeg',
    sizeBytes: 0,
    previewUrl,
    storageKey: `equipment-photos/${equipmentId}/1`,
  }
}

export function profilePhotoSrc(
  photo: StoredImage | null | undefined,
  name: string,
): string {
  return photo?.previewUrl || placeholderAvatar(name)
}

export function isProviderAccount(
  capability: string | undefined,
): boolean {
  return capability === 'provider' || capability === 'both'
}
