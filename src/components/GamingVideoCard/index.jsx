import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'

const GamingVideoCard = ({ videoDetails }) => {
  const { isDarkTheme } = useContext(ThemeAndVideoContext)
  const { id, title, thumbnail_url, view_count } = videoDetails

  const textColor = isDarkTheme ? '#cbd5e1' : '#475569'

  return (
    <div className="col-6 col-sm-4 col-md-3 mb-4">
      <Link to={`/videos/${id}`} className="video-card-link text-decoration-none">
        {/* Thumbnail */}
        <img
          src={thumbnail_url}
          alt="video thumbnail"
          className="img-fluid w-100 mb-2 rounded-2"
          style={{ objectFit: 'cover', aspectRatio: '3/4' }}
        />

        {/* Info */}
        <div className="d-flex flex-column text-start px-1">
          <h3 
            className="video-title mb-1" 
            style={{ 
              color: isDarkTheme ? '#f9f9f9' : '#1e293b',
              fontSize: '14px',
              fontWeight: '600',
              lineHeight: '1.4'
            }}
          >
            {title}
          </h3>
          <p className="mb-0" style={{ color: textColor, fontSize: '13px' }}>
            {view_count} Watching
          </p>
          <p className="mb-0" style={{ color: textColor, fontSize: '12px' }}>
            Worldwide
          </p>
        </div>
      </Link>
    </div>
  )
}

export default GamingVideoCard
