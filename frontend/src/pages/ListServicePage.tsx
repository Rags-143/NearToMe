import { Link } from 'react-router-dom'
import { useAuth } from '../context/useAuth'

export function ListServicePage() {
  const { user, mode, setMode } = useAuth()

  if (user && user.capability !== 'customer') {
    return (
      <section className="section inner-page">
        <div className="container">
          <div className="section__header">
            <p className="section__eyebrow">Provider tools</p>
            <h1>List Your Service</h1>
            <p>
              Continue to the provider dashboard to add skills, vehicles, and
              equipment on this same account.
            </p>
          </div>
          <div className="listing-details__actions">
            <Link
              to="/provider/skills"
              className="btn btn--secondary"
              onClick={() => {
                if (mode !== 'provider') {
                  setMode('provider')
                }
              }}
            >
              My Skills
            </Link>
            <Link
              to="/provider"
              className="btn btn--primary"
              onClick={() => {
                if (mode !== 'provider') {
                  setMode('provider')
                }
              }}
            >
              Open dashboard
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section inner-page">
      <div className="container">
        <div className="section__header">
          <p className="section__eyebrow">For providers</p>
          <h1>List Your Service</h1>
          <p>
            Login with a provider account, or register with Provider or Both
            capabilities, to open the listing tools.
          </p>
        </div>
        <div className="listing-details__actions">
          <Link to="/login" className="btn btn--primary">
            Login
          </Link>
          <Link to="/register" className="btn btn--secondary">
            Register
          </Link>
        </div>
      </div>
    </section>
  )
}
