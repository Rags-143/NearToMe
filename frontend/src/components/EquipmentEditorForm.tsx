import { useState, type FormEvent } from 'react'
import { equipmentTypes } from '../types/equipment'
import type { EquipmentFormValues } from '../types/equipment'
import { listingPriceUnits } from '../types/skills'
import { isEquipmentTypeId } from '../utils/equipment'
import { validateEquipmentForm } from '../utils/validation'
import { CategoryChoiceCards } from './CategoryChoiceCards'
import { FormField } from './FormField'
import { ImageUpload } from './ImageUpload'

interface EquipmentEditorFormProps {
  heading: string
  ownerId: string
  initialValues: EquipmentFormValues
  submitLabel: string
  onSubmit: (values: EquipmentFormValues) => void
}

export function EquipmentEditorForm({
  heading,
  ownerId,
  initialValues,
  submitLabel,
  onSubmit,
}: EquipmentEditorFormProps) {
  const [values, setValues] = useState<EquipmentFormValues>(initialValues)
  const [errors, setErrors] = useState<
    Partial<Record<keyof EquipmentFormValues, string>>
  >({})

  function updateField<K extends keyof EquipmentFormValues>(
    key: K,
    value: EquipmentFormValues[K],
  ) {
    setValues((current) => ({ ...current, [key]: value }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateEquipmentForm(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      return
    }
    onSubmit(values)
  }

  return (
    <form className="stack-form" onSubmit={handleSubmit} noValidate>
      <h1>{heading}</h1>
      <p>
        Equipment records stay separate from skills and vehicles. One provider
        can register many equipment items and list each one later.
      </p>
      <CategoryChoiceCards
        legend="Equipment type"
        hint="Choose one equipment subcategory."
        items={equipmentTypes}
        selectedIds={values.equipmentTypeId ? [values.equipmentTypeId] : []}
        error={errors.equipmentTypeId}
        onChange={(selectedIds) => {
          const nextId = selectedIds[0] ?? ''
          updateField(
            'equipmentTypeId',
            isEquipmentTypeId(nextId) ? nextId : '',
          )
        }}
      />
      <FormField id="equipment-name" label="Equipment name" error={errors.name}>
        <input
          id="equipment-name"
          value={values.name}
          onChange={(event) => updateField('name', event.target.value)}
        />
      </FormField>
      <ImageUpload
        label="Equipment photos"
        kind="equipment"
        ownerId={ownerId}
        images={values.photos}
        multiple
        required
        error={errors.photos}
        hint="Upload equipment photos only. These stay separate from the profile photo. JPG, JPEG, PNG, or WEBP. Maximum file size 5 MB each."
        onChange={(photos) => updateField('photos', photos)}
      />
      <FormField
        id="equipment-location"
        label="Equipment location"
        error={errors.location}
      >
        <input
          id="equipment-location"
          value={values.location}
          onChange={(event) => updateField('location', event.target.value)}
        />
      </FormField>
      <FormField id="equipment-pin" label="PIN code" error={errors.pinCode}>
        <input
          id="equipment-pin"
          inputMode="numeric"
          value={values.pinCode}
          onChange={(event) => updateField('pinCode', event.target.value)}
        />
      </FormField>
      <FormField
        id="equipment-availability"
        label="Equipment availability"
        error={errors.availability}
      >
        <input
          id="equipment-availability"
          value={values.availability}
          onChange={(event) => updateField('availability', event.target.value)}
        />
      </FormField>
      <FormField
        id="equipment-price"
        label="Rental price"
        error={errors.rentalPrice}
      >
        <input
          id="equipment-price"
          value={values.rentalPrice}
          onChange={(event) => updateField('rentalPrice', event.target.value)}
        />
      </FormField>
      <FormField id="equipment-unit" label="Pricing unit" error={errors.priceUnit}>
        <select
          id="equipment-unit"
          value={values.priceUnit}
          onChange={(event) => updateField('priceUnit', event.target.value)}
        >
          {listingPriceUnits.map((unit) => (
            <option key={unit} value={unit}>
              {unit}
            </option>
          ))}
        </select>
      </FormField>
      <FormField
        id="equipment-conditions"
        label="Rental conditions"
        error={errors.rentalConditions}
      >
        <textarea
          id="equipment-conditions"
          rows={3}
          value={values.rentalConditions}
          onChange={(event) =>
            updateField('rentalConditions', event.target.value)
          }
        />
      </FormField>
      <FormField id="equipment-status" label="Status">
        <select
          id="equipment-status"
          value={values.status}
          onChange={(event) =>
            updateField(
              'status',
              event.target.value === 'inactive' ? 'inactive' : 'active',
            )
          }
        >
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </FormField>
      <button type="submit" className="btn btn--primary btn--large">
        {submitLabel}
      </button>
    </form>
  )
}
