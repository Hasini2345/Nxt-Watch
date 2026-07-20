import React, { useState, useEffect, useContext } from 'react'
import { IoSearchOutline } from 'react-icons/io5'
import Cookies from 'js-cookie'
import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'
import Header from '../../components/Header'
import Sidebar from '../../components/Sidebar'
import Banner from '../../components/Banner'
import VideoCard from '../../components/VideoCard'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const Home = () => {
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const [videosList, setVideosList] = useState([])
  const [searchInput, setSearchInput] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [showBanner, setShowBanner] = useState(true)

  const { isDarkTheme } = useContext(ThemeAndVideoContext)

  const getVideos = async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = localStorage.getItem('jwt_token') || Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/videos/all?search=${searchQuery}`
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
        setVideosList(data.videos)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch (error) {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  useEffect(() => {
    getVideos()
  }, [searchQuery])

  const onChangeSearchInput = event => {
    setSearchInput(event.target.value)
  }

  const onKeyDownSearchInput = event => {
    if (event.key === 'Enter') {
      setSearchQuery(searchInput)
    }
  }

  const onClickSearchBtn = () => {
    setSearchQuery(searchInput)
  }

  const onClickRetry = () => {
    getVideos()
  }

  const onCloseBanner = () => {
    setShowBanner(false)
  }

  // Loader View
  const renderLoadingView = () => (
    <div className="spinner-container">
      <span className="custom-spinner"></span>
    </div>
  )

  // Success View
  const renderSuccessView = () => {
    if (videosList.length === 0) {
      return (
        <div className="text-center py-5 px-3">
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
            alt="no videos"
            className="img-fluid mb-4"
            style={{ maxWidth: '350px' }}
          />
          <h2 className="fs-4 fw-bold mb-2">No Search Results Found</h2>
          <p className="text-secondary mb-4" style={{ fontSize: '15px' }}>
            Try different key words or remove search filter
          </p>
          <button
            type="button"
            className="btn btn-primary px-4 fw-bold"
            onClick={() => {
              setSearchInput('')
              setSearchQuery('')
            }}
            style={{ backgroundColor: '#3b82f6', borderColor: '#3b82f6' }}
          >
            Retry
          </button>
        </div>
      )
    }

    return (
      <div className="container-fluid px-0">
        <div className="row g-4">
          {videosList.map(video => (
            <VideoCard key={video.id} videoDetails={video} />
          ))}
        </div>
      </div>
    )
  }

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
          {/* Banner Promo */}
          {showBanner && <Banner onClose={onCloseBanner} />}

          {/* Search bar and contents */}
          <div className="p-4 flex-grow-1">
            {/* Search Input Container */}
            <div className="search-container shadow-sm rounded">
              <input
                type="search"
                className="search-input"
                placeholder="Search"
                value={searchInput}
                onChange={onChangeSearchInput}
                onKeyDown={onKeyDownSearchInput}
              />
              <button
                type="button"
                className="search-btn"
                onClick={onClickSearchBtn}
              >
                <IoSearchOutline size={18} />
              </button>
            </div>

            {/* Display contents */}
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
