import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'

const VideoCard = ({ videoDetails }) => {
  const { isDarkTheme } = useContext(ThemeAndVideoContext)
  const { id, title, thumbnail_url, channel, view_count, published_at } = videoDetails
  const { name, profile_image_url } = channel

  const textColor = isDarkTheme ? '#cbd5e1' : '#475569'

  return (
    <div className="col-12 col-md-6 col-lg-4 mb-4">
      <Link to={`/videos/${id}`} className="video-card-link text-decoration-none">
        {/* Thumbnail */}
        <img
          src={thumbnail_url}
          alt="video thumbnail"
          className="img-fluid w-100 mb-3 rounded-2"
          style={{ objectFit: 'cover', aspectRatio: '16/9' }}
        />

        {/* Video Info Row */}
        <div className="d-flex gap-3 px-1">
          {/* Channel Profile */}
          <img
            src={profile_image_url}
            alt="channel logo"
            style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }}
          />

          {/* Title and stats */}
          <div className="d-flex flex-column text-start">
            <h3 
              className="video-title mb-1" 
              style={{ 
                color: isDarkTheme ? '#f9f9f9' : '#1e293b',
                fontSize: '14px',
                fontWeight: '500',
                lineHeight: '1.4'
              }}
            >
              {title}
            </h3>
            <p className="mb-1" style={{ color: textColor, fontSize: '13px' }}>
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
    </div>
  )
}

export default VideoCard
