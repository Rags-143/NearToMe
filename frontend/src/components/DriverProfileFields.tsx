import { listingPriceUnits } from '../types/skills'
import { vehicleTypes } from '../types/transport'
import type { DriverFormValues, VehicleTypeId } from '../types/transport'
import { isVehicleTypeId } from '../utils/transport'
import { FormField } from './FormField'
import { ImageUpload } from './ImageUpload'

interface DriverProfileFieldsProps {
  values: DriverFormValues
  errors: Partial<Record<keyof DriverFormValues, string>>
  ownerId?: string
  onChange: (values: DriverFormValues) => void
}

export function DriverProfileFields({
  values,
  errors,
  ownerId = 'driver-profile',
  onChange,
}: DriverProfileFieldsProps) {
  function updateField<K extends keyof DriverFormValues>(
    key: K,
    value: DriverFormValues[K],
  ) {
    onChange({ ...values, [key]: value })
  }

  function toggleVehicleType(vehicleTypeId: VehicleTypeId) {
    const selected = values.vehicleTypeIds.includes(vehicleTypeId)
    updateField(
      'vehicleTypeIds',
      selected
        ? values.vehicleTypeIds.filter((item) => item !== vehicleTypeId)
        : [...values.vehicleTypeIds, vehicleTypeId],
    )
  }

  return (
    <fieldset className="capability-fieldset">
      <legend>Driver profile</legend>
      <p className="form-field__hint">
        Driver details stay separate from any vehicles this account may own.
      </p>
      <FormField
        id="licence-number"
        label="Driving licence number"
        error={errors.licenceNumber}
      >
        <input
          id="licence-number"
          value={values.licenceNumber}
          onChange={(event) => updateField('licenceNumber', event.target.value)}
        />
      </FormField>
      <ImageUpload
        label="Driving licence photo"
        kind="licence"
        ownerId={ownerId}
        images={values.licencePhoto ? [values.licencePhoto] : []}
        required
        error={errors.licencePhoto}
        hint="Driving skills need a licence photo. JPG, JPEG, PNG, or WEBP. Maximum file size 5 MB."
        onChange={(images) => updateField('licencePhoto', images[0] ?? null)}
      />
      <FormField
        id="licence-status"
        label="Licence verification status"
        error={errors.licenceStatus}
      >
        <select
          id="licence-status"
          value={values.licenceStatus}
          onChange={(event) =>
            updateField(
              'licenceStatus',
              event.target.value === 'verified' ||
                event.target.value === 'pending'
                ? event.target.value
                : 'unverified',
            )
          }
        >
          <option value="unverified">Unverified</option>
          <option value="pending">Pending</option>
          <option value="verified">Verified</option>
        </select>
      </FormField>
      <div className="vehicle-type-picker">
        <p className="form-field__label">Vehicle types you can drive</p>
        {vehicleTypes.map((vehicleType) => (
          <label key={vehicleType.id}>
            <input
              type="checkbox"
              checked={values.vehicleTypeIds.includes(vehicleType.id)}
              onChange={() => {
                if (isVehicleTypeId(vehicleType.id)) {
                  toggleVehicleType(vehicleType.id)
                }
              }}
            />
            {vehicleType.name}
          </label>
        ))}
        {errors.vehicleTypeIds ? (
          <span className="form-field__error" role="alert">
            {errors.vehicleTypeIds}
          </span>
        ) : null}
      </div>
      <FormField
        id="experience-years"
        label="Driving experience (years)"
        error={errors.experienceYears}
      >
        <input
          id="experience-years"
          inputMode="numeric"
          value={values.experienceYears}
          onChange={(event) => updateField('experienceYears', event.target.value)}
        />
      </FormField>
      <FormField
        id="preferred-locations"
        label="Preferred working locations"
        error={errors.preferredLocations}
        hint="Separate locations with commas."
      >
        <input
          id="preferred-locations"
          value={values.preferredLocations}
          onChange={(event) =>
            updateField('preferredLocations', event.target.value)
          }
        />
      </FormField>
      <FormField
        id="expected-charges"
        label="Expected charges"
        error={errors.expectedCharges}
      >
        <input
          id="expected-charges"
          value={values.expectedCharges}
          onChange={(event) => updateField('expectedCharges', event.target.value)}
        />
      </FormField>
      <FormField
        id="driver-price-unit"
        label="Charge unit"
        error={errors.priceUnit}
      >
        <select
          id="driver-price-unit"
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
        id="driver-availability"
        label="Driver availability"
        error={errors.availability}
      >
        <input
          id="driver-availability"
          value={values.availability}
          placeholder="Available today, 7:00 AM – 9:00 PM"
          onChange={(event) => updateField('availability', event.target.value)}
        />
      </FormField>
    </fieldset>
  )
}
