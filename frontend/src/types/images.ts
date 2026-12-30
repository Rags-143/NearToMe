export type ImageKind = 'profile' | 'listing' | 'vehicle' | 'licence' | 'equipment'

export interface StoredImage {
  id: string
  kind: ImageKind
  fileName: string
  mimeType: string
  sizeBytes: number
  previewUrl: string
  storageKey: string
}
