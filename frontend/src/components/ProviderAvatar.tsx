import { profilePhotoSrc } from '../utils/images'
import { publicAsset } from '../utils/publicAsset'
import type { StoredImage } from '../types/images'

interface ProviderAvatarProps {
  name: string
  photo?: StoredImage | null
  src?: string
  size?: 'sm' | 'md' | 'lg'
}

export function ProviderAvatar({
  name,
  photo,
  src,
  size = 'md',
}: ProviderAvatarProps) {
  const imageSrc = src || profilePhotoSrc(photo, name)

  return (
    <img
      className={`provider-avatar provider-avatar--${size}`}
      src={publicAsset(imageSrc)}
      alt={`${name} profile photo`}
    />
  )
}
