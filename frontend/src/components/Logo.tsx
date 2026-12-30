import { Link } from 'react-router-dom'

interface LogoProps {
  compact?: boolean
}

export function Logo({ compact = false }: LogoProps) {
  return (
    <Link to="/" className="logo" aria-label="NearToMe Services home">
      <span className="logo__mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" width="32" height="32">
          <rect width="32" height="32" rx="9" fill="currentColor" />
          <path
            d="M16 6.2c-3.8 0-6.8 3-6.8 6.7C9.2 17.4 16 24.8 16 24.8S22.8 17.4 22.8 12.9C22.8 9.2 19.8 6.2 16 6.2Z"
            fill="#ecfdf5"
          />
          <circle cx="16" cy="13" r="2.8" fill="currentColor" />
        </svg>
      </span>
      <span className="logo__text">
        <span className="logo__name">NearToMe</span>
        {!compact && <span className="logo__product">Services</span>}
      </span>
    </Link>
  )
}
