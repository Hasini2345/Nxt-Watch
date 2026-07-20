import React, { useState, useEffect, useContext } from 'react'
import { IoGameController } from 'react-icons/io5'
import Cookies from 'js-cookie'
import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'
import Header from '../../components/Header'
import Sidebar from '../../components/Sidebar'
import GamingVideoCard from '../../components/GamingVideoCard'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const Gaming = () => {
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const [gamingVideos, setGamingVideos] = useState([])

  const { isDarkTheme } = useContext(ThemeAndVideoContext)

  const getGamingVideos = async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = localStorage.getItem('jwt_token') || Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/videos/gaming'
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    try {
      const response = await fetch(url, options)
      if (response.ok === true) {
        const data = await response.json()
        setGamingVideos(data.videos)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch (error) {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  useEffect(() => {
    getGamingVideos()
  }, [])

  const onClickRetry = () => {
    getGamingVideos()
  }

  // Loader View
  const renderLoadingView = () => (
    <div className="spinner-container">
      <span className="custom-spinner"></span>
    </div>
  )

  // Success View
  const renderSuccessView = () => (
    <div className="container-fluid px-0">
      <div className="row g-4">
        {gamingVideos.map(video => (
          <GamingVideoCard key={video.id} videoDetails={video} />
        ))}
      </div>
    </div>
  )

  // Failure View
  const renderFailureView = () => {
    const failureImgUrl = isDarkTheme
      ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
      : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'

    return (
      <div className="text-center py-5 px-3">
        <img
          src={failureImgUrl}
          alt="failure view"
          className="img-fluid mb-4"
          style={{ maxWidth: '350px' }}
        />
        <h2 className="fs-4 fw-bold mb-2">Oops! Something Went Wrong</h2>
        <p className="text-secondary mb-4" style={{ fontSize: '15px' }}>
          We are having some trouble to complete your request. Please try again.
        </p>
        <button
          type="button"
          className="btn btn-primary px-4 fw-bold"
          onClick={onClickRetry}
          style={{ backgroundColor: '#3b82f6', borderColor: '#3b82f6' }}
        >
          Retry
        </button>
      </div>
    )
  }

  const renderContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return renderLoadingView()
      case apiStatusConstants.success:
        return renderSuccessView()
      case apiStatusConstants.failure:
        return renderFailureView()
      default:
        return null
    }
  }

  return (
    <div className="app-container">
      <Header />
      <div className="main-body">
        <Sidebar />
        <div className="content-container">
          {/* Title Banner */}
          <div className="page-title-banner shadow-sm">
            <div className="title-icon-container">
              <IoGameController />
            </div>
            <h1 className="m-0 fs-3 fw-bold">Gaming</h1>
          </div>

          {/* Videos Grid */}
          <div className="p-4 flex-grow-1">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Gaming
