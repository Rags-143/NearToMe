import { useState, type FormEvent } from 'react'
import { categories } from '../data/categories'
import { dashboardSkills, skills } from '../data/skills'
import { equipmentTypes } from '../types/equipment'
import type { EquipmentRecord } from '../types/equipment'
import type { ListingFormValues } from '../types/account'
import { listingPriceUnits } from '../types/skills'
import type {
  ListingKind,
  ProviderServiceCapability,
  VehicleRecord,
} from '../types/transport'
import { isEquipmentTypeId } from '../utils/equipment'
import { isCategoryId } from '../utils/listings'
import { isSkillId } from '../utils/skills'
import {
  canOfferDriverServices,
  getVehicleTypeName,
} from '../utils/transport'
import { validateListingForm } from '../utils/validation'
import { CategoryChoiceCards } from './CategoryChoiceCards'
import { FormField } from './FormField'
import { ImageUpload } from './ImageUpload'

interface ListingEditorFormProps {
  heading: string
  initialValues: ListingFormValues
  submitLabel: string
  availableSkillIds: string[]
  providerCapabilities?: ProviderServiceCapability[]
  vehicles?: VehicleRecord[]
  equipment?: EquipmentRecord[]
  driverLicenceReady?: boolean
  skillIds?: string[]
  onSubmit: (values: ListingFormValues) => void
}

const categoryChoices = categories.map((category) => ({
  id: category.id,
  name: category.name,
  iconSrc:
    category.id === 'people-skills'
      ? '/images/electrician.svg'
      : category.id === 'equipment-machinery'
        ? '/images/water-pump.svg'
        : '/images/car-rental.svg',
  description: category.description,
}))

export function ListingEditorForm({
  heading,
  initialValues,
  submitLabel,
  availableSkillIds,
  providerCapabilities = [],
  vehicles = [],
  equipment = [],
  driverLicenceReady = false,
  skillIds = [],
  onSubmit,
}: ListingEditorFormProps) {
  const canDrive = canOfferDriverServices(
    providerCapabilities,
    skillIds.length > 0 ? skillIds : availableSkillIds,
    driverLicenceReady
      ? { licenceNumber: 'ready', licencePhoto: { previewUrl: 'ready' } }
      : null,
  )
  const [values, setValues] = useState<ListingFormValues>(initialValues)
  const [errors, setErrors] = useState<Partial<Record<keyof ListingFormValues, string>>>(
    {},
  )
  const selectableSkills = [
    ...dashboardSkills,
    ...skills.filter(
      (skill) =>
        !dashboardSkills.some((item) => item.id === skill.id) &&
        (availableSkillIds.includes(skill.id) || skill.id === values.skillId),
    ),
  ]

  function updateField<K extends keyof ListingFormValues>(
    key: K,
    value: ListingFormValues[K],
  ) {
    setValues((current) => ({ ...current, [key]: value }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateListingForm(values)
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
        Each listing needs a title, description, category, subcategory, price,
        location, radius, availability, photos, and status. All listings belong
        to this same provider account.
      </p>
      <FormField id="listing-kind" label="Listing type" error={errors.listingKind}>
        <select
          id="listing-kind"
          value={values.listingKind}
          onChange={(event) => {
            const listingKind = event.target.value as ListingKind
            setValues((current) => ({
              ...current,
              listingKind,
              categoryId:
                listingKind === 'service'
                  ? current.categoryId
                  : listingKind === 'driver-only'
                    ? 'people-skills'
                    : 'vehicles-transportation',
              skillId:
                listingKind === 'driver-only'
                  ? 'driving'
                  : listingKind === 'service'
                    ? current.skillId
                    : '',
              vehicleId:
                listingKind === 'vehicle-only' ||
                listingKind === 'vehicle-with-driver'
                  ? current.vehicleId
                  : '',
              equipmentId: listingKind === 'service' ? current.equipmentId : '',
              equipmentTypeId:
                listingKind === 'service' ? current.equipmentTypeId : '',
            }))
          }}
        >
          <option value="service">Skill or equipment listing</option>
          <option value="driver-only">Driver service only</option>
          <option value="vehicle-only">Vehicle rental without driver</option>
          {canDrive ? (
            <option value="vehicle-with-driver">Vehicle rental with driver</option>
          ) : null}
        </select>
      </FormField>
      {values.listingKind === 'driver-only' && !canDrive ? (
        <p className="form-field__error" role="alert">
          Upload a driving licence on the Driver profile before publishing a
          driver-only listing.
        </p>
      ) : null}
      {(values.listingKind === 'vehicle-only' ||
        values.listingKind === 'vehicle-with-driver') ? (
        <FormField
          id="listing-vehicle"
          label="Vehicle"
          error={errors.vehicleId}
          hint={
            vehicles.length === 0
              ? 'Add a vehicle on My Vehicles before creating this listing.'
              : 'Choose one vehicle. The same vehicle can have a separate with-driver listing.'
          }
        >
          <select
            id="listing-vehicle"
            value={values.vehicleId}
            onChange={(event) => updateField('vehicleId', event.target.value)}
          >
            <option value="">Select vehicle</option>
            {vehicles.map((vehicle) => (
              <option key={vehicle.id} value={vehicle.id}>
                {getVehicleTypeName(vehicle.vehicleTypeId)} · {vehicle.registrationNumber}
              </option>
            ))}
          </select>
        </FormField>
      ) : null}
      <FormField id="listing-title" label="Title" error={errors.title}>
        <input
          id="listing-title"
          value={values.title}
          onChange={(event) => updateField('title', event.target.value)}
        />
      </FormField>
      {values.listingKind === 'service' ? (
        <>
          <CategoryChoiceCards
            legend="Category"
            hint="Choose the main category for this listing."
            items={categoryChoices}
            selectedIds={values.categoryId ? [values.categoryId] : []}
            error={errors.categoryId}
            onChange={(selectedIds) => {
              const value = selectedIds[0] ?? ''
              const categoryId = isCategoryId(value) ? value : ''
              setValues((current) => ({
                ...current,
                categoryId,
                skillId: categoryId === 'people-skills' ? current.skillId : '',
                equipmentTypeId:
                  categoryId === 'equipment-machinery'
                    ? current.equipmentTypeId
                    : '',
                equipmentId:
                  categoryId === 'equipment-machinery' ? current.equipmentId : '',
              }))
            }}
          />
          {values.categoryId === 'people-skills' ? (
            <CategoryChoiceCards
              legend="Skill subcategory"
              hint="Choose one skill for this listing. Add another listing for each extra skill."
              items={selectableSkills.map((skill) => ({
                id: skill.id,
                name: skill.name,
                iconSrc: skill.iconSrc,
              }))}
              selectedIds={values.skillId ? [values.skillId] : []}
              error={errors.skillId}
              onChange={(selectedIds) => {
                const value = selectedIds[0] ?? ''
                updateField('skillId', isSkillId(value) ? value : '')
              }}
            />
          ) : null}
          {values.categoryId === 'equipment-machinery' ? (
            <>
              <CategoryChoiceCards
                legend="Equipment subcategory"
                items={equipmentTypes}
                selectedIds={
                  values.equipmentTypeId ? [values.equipmentTypeId] : []
                }
                error={errors.equipmentTypeId}
                onChange={(selectedIds) => {
                  const value = selectedIds[0] ?? ''
                  updateField(
                    'equipmentTypeId',
                    isEquipmentTypeId(value) ? value : '',
                  )
                }}
              />
              <FormField
                id="listing-equipment"
                label="Equipment item"
                hint={
                  equipment.length === 0
                    ? 'You can list this equipment type now, or register a specific item on My Equipment first.'
                    : 'Optional. Link this listing to one registered equipment item.'
                }
              >
                <select
                  id="listing-equipment"
                  value={values.equipmentId}
                  onChange={(event) => {
                    const equipmentId = event.target.value
                    const selected = equipment.find((item) => item.id === equipmentId)
                    setValues((current) => ({
                      ...current,
                      equipmentId,
                      equipmentTypeId:
                        selected?.equipmentTypeId ?? current.equipmentTypeId,
                    }))
                  }}
                >
                  <option value="">No linked equipment item</option>
                  {equipment.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </FormField>
            </>
          ) : null}
        </>
      ) : null}
      <FormField id="listing-description" label="Description" error={errors.description}>
        <textarea
          id="listing-description"
          rows={4}
          value={values.description}
          onChange={(event) => updateField('description', event.target.value)}
        />
      </FormField>
      <FormField id="listing-price" label="Price" error={errors.price}>
        <input
          id="listing-price"
          value={values.price}
          onChange={(event) => updateField('price', event.target.value)}
        />
      </FormField>
      <FormField id="listing-unit" label="Pricing unit" error={errors.priceUnit}>
        <select
          id="listing-unit"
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
        id="listing-location"
        label="Location"
        error={errors.location}
      >
        <input
          id="listing-location"
          value={values.location}
          onChange={(event) => updateField('location', event.target.value)}
        />
      </FormField>
      <FormField id="listing-pin" label="PIN code" error={errors.pinCode}>
        <input
          id="listing-pin"
          value={values.pinCode}
          onChange={(event) => updateField('pinCode', event.target.value)}
        />
      </FormField>
      <FormField
        id="listing-radius"
        label="Service radius (km)"
        error={errors.serviceRadiusKm}
      >
        <input
          id="listing-radius"
          inputMode="decimal"
          value={values.serviceRadiusKm}
          onChange={(event) =>
            updateField('serviceRadiusKm', event.target.value)
          }
        />
      </FormField>
      <FormField
        id="listing-availability"
        label="Availability"
        error={errors.availability}
      >
        <input
          id="listing-availability"
          value={values.availability}
          placeholder="Available today, 9:00 AM – 7:00 PM"
          onChange={(event) => updateField('availability', event.target.value)}
        />
      </FormField>
      <ImageUpload
        label="Listing photos"
        kind="listing"
        ownerId="listing-draft"
        images={values.listingPhotos}
        multiple
        hint="Add one or more photos for this listing. JPG, JPEG, PNG, or WEBP. Maximum file size 5 MB each."
        onChange={(listingPhotos) => updateField('listingPhotos', listingPhotos)}
      />
      <FormField id="listing-status" label="Status">
        <select
          id="listing-status"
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
