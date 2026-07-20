import React, { useState, useContext, useEffect } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showSubmitError, setShowSubmitError] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  
  const { isDarkTheme } = useContext(ThemeAndVideoContext)
  const navigate = useNavigate()

  // Redirect to home if token is already present
  const token = localStorage.getItem('jwt_token') || Cookies.get('jwt_token')
  if (token) {
    return <Navigate to="/" replace />
  }

  const onChangeUsername = event => {
    setUsername(event.target.value)
  }

  const onChangePassword = event => {
    setPassword(event.target.value)
  }

  const onChangeShowPassword = () => {
    setShowPassword(prev => !prev)
  }

  const onSubmitSuccess = jwtToken => {
    localStorage.setItem('jwt_token', jwtToken)
    Cookies.set('jwt_token', jwtToken, { expires: 30 })
    navigate('/', { replace: true })
  }

  const onSubmitFailure = errorMsg => {
    setShowSubmitError(true)
    setErrorMsg(errorMsg)
  }

  const onSubmitForm = async event => {
    event.preventDefault()
    if (!username.trim() || !password.trim()) {
      onSubmitFailure('Please enter both username and password')
      return
    }

    const userDetails = { username, password }
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    try {
      const response = await fetch(url, options)
      const data = await response.json()
      if (response.ok === true) {
        onSubmitSuccess(data.jwt_token)
      } else {
        onSubmitFailure(data.error_msg || 'Login failed')
      }
    } catch (error) {
      onSubmitFailure('Network error occurred. Please try again.')
    }
  }

  const logoUrl = isDarkTheme
    ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'

  const loginCardBg = isDarkTheme ? '#181818' : '#ffffff'
  const textColor = isDarkTheme ? '#f9f9f9' : '#1e293b'
  const inputBg = isDarkTheme ? '#0f0f0f' : '#ffffff'
  const inputBorder = isDarkTheme ? '#383838' : '#cbd5e1'

  return (
    <div className="login-bg d-flex justify-content-center align-items-center">
      <div 
        className="login-card shadow-lg border-0" 
        style={{ 
          backgroundColor: loginCardBg,
          color: textColor,
          transition: 'all 0.3s ease'
        }}
      >
        <div className="text-center mb-4">
          <img src={logoUrl} alt="website logo" style={{ width: '150px' }} />
        </div>
        <form onSubmit={onSubmitForm} className="needs-validation">
          <div className="mb-3">
            <label 
              htmlFor="username" 
              className="form-label text-uppercase fw-bold" 
              style={{ fontSize: '12px', color: isDarkTheme ? '#94a3b8' : '#475569' }}
            >
              Username
            </label>
            <input
              type="text"
              id="username"
              className="form-control py-2"
              placeholder="Username"
              value={username}
              onChange={onChangeUsername}
              style={{
                backgroundColor: inputBg,
                color: textColor,
                borderColor: inputBorder,
              }}
            />
          </div>
          <div className="mb-3">
            <label 
              htmlFor="password" 
              className="form-label text-uppercase fw-bold" 
              style={{ fontSize: '12px', color: isDarkTheme ? '#94a3b8' : '#475569' }}
            >
              Password
            </label>
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              className="form-control py-2"
              placeholder="Password"
              value={password}
              onChange={onChangePassword}
              style={{
                backgroundColor: inputBg,
                color: textColor,
                borderColor: inputBorder,
              }}
            />
          </div>
          <div className="form-check mb-4">
            <input
              type="checkbox"
              className="form-check-input"
              id="showPassword"
              checked={showPassword}
              onChange={onChangeShowPassword}
            />
            <label className="form-check-label fw-bold" htmlFor="showPassword" style={{ fontSize: '14px' }}>
              Show Password
            </label>
          </div>
          <button 
            type="submit" 
            className="btn btn-primary w-100 py-2 fw-bold text-uppercase"
            style={{ 
              backgroundColor: '#3b82f6', 
              borderColor: '#3b82f6',
              fontSize: '14px'
            }}
          >
            Login
          </button>
          
          {showSubmitError && (
            <p className="text-danger mt-2 text-start fw-bold" style={{ fontSize: '14px' }}>
              *{errorMsg}
            </p>
          )}
        </form>

        <div 
          className="mt-4 p-3 rounded" 
          style={{ 
            backgroundColor: isDarkTheme ? '#272727' : '#f1f5f9',
            fontSize: '13px',
            color: isDarkTheme ? '#cbd5e1' : '#475569'
          }}
        >
          <span className="fw-bold d-block mb-1">Demo Credentials:</span>
          <span>Username: <code className="text-primary fw-bold">rahul</code></span>
          <br />
          <span>Password: <code className="text-primary fw-bold">rahul@2021</code></span>
        </div>
      </div>
    </div>
  )
}

export default Login
