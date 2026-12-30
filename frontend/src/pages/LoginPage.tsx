import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthBanner } from '../components/AuthBanner'
import { FormField } from '../components/FormField'
import { useAuth } from '../context/useAuth'
import type { LoginFormValues } from '../types/account'
import { dashboardPathForMode, defaultModeForCapability } from '../utils/accountMode'
import { validateLoginForm } from '../utils/validation'

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [values, setValues] = useState<LoginFormValues>({
    identifier: '',
    password: '',
  })
  const [errors, setErrors] = useState<Partial<Record<keyof LoginFormValues, string>>>(
    {},
  )
  const [formError, setFormError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validateLoginForm(values)
    setErrors(nextErrors)
    setFormError('')
    if (Object.keys(nextErrors).length > 0) {
      return
    }

    const user = login(values.identifier)
    setValues((current) => ({ ...current, password: '' }))
    if (!user) {
      setFormError('No demonstration account matches that mobile number or email.')
      return
    }

    navigate(dashboardPathForMode(defaultModeForCapability(user.capability)))
  }

  return (
    <section className="section inner-page">
      <div className="container auth-card">
        <p className="section__eyebrow">Welcome back</p>
        <h1>Login</h1>
        <p>
          Use a demo mobile number or email. Any password of 8 or more
          characters is accepted because this is a frontend demonstration.
        </p>
        <AuthBanner />
        <ul className="demo-accounts">
          <li>Both roles: 9000000101 or anita.demo@example.com</li>
          <li>Provider: 9000000102 or ramesh.demo@example.com</li>
          <li>Customer: 9000000103 or priya.demo@example.com</li>
        </ul>
        <form className="stack-form" onSubmit={handleSubmit} noValidate>
          <FormField
            id="identifier"
            label="Mobile number or email"
            error={errors.identifier}
          >
            <input
              id="identifier"
              value={values.identifier}
              onChange={(event) =>
                setValues((current) => ({
                  ...current,
                  identifier: event.target.value,
                }))
              }
            />
          </FormField>
          <FormField id="login-password" label="Password" error={errors.password}>
            <input
              id="login-password"
              type="password"
              value={values.password}
              autoComplete="current-password"
              onChange={(event) =>
                setValues((current) => ({
                  ...current,
                  password: event.target.value,
                }))
              }
            />
          </FormField>
          {formError ? (
            <p className="form-field__error" role="alert">
              {formError}
            </p>
          ) : null}
          <button type="submit" className="btn btn--primary">
            Login
          </button>
        </form>
        <p className="auth-switch">
          <Link to="/forgot-password">Forgot password</Link>
        </p>
        <p className="auth-switch">
          New to NearToMe? <Link to="/register">Register</Link>
        </p>
      </div>
    </section>
  )
}
