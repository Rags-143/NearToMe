import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { dashboardPathForMode } from '../utils/accountMode'

interface AccountNavProps {
  onNavigate: () => void
}

export function AccountNav({ onNavigate }: AccountNavProps) {
  const { user, mode, setMode, switchMode, logout } = useAuth()
  const navigate = useNavigate()

  if (!user || !mode) {
    return (
      <NavLink to="/login" className="btn btn--primary header__login" onClick={onNavigate}>
        Login / Register
      </NavLink>
    )
  }

  function goToMode(nextMode: 'customer' | 'provider') {
    if (!user) {
      return
    }
    if (setMode(nextMode)) {
      navigate(dashboardPathForMode(nextMode))
      onNavigate()
    }
  }

  function handleSwitchMode() {
    const nextMode = switchMode()
    if (nextMode) {
      navigate(dashboardPathForMode(nextMode))
      onNavigate()
    }
  }

  function handleLogout() {
    logout()
    navigate('/')
    onNavigate()
  }

  return (
    <div className="account-nav">
      <p className="account-nav__name">{user.fullName}</p>
      {user.capability !== 'provider' ? (
        <button type="button" className="account-nav__button" onClick={() => goToMode('customer')}>
          Customer Mode
        </button>
      ) : null}
      {user.capability !== 'customer' ? (
        <button type="button" className="account-nav__button" onClick={() => goToMode('provider')}>
          Provider Mode
        </button>
      ) : null}
      {user.capability === 'both' ? (
        <button type="button" className="account-nav__button" onClick={handleSwitchMode}>
          Switch Mode
        </button>
      ) : null}
      <button type="button" className="btn btn--secondary header__login" onClick={handleLogout}>
        Logout
      </button>
    </div>
  )
}
