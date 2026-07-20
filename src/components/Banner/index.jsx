import React from 'react'
import { IoMdClose } from 'react-icons/io'

const Banner = ({ onClose }) => {
  return (
    <div 
      className="banner-bg position-relative shadow-sm"
      style={{ 
        color: '#1e293b', 
        minHeight: '200px'
      }}
    >
      <div className="d-flex flex-column align-items-start justify-content-between h-100" style={{ maxWidth: '400px' }}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
          alt="nxt watch logo"
          style={{ width: '130px', marginBottom: '20px' }}
        />
        <p className="fw-medium mb-4 text-start" style={{ fontSize: '16px', lineHeight: '1.6' }}>
          Buy Nxt Watch Premium prepaid plans with <br /> latest super-fast internet speeds!
        </p>
        <button
          type="button"
          className="btn btn-outline-dark fw-bold px-4 py-2 mt-auto"
          style={{ 
            borderColor: '#1e293b', 
            color: '#1e293b',
            borderWidth: '2px',
            borderRadius: '0px',
            fontSize: '14px'
          }}
        >
          GET IT NOW
        </button>
      </div>

      {/* Close Button */}
      <button
        type="button"
        className="btn p-0 border-0 position-absolute"
        onClick={onClose}
        style={{ 
          top: '20px', 
          right: '20px', 
          fontSize: '20px',
          color: '#1e293b',
          background: 'none'
        }}
      >
        <IoMdClose />
      </button>
    </div>
  )
}

export default Banner
