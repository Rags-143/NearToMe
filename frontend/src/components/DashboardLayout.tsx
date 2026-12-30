import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { AuthBanner } from './AuthBanner'
import { ProviderAvatar } from './ProviderAvatar'

interface DashboardLink {
  to: string
  label: string
  end?: boolean
}

interface DashboardLayoutProps {
  title: string
  links: DashboardLink[]
}

export function DashboardLayout({ title, links }: DashboardLayoutProps) {
  const { user, mode } = useAuth()

  return (
    <section className="section section--muted inner-page">
      <div className="container dashboard">
        <aside className="dashboard__sidebar">
          <p className="section__eyebrow">{mode === 'provider' ? 'Provider' : 'Customer'}</p>
          {mode === 'provider' && user ? (
            <ProviderAvatar name={user.fullName} photo={user.profilePhoto} size="md" />
          ) : null}
          <h2>{title}</h2>
          <p className="dashboard__user">{user?.fullName}</p>
          <nav aria-label={`${title} navigation`}>
            <ul>
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} end={link.end}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
        <div className="dashboard__content">
          <AuthBanner />
          <Outlet />
        </div>
      </div>
    </section>
  )
}
