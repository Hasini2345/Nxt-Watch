import React, { useState, useEffect, useContext } from 'react'
import { useParams } from 'react-router-dom'
import ReactPlayer from 'react-player'
import { BiLike, BiDislike } from 'react-icons/bi'
import { CgPlayListAdd } from 'react-icons/cg'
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

const VideoDetail = () => {
  const { id } = useParams()
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const [videoDetails, setVideoDetails] = useState(null)
  
  const [isLiked, setIsLiked] = useState(false)
  const [isDisliked, setIsDisliked] = useState(false)

  const { isDarkTheme, savedVideos, addVideo, removeVideo } = useContext(ThemeAndVideoContext)

  const getVideoDetails = async () => {
    setApiStatus(apiStatusConstants.inProgress)
    const jwtToken = localStorage.getItem('jwt_token') || Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/videos/${id}`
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
        setVideoDetails(data.video_details)
        setApiStatus(apiStatusConstants.success)
      } else {
        setApiStatus(apiStatusConstants.failure)
      }
    } catch (error) {
      setApiStatus(apiStatusConstants.failure)
    }
  }

  useEffect(() => {
    getVideoDetails()
  }, [id])

  const onClickRetry = () => {
    getVideoDetails()
  }

  // Handle Like
  const onClickLike = () => {
    setIsLiked(prev => !prev)
    setIsDisliked(false)
  }

  // Handle Dislike
  const onClickDislike = () => {
    setIsDisliked(prev => !prev)
    setIsLiked(false)
  }

  // Loader View
  const renderLoadingView = () => (
    <div className="spinner-container">
      <span className="custom-spinner"></span>
    </div>
  )

  // Success View
  const renderSuccessView = () => {
    if (!videoDetails) return null

    const {
      title,
      video_url,
      channel,
      view_count,
      published_at,
      description,
    } = videoDetails
    const { name, profile_image_url, subscriber_count } = channel

    const isSaved = savedVideos.some(v => v.id === id)

    const onClickSave = () => {
      if (isSaved) {
        removeVideo(id)
      } else {
        addVideo(videoDetails)
      }
    }

    const textColor = isDarkTheme ? '#cbd5e1' : '#475569'
    const headingColor = isDarkTheme ? '#f9f9f9' : '#1e293b'

    return (
      <div className="px-1 py-3 text-start">
        {/* Video Player */}
        <div 
          className="player-wrapper mb-4 rounded-3 overflow-hidden shadow-sm" 
          style={{ 
            position: 'relative', 
            paddingTop: '56.25%', /* 16:9 Aspect Ratio */
            backgroundColor: '#000000'
          }}
        >
          <ReactPlayer
            url={video_url}
            controls
            width="100%"
            height="100%"
            style={{ position: 'absolute', top: 0, left: 0 }}
          />
        </div>

        {/* Video Details */}
        <h2 className="fs-5 fw-bold mb-3" style={{ color: headingColor }}>
          {title}
        </h2>

        {/* Info Row (Views/Date & Actions) */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 pb-3 mb-4 border-bottom" style={{ borderColor: isDarkTheme ? '#2d2d2d' : '#e2e8f0' }}>
          <div className="d-flex align-items-center gap-2" style={{ color: textColor, fontSize: '14px' }}>
            <span>{view_count} views</span>
            <span style={{ fontSize: '8px' }}>&#9679;</span>
            <span>{published_at}</span>
          </div>
          
          <div className="d-flex align-items-center gap-4">
            <button
              type="button"
              className={`interaction-btn ${isLiked ? 'active' : ''}`}
              onClick={onClickLike}
            >
              <BiLike size={20} />
              <span>Like</span>
            </button>
            
            <button
              type="button"
              className={`interaction-btn ${isDisliked ? 'active' : ''}`}
              onClick={onClickDislike}
            >
              <BiDislike size={20} />
              <span>Dislike</span>
            </button>
            
            <button
              type="button"
              className={`interaction-btn ${isSaved ? 'active' : ''}`}
              onClick={onClickSave}
            >
              <CgPlayListAdd size={22} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>

        {/* Channel Info Section */}
        <div className="d-flex gap-3 align-items-start">
          <img
            src={profile_image_url}
            alt="channel logo"
            className="rounded-circle"
            style={{ width: '48px', height: '48px', objectFit: 'cover' }}
          />
          <div className="flex-grow-1">
            <h3 className="fs-6 fw-bold m-0" style={{ color: headingColor }}>
              {name}
            </h3>
            <p className="mb-3" style={{ color: textColor, fontSize: '13px' }}>
              {subscriber_count}
            </p>
            <p style={{ color: headingColor, fontSize: '14px', lineHeight: '1.6', whiteSpace: 'pre-line' }}>
              {description}
            </p>
          </div>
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
          <div className="p-4 flex-grow-1">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  )
}

export default VideoDetail
