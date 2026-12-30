import { useState, type FormEvent } from 'react'
import { indianStates } from '../data/states'
import { useAuth } from '../context/useAuth'
import type { ProfileFormValues } from '../types/account'
import type { ProviderServiceCapability } from '../types/transport'
import { isProviderAccount } from '../utils/images'
import { validateProfileForm } from '../utils/validation'
import { FormField } from './FormField'
import { ImageUpload } from './ImageUpload'
import { ProviderAvatar } from './ProviderAvatar'

export function ProfileForm() {
  const { user, updateProfile } = useAuth()
  const requirePhoto = isProviderAccount(user?.capability)
  const [values, setValues] = useState<ProfileFormValues>({
    fullName: user?.fullName ?? '',
    mobile: user?.mobile ?? '',
    email: user?.email ?? '',
    villageTown: user?.villageTown ?? '',
    district: user?.district ?? '',
    state: user?.state ?? '',
    pinCode: user?.pinCode ?? '',
    profilePhoto: user?.profilePhoto ?? null,
    providerCapabilities: user?.providerCapabilities ?? [],
  })
  const [errors, setErrors] = useState<Partial<Record<keyof ProfileFormValues, string>>>(
    {},
  )
  const [saved, setSaved] = useState(false)

  function updateField<K extends keyof ProfileFormValues>(
    key: K,
    value: ProfileFormValues[K],
  ) {
    setValues((current) => ({ ...current, [key]: value }))
    setSaved(false)
  }

  function toggleProviderCapability(capability: ProviderServiceCapability) {
    const selected = values.providerCapabilities.includes(capability)
    updateField(
      'providerCapabilities',
      selected
        ? values.providerCapabilities.filter((item) => item !== capability)
        : [...values.providerCapabilities, capability],
    )
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateProfileForm(values, requirePhoto)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      return
    }
    updateProfile(values)
    setSaved(true)
  }

  return (
    <form className="stack-form" onSubmit={handleSubmit} noValidate>
      <h1>Profile Management</h1>
      <p>
        Update the sample account details stored in this browser session.
        {requirePhoto
          ? ' Provider profile photos are stored separately from listing photos.'
          : ''}
      </p>
      {requirePhoto ? (
        <div className="profile-photo-summary">
          <ProviderAvatar
            name={values.fullName || user?.fullName || 'Provider'}
            photo={values.profilePhoto}
            size="lg"
          />
          <p>This photo appears on your dashboard, listing cards, and listing details.</p>
        </div>
      ) : null}
      {requirePhoto ? (
        <ImageUpload
          label="Profile photo"
          kind="profile"
          ownerId={user?.id ?? 'profile'}
          images={values.profilePhoto ? [values.profilePhoto] : []}
          required
          hint="Replace the current photo with a JPG, JPEG, PNG, or WEBP file up to 5 MB."
          error={errors.profilePhoto}
          onChange={(images) => updateField('profilePhoto', images[0] ?? null)}
        />
      ) : null}
      {requirePhoto ? (
        <fieldset className="capability-fieldset">
          <legend>Provider capabilities</legend>
          <p className="form-field__hint">
            Optional. This account can still add skills, vehicles, and
            equipment from the dashboard. Driver details stay separate from
            vehicle records. Driving skills require a licence upload.
          </p>
          <label>
            <input
              type="checkbox"
              checked={values.providerCapabilities.includes('driver')}
              onChange={() => toggleProviderCapability('driver')}
            />
            Driver
          </label>
          <label>
            <input
              type="checkbox"
              checked={values.providerCapabilities.includes('vehicle-owner')}
              onChange={() => toggleProviderCapability('vehicle-owner')}
            />
            Vehicle owner
          </label>
        </fieldset>
      ) : null}
      <FormField id="profile-name" label="Full name" error={errors.fullName}>
        <input
          id="profile-name"
          value={values.fullName}
          onChange={(event) => updateField('fullName', event.target.value)}
        />
      </FormField>
      <FormField id="profile-mobile" label="Mobile number" error={errors.mobile}>
        <input
          id="profile-mobile"
          value={values.mobile}
          onChange={(event) => updateField('mobile', event.target.value)}
        />
      </FormField>
      <FormField id="profile-email" label="Email (optional)" error={errors.email}>
        <input
          id="profile-email"
          type="email"
          value={values.email}
          onChange={(event) => updateField('email', event.target.value)}
        />
      </FormField>
      <FormField id="profile-village" label="Village / Town" error={errors.villageTown}>
        <input
          id="profile-village"
          value={values.villageTown}
          onChange={(event) => updateField('villageTown', event.target.value)}
        />
      </FormField>
      <FormField id="profile-district" label="District" error={errors.district}>
        <input
          id="profile-district"
          value={values.district}
          onChange={(event) => updateField('district', event.target.value)}
        />
      </FormField>
      <FormField id="profile-state" label="State" error={errors.state}>
        <select
          id="profile-state"
          value={values.state}
          onChange={(event) => updateField('state', event.target.value)}
        >
          <option value="">Select state</option>
          {indianStates.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </select>
      </FormField>
      <FormField id="profile-pin" label="PIN code" error={errors.pinCode}>
        <input
          id="profile-pin"
          value={values.pinCode}
          onChange={(event) => updateField('pinCode', event.target.value)}
        />
      </FormField>
      <button type="submit" className="btn btn--primary">
        Save profile
      </button>
      {saved ? <p className="form-success">Profile saved for this demonstration session.</p> : null}
    </form>
  )
}
