import { useId, useRef, useState } from 'react'
import type { ImageKind, StoredImage } from '../types/images'
import {
  IMAGE_ACCEPT,
  createStoredImage,
  readImageFile,
  validateImageFile,
} from '../utils/images'
import { publicAsset } from '../utils/publicAsset'

interface ImageUploadProps {
  label: string
  kind: ImageKind
  ownerId: string
  images: StoredImage[]
  onChange: (images: StoredImage[]) => void
  multiple?: boolean
  required?: boolean
  error?: string
  hint?: string
}

export function ImageUpload({
  label,
  kind,
  ownerId,
  images,
  onChange,
  multiple = false,
  required = false,
  error,
  hint,
}: ImageUploadProps) {
  const inputId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [localError, setLocalError] = useState('')
  const [busy, setBusy] = useState(false)
  const hasImage = images.length > 0
  const message = localError || error

  async function handleFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) {
      return
    }

    const files = multiple ? [...fileList] : [fileList[0]].filter(Boolean)
    setBusy(true)
    setLocalError('')

    try {
      const nextImages = multiple ? [...images] : []
      for (const file of files) {
        const invalid = validateImageFile(file)
        if (invalid) {
          setLocalError(invalid)
          continue
        }
        const previewUrl = await readImageFile(file)
        nextImages.push(createStoredImage(file, previewUrl, kind, ownerId))
      }

      if (nextImages.length === images.length && multiple) {
        return
      }
      if (!multiple && nextImages.length === 0) {
        return
      }

      onChange(multiple ? nextImages : nextImages.slice(-1))
    } catch {
      setLocalError('Unable to preview the selected image.')
    } finally {
      setBusy(false)
      if (inputRef.current) {
        inputRef.current.value = ''
      }
    }
  }

  function removeImage(imageId: string) {
    onChange(images.filter((image) => image.id !== imageId))
    setLocalError('')
  }

  return (
    <fieldset className="image-upload">
      <legend>
        {label}
        {required ? ' *' : ''}
      </legend>
      <p className="form-field__hint">
        {hint ?? 'JPG, JPEG, PNG, or WEBP. Maximum file size 5 MB.'}
      </p>
      <div className={`image-upload__previews${kind === 'profile' ? ' image-upload__previews--profile' : ''}`}>
        {images.map((image) => (
          <figure key={image.id} className="image-upload__preview">
            <img src={publicAsset(image.previewUrl)} alt={`${label} preview`} />
            <figcaption>{image.fileName}</figcaption>
            {multiple ? (
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => removeImage(image.id)}
              >
                Remove
              </button>
            ) : null}
          </figure>
        ))}
      </div>
      <label className="form-field" htmlFor={inputId}>
        <span className="form-field__label">
          {hasImage ? (multiple ? 'Add more photos' : 'Replace photo') : 'Choose photo'}
        </span>
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          accept={IMAGE_ACCEPT}
          multiple={multiple}
          disabled={busy}
          onChange={(event) => {
            void handleFiles(event.target.files)
          }}
        />
      </label>
      {busy ? <p className="form-field__hint">Preparing image preview…</p> : null}
      {message ? (
        <span className="form-field__error" role="alert">
          {message}
        </span>
      ) : null}
    </fieldset>
  )
}
