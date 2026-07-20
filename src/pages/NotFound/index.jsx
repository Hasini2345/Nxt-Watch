import React, { useContext } from 'react'
import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'
import Header from '../../components/Header'
import Sidebar from '../../components/Sidebar'

const NotFound = () => {
  const { isDarkTheme } = useContext(ThemeAndVideoContext)

  const notFoundImgUrl = isDarkTheme
    ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png'

  const headingColor = isDarkTheme ? '#f9f9f9' : '#1e293b'
  const textColor = isDarkTheme ? '#cbd5e1' : '#475569'

  return (
    <div className="app-container">
      <Header />
      <div className="main-body">
        <Sidebar />
        <div className="content-container d-flex flex-column justify-content-center align-items-center text-center p-4">
          <img
            src={notFoundImgUrl}
            alt="not found"
            className="img-fluid mb-4 animate__animated animate__fadeIn"
            style={{ maxWidth: '350px' }}
          />
          <h1 className="fs-3 fw-bold mb-2" style={{ color: headingColor }}>
            Page Not Found
          </h1>
          <p style={{ color: textColor, fontSize: '15px' }}>
            We are sorry, the page you requested could not be found.
          </p>
        </div>
      </div>
    </div>
  )
}

export default NotFound
