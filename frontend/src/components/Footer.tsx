import { Link } from 'react-router-dom'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <Logo compact />
          <p>Find People, Equipment and Vehicles Near You.</p>
        </div>
        <div>
          <h2>Explore</h2>
          <ul>
            <li>
              <Link to="/#categories">Main categories</Link>
            </li>
            <li>
              <Link to="/explore">Explore Services</Link>
            </li>
            <li>
              <Link to="/list-service">List Your Service</Link>
            </li>
          </ul>
        </div>
        <div>
          <h2>For providers</h2>
          <p>
            List your skills, equipment, or vehicles and reach nearby customers
            across India.
          </p>
        </div>
        <div>
          <h2>Account</h2>
          <p>
            <Link to="/login">Login</Link>
            {' · '}
            <Link to="/register">Register</Link>
          </p>
          <p>Authentication is a frontend demonstration only.</p>
        </div>
      </div>
      <div className="container footer__bottom">
        <p>© 2026 NearToMe Services. Built for local India.</p>
      </div>
    </footer>
  )
}
