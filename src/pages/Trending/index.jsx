import React, { useState, useEffect, useContext } from 'react'
import { Link } from 'react-router-dom'
import { HiFire } from 'react-icons/hi'
import Cookies from 'js-cookie'
import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'
import Header from '../../components/Header'
import Sidebar from '../../components/Sidebar'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const Trending = () => {
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const [trendingVideos, setTrendingVideos] = useState([])

  const { isDarkTheme } = useContext(ThemeAndVideoContext)

  const getTrendingVideos = async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = localStorage.getItem('jwt_token') || Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/videos/trending'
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
        setTrendingVideos(data.videos)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch (error) {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  useEffect(() => {
    getTrendingVideos()
  }, [])

  const onClickRetry = () => {
    getTrendingVideos()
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
      <div className="d-flex flex-column gap-4">
        {trendingVideos.map(video => {
          const { id, title, thumbnail_url, channel, view_count, published_at } = video
          const { name } = channel
          const textColor = isDarkTheme ? '#cbd5e1' : '#475569'

          return (
            <Link 
              key={id} 
              to={`/videos/${id}`} 
              className="text-decoration-none text-inherit"
              style={{ color: 'inherit' }}
            >
              <div 
                className="row g-0 rounded-3 overflow-hidden p-2" 
                style={{ 
                  backgroundColor: isDarkTheme ? '#181818' : '#ffffff',
                  border: `1px solid ${isDarkTheme ? '#2d2d2d' : '#e2e8f0'}`,
                  transition: 'transform 0.2s ease',
                }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                {/* Thumbnail */}
                <div className="col-12 col-md-5 col-lg-4">
                  <img
                    src={thumbnail_url}
                    alt="video thumbnail"
                    className="w-100 img-fluid rounded"
                    style={{ 
                      aspectRatio: '16/9', 
                      objectFit: 'cover',
                      maxHeight: '200px'
                    }}
                  />
                </div>
                
                {/* Details */}
                <div className="col-12 col-md-7 col-lg-8 p-3 d-flex flex-column justify-content-start text-start">
                  <h3 
                    className="mb-2" 
                    style={{ 
                      color: isDarkTheme ? '#f9f9f9' : '#1e293b',
                      fontSize: '16px',
                      fontWeight: '600',
                      lineHeight: '1.4'
                    }}
                  >
                    {title}
                  </h3>
                  <p className="mb-1" style={{ color: textColor, fontSize: '14px', fontWeight: '500' }}>
                    {name}
                  </p>
                  <div className="d-flex align-items-center gap-2" style={{ color: textColor, fontSize: '13px' }}>
                    <span>{view_count} views</span>
                    <span style={{ fontSize: '8px' }}>&#9679;</span>
                    <span>{published_at}</span>
                  </div>
                </div>
              </div>
            </Link>
          )
        })}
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
              <HiFire />
            </div>
            <h1 className="m-0 fs-3 fw-bold">Trending</h1>
          </div>

          {/* Videos List */}
          <div className="p-4 flex-grow-1">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Trending
