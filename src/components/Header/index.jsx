import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiSun, FiLogOut } from 'react-icons/fi'
import { FaMoon } from 'react-icons/fa'
import Cookies from 'js-cookie'
import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'

const Header = () => {
  const { isDarkTheme, toggleTheme, changeTab } = useContext(ThemeAndVideoContext)
  const [showLogoutModal, setShowLogoutModal] = useState(false)
  const navigate = useNavigate()

  const onClickLogout = () => {
    localStorage.removeItem('jwt_token')
    Cookies.remove('jwt_token')
    navigate('/login', { replace: true })
  }

  const logoUrl = isDarkTheme
    ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

  return (
    <>
      <nav className="header-container">
        {/* Logo */}
        <Link to="/" onClick={() => changeTab('HOME')}>
          <img
            src={logoUrl}
            alt="website logo"
            style={{ width: '110px', display: 'block' }}
          />
        </Link>

        {/* Action Items */}
        <div className="d-flex align-items-center gap-3 gap-md-4">
          {/* Theme Toggle Button */}
          <button
            type="button"
            className="btn p-0 border-0"
            onClick={toggleTheme}
            style={{ 
              fontSize: '22px', 
              color: isDarkTheme ? '#ffffff' : '#000000',
              background: 'none'
            }}
          >
            {isDarkTheme ? <FiSun /> : <FaMoon />}
          </button>

          {/* User Profile (Hidden on small screens) */}
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
            alt="profile"
            className="d-none d-md-block"
            style={{ width: '28px', height: '28px', borderRadius: '50%' }}
          />

          {/* Logout Button (Desktop vs Mobile) */}
          <button
            type="button"
            className="btn btn-outline-primary d-none d-md-block px-3 py-1 fw-bold"
            onClick={() => setShowLogoutModal(true)}
            style={{
              borderColor: isDarkTheme ? '#ffffff' : '#3b82f6',
              color: isDarkTheme ? '#ffffff' : '#3b82f6',
              fontSize: '14px',
              borderWidth: '1px'
            }}
          >
            Logout
          </button>
          
          <button
            type="button"
            className="btn p-0 border-0 d-md-none"
            onClick={() => setShowLogoutModal(true)}
            style={{ 
              fontSize: '22px', 
              color: isDarkTheme ? '#ffffff' : '#000000',
              background: 'none'
            }}
          >
            <FiLogOut />
          </button>
        </div>
      </nav>

      {/* Logout Modal */}
      {showLogoutModal && (
        <div className="custom-modal-overlay">
          <div className="custom-modal">
            <p className="mb-4 fw-medium" style={{ fontSize: '16px', color: isDarkTheme ? '#ffffff' : '#000000' }}>
              Are you sure, you want to logout?
            </p>
            <div className="d-flex justify-content-center gap-3">
              <button
                type="button"
                className="btn border fw-bold px-4 py-2"
                onClick={() => setShowLogoutModal(false)}
                style={{
                  color: isDarkTheme ? '#94a3b8' : '#64748b',
                  borderColor: isDarkTheme ? '#475569' : '#cbd5e1',
                  background: 'none'
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-primary fw-bold px-4 py-2"
                onClick={onClickLogout}
                style={{
                  backgroundColor: '#3b82f6',
                  borderColor: '#3b82f6'
                }}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Header
