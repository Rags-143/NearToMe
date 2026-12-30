import { useState, type FormEvent } from 'react'
import {
  dashboardVehicleTypes,
  vehicleRentalPriceUnits,
  vehicleTypes,
} from '../types/transport'
import type { VehicleFormValues } from '../types/transport'
import { isVehicleTypeId } from '../utils/transport'
import { validateVehicleForm } from '../utils/validation'
import { CategoryChoiceCards } from './CategoryChoiceCards'
import { FormField } from './FormField'
import { ImageUpload } from './ImageUpload'

interface VehicleEditorFormProps {
  heading: string
  ownerId: string
  initialValues: VehicleFormValues
  submitLabel: string
  onSubmit: (values: VehicleFormValues) => void
}

export function VehicleEditorForm({
  heading,
  ownerId,
  initialValues,
  submitLabel,
  onSubmit,
}: VehicleEditorFormProps) {
  const [values, setValues] = useState<VehicleFormValues>(initialValues)
  const [errors, setErrors] = useState<
    Partial<Record<keyof VehicleFormValues, string>>
  >({})

  function updateField<K extends keyof VehicleFormValues>(
    key: K,
    value: VehicleFormValues[K],
  ) {
    setValues((current) => ({ ...current, [key]: value }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateVehicleForm(values)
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
        Vehicle records are stored separately from driver details. One owner can
        manage multiple vehicles, and each vehicle can be listed on its own.
      </p>
      <CategoryChoiceCards
        legend="Vehicle type"
        hint="Choose one vehicle subcategory."
        items={
          values.vehicleTypeId &&
          !dashboardVehicleTypes.some((item) => item.id === values.vehicleTypeId)
            ? vehicleTypes
            : dashboardVehicleTypes
        }
        selectedIds={values.vehicleTypeId ? [values.vehicleTypeId] : []}
        error={errors.vehicleTypeId}
        onChange={(selectedIds) => {
          const nextId = selectedIds[0] ?? ''
          updateField('vehicleTypeId', isVehicleTypeId(nextId) ? nextId : '')
        }}
      />
      <FormField
        id="vehicle-registration"
        label="Vehicle registration number"
        error={errors.registrationNumber}
      >
        <input
          id="vehicle-registration"
          value={values.registrationNumber}
          onChange={(event) =>
            updateField('registrationNumber', event.target.value)
          }
        />
      </FormField>
      <ImageUpload
        label="Vehicle photos"
        kind="vehicle"
        ownerId={ownerId}
        images={values.photos}
        multiple
        required
        error={errors.photos}
        hint="Upload vehicle photos only. These stay separate from the profile photo. JPG, JPEG, PNG, or WEBP. Maximum file size 5 MB each."
        onChange={(photos) => updateField('photos', photos)}
      />
      <FormField id="vehicle-location" label="Vehicle location" error={errors.location}>
        <input
          id="vehicle-location"
          value={values.location}
          onChange={(event) => updateField('location', event.target.value)}
        />
      </FormField>
      <FormField id="vehicle-pin" label="PIN code" error={errors.pinCode}>
        <input
          id="vehicle-pin"
          inputMode="numeric"
          value={values.pinCode}
          onChange={(event) => updateField('pinCode', event.target.value)}
        />
      </FormField>
      <FormField
        id="vehicle-availability"
        label="Vehicle availability"
        error={errors.availability}
      >
        <input
          id="vehicle-availability"
          value={values.availability}
          onChange={(event) => updateField('availability', event.target.value)}
        />
      </FormField>
      <FormField id="vehicle-price" label="Rental price" error={errors.rentalPrice}>
        <input
          id="vehicle-price"
          value={values.rentalPrice}
          onChange={(event) => updateField('rentalPrice', event.target.value)}
        />
      </FormField>
      <FormField id="vehicle-unit" label="Pricing unit" error={errors.priceUnit}>
        <select
          id="vehicle-unit"
          value={values.priceUnit}
          onChange={(event) => updateField('priceUnit', event.target.value)}
        >
          {vehicleRentalPriceUnits.map((unit) => (
            <option key={unit} value={unit}>
              {unit}
            </option>
          ))}
        </select>
      </FormField>
      <FormField
        id="vehicle-conditions"
        label="Rental conditions"
        error={errors.rentalConditions}
      >
        <textarea
          id="vehicle-conditions"
          rows={3}
          value={values.rentalConditions}
          onChange={(event) =>
            updateField('rentalConditions', event.target.value)
          }
        />
      </FormField>
      <FormField id="vehicle-status" label="Status">
        <select
          id="vehicle-status"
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
