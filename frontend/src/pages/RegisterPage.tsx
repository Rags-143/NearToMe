import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthBanner } from '../components/AuthBanner'
import { FormField } from '../components/FormField'
import { DriverProfileFields } from '../components/DriverProfileFields'
import { ImageUpload } from '../components/ImageUpload'
import { SkillPicker } from '../components/SkillPicker'
import { useAuth } from '../context/useAuth'
import { indianStates } from '../data/states'
import type { RegisterFormValues } from '../types/account'
import type { ProviderServiceCapability } from '../types/transport'
import { dashboardPathForMode, defaultModeForCapability } from '../utils/accountMode'
import { isProviderAccount } from '../utils/images'
import {
  emptyDriverForm,
  hasDriverCapability,
  isDrivingSkill,
} from '../utils/transport'
import { validateDriverForm, validateRegisterForm } from '../utils/validation'

const emptyForm: RegisterFormValues = {
  fullName: '',
  mobile: '',
  email: '',
  password: '',
  confirmPassword: '',
  villageTown: '',
  district: '',
  state: '',
  pinCode: '',
  capability: '',
  skillIds: [],
  profilePhoto: null,
  providerCapabilities: [],
  driverProfile: emptyDriverForm(),
}

export function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [values, setValues] = useState<RegisterFormValues>(emptyForm)
  const [errors, setErrors] = useState<Partial<Record<keyof RegisterFormValues, string>>>(
    {},
  )
  const [formError, setFormError] = useState('')
  const showProviderFields = isProviderAccount(values.capability)
  const [driverErrors, setDriverErrors] = useState<
    Partial<Record<keyof RegisterFormValues['driverProfile'], string>>
  >({})

  function toggleProviderCapability(capability: ProviderServiceCapability) {
    const selected = values.providerCapabilities.includes(capability)
    updateField(
      'providerCapabilities',
      selected
        ? values.providerCapabilities.filter((item) => item !== capability)
        : [...values.providerCapabilities, capability],
    )
  }

  function updateField<K extends keyof RegisterFormValues>(
    key: K,
    value: RegisterFormValues[K],
  ) {
    setValues((current) => ({ ...current, [key]: value }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateRegisterForm(values)
    const nextDriverErrors =
      hasDriverCapability(values.providerCapabilities) ||
      values.skillIds.some((skillId) => isDrivingSkill(skillId))
        ? validateDriverForm(values.driverProfile)
        : {}
    setErrors(nextErrors)
    setDriverErrors(nextDriverErrors)
    setFormError('')
    if (
      Object.keys(nextErrors).length > 0 ||
      Object.keys(nextDriverErrors).length > 0
    ) {
      return
    }

    const result = register(values)
    setValues((current) => ({ ...current, password: '', confirmPassword: '' }))
    if (typeof result === 'string') {
      setFormError(result)
      return
    }

    navigate(dashboardPathForMode(defaultModeForCapability(result.capability)))
  }

  return (
    <section className="section inner-page">
      <div className="container auth-card">
        <p className="section__eyebrow">Create account</p>
        <h1>Register</h1>
        <p>
          One account can be used as a customer, a provider, or both. Providers
          must upload a profile photo. Skills, vehicles, and equipment can be
          added later from the dashboard, so registration does not require every
          category. Driving skills need a licence upload. Passwords are checked
          on this page only and are never saved.
        </p>
        <AuthBanner />
        <form className="stack-form" onSubmit={handleSubmit} noValidate>
          <FormField id="fullName" label="Full name" error={errors.fullName}>
            <input
              id="fullName"
              value={values.fullName}
              onChange={(event) => updateField('fullName', event.target.value)}
            />
          </FormField>
          <FormField id="mobile" label="Mobile number" error={errors.mobile}>
            <input
              id="mobile"
              inputMode="numeric"
              value={values.mobile}
              onChange={(event) => updateField('mobile', event.target.value)}
            />
          </FormField>
          <FormField id="email" label="Email (optional)" error={errors.email}>
            <input
              id="email"
              type="email"
              value={values.email}
              onChange={(event) => updateField('email', event.target.value)}
            />
          </FormField>
          <FormField id="password" label="Password" error={errors.password}>
            <input
              id="password"
              type="password"
              value={values.password}
              autoComplete="new-password"
              onChange={(event) => updateField('password', event.target.value)}
            />
          </FormField>
          <FormField
            id="confirmPassword"
            label="Confirm password"
            error={errors.confirmPassword}
          >
            <input
              id="confirmPassword"
              type="password"
              value={values.confirmPassword}
              autoComplete="new-password"
              onChange={(event) =>
                updateField('confirmPassword', event.target.value)
              }
            />
          </FormField>
          <FormField id="villageTown" label="Village / Town" error={errors.villageTown}>
            <input
              id="villageTown"
              value={values.villageTown}
              onChange={(event) => updateField('villageTown', event.target.value)}
            />
          </FormField>
          <FormField id="district" label="District" error={errors.district}>
            <input
              id="district"
              value={values.district}
              onChange={(event) => updateField('district', event.target.value)}
            />
          </FormField>
          <FormField id="state" label="State" error={errors.state}>
            <select
              id="state"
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
          <FormField id="pinCode" label="PIN code" error={errors.pinCode}>
            <input
              id="pinCode"
              inputMode="numeric"
              value={values.pinCode}
              onChange={(event) => updateField('pinCode', event.target.value)}
            />
          </FormField>
          <fieldset className="capability-fieldset">
            <legend>Account capabilities</legend>
            <label>
              <input
                type="radio"
                name="capability"
                checked={values.capability === 'customer'}
                onChange={() => updateField('capability', 'customer')}
              />
              Customer
            </label>
            <label>
              <input
                type="radio"
                name="capability"
                checked={values.capability === 'provider'}
                onChange={() => updateField('capability', 'provider')}
              />
              Provider
            </label>
            <label>
              <input
                type="radio"
                name="capability"
                checked={values.capability === 'both'}
                onChange={() => updateField('capability', 'both')}
              />
              Both Customer and Provider
            </label>
            {errors.capability ? (
              <span className="form-field__error" role="alert">
                {errors.capability}
              </span>
            ) : null}
          </fieldset>
          {showProviderFields ? (
            <>
              <ImageUpload
                label="Profile photo"
                kind="profile"
                ownerId="pending-provider"
                images={values.profilePhoto ? [values.profilePhoto] : []}
                required
                hint="Mandatory for provider accounts. JPG, JPEG, PNG, or WEBP. Maximum file size 5 MB."
                error={errors.profilePhoto}
                onChange={(images) =>
                  updateField('profilePhoto', images[0] ?? null)
                }
              />
              <fieldset className="capability-fieldset">
                <legend>Provider capabilities</legend>
                <p className="form-field__hint">
                  Driver and vehicle owner are separate. You can select one or
                  both. A vehicle owner does not have to be a driver.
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
              {hasDriverCapability(values.providerCapabilities) ||
              values.skillIds.some((skillId) => isDrivingSkill(skillId)) ? (
                <DriverProfileFields
                  values={values.driverProfile}
                  errors={driverErrors}
                  ownerId="pending-provider"
                  onChange={(driverProfile) =>
                    updateField('driverProfile', driverProfile)
                  }
                />
              ) : null}
              {values.providerCapabilities.includes('vehicle-owner') ? (
                <p className="form-field__hint">
                  After registration, add one or more vehicles from My Vehicles.
                  Vehicle records stay separate from the driver profile.
                </p>
              ) : null}
              <SkillPicker
                selectedIds={values.skillIds}
                onChange={(skillIds) => updateField('skillIds', skillIds)}
                error={errors.skillIds}
              />
              <p className="form-field__hint">
                Skills, vehicles, and equipment are optional here. After
                registration you can add them from My Skills, My Vehicles, and
                My Equipment.
              </p>
            </>
          ) : null}
          {formError ? (
            <p className="form-field__error" role="alert">
              {formError}
            </p>
          ) : null}
          <button type="submit" className="btn btn--primary">
            Create account
          </button>
        </form>
        <p className="auth-switch">
          Already registered? <Link to="/login">Login</Link>
        </p>
      </div>
    </section>
  )
}
