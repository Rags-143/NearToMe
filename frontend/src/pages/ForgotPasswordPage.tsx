import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { AuthBanner } from '../components/AuthBanner'
import { FormField } from '../components/FormField'
import { validateForgotPassword } from '../utils/validation'

export function ForgotPasswordPage() {
  const [identifier, setIdentifier] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextError = validateForgotPassword(identifier)
    setError(nextError ?? '')
    setSubmitted(!nextError)
  }

  return (
    <section className="section inner-page">
      <div className="container auth-card">
        <p className="section__eyebrow">Account help</p>
        <h1>Forgot password</h1>
        <p>
          Password reset is not connected yet. This screen only demonstrates
          the request form.
        </p>
        <AuthBanner />
        <form className="stack-form" onSubmit={handleSubmit} noValidate>
          <FormField
            id="reset-identifier"
            label="Mobile number or email"
            error={error}
          >
            <input
              id="reset-identifier"
              value={identifier}
              onChange={(event) => {
                setIdentifier(event.target.value)
                setSubmitted(false)
              }}
            />
          </FormField>
          <button type="submit" className="btn btn--primary">
            Request reset
          </button>
        </form>
        {submitted ? (
          <p className="form-success">
            Demonstration only: no reset message was sent.
          </p>
        ) : null}
        <p className="auth-switch">
          <Link to="/login">Back to Login</Link>
        </p>
      </div>
    </section>
  )
}
