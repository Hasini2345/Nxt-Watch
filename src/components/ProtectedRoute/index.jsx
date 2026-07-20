import React from 'react'
import { Navigate } from 'react-router-dom'
import Cookies from 'js-cookie'

const ProtectedRoute = ({ children }) => {
  // Check local storage or cookies for the token
  const token = localStorage.getItem('jwt_token') || Cookies.get('jwt_token')
  
  if (!token) {
    return <Navigate to="/login" replace />
  }
  
  return children
}

export default ProtectedRoute
