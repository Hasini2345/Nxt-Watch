import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AiFillHome } from 'react-icons/ai'
import { HiFire } from 'react-icons/hi'
import { IoGameController } from 'react-icons/io5'
import { CgPlayListAdd } from 'react-icons/cg'
import ThemeAndVideoContext from '../../context/ThemeAndVideoContext'

const Sidebar = () => {
  const { isDarkTheme, activeTab, changeTab } = useContext(ThemeAndVideoContext)

  const getNavClass = tab => {
    return activeTab === tab ? 'nav-item active' : 'nav-item'
  }

  const textColor = isDarkTheme ? '#f1f5f9' : '#1e293b'
  const socialHeadingColor = isDarkTheme ? '#ffffff' : '#181818'

  return (
    <div className="sidebar-container d-flex flex-column justify-content-between h-100">
      {/* Navigation Menus */}
      <div className="d-flex flex-column w-100">
        <Link to="/" onClick={() => changeTab('HOME')}>
          <div className={getNavClass('HOME')}>
            <AiFillHome size={20} />
            <span>Home</span>
          </div>
        </Link>
        <Link to="/trending" onClick={() => changeTab('TRENDING')}>
          <div className={getNavClass('TRENDING')}>
            <HiFire size={20} />
            <span>Trending</span>
          </div>
        </Link>
        <Link to="/gaming" onClick={() => changeTab('GAMING')}>
          <div className={getNavClass('GAMING')}>
            <IoGameController size={20} />
            <span>Gaming</span>
          </div>
        </Link>
        <Link to="/saved-videos" onClick={() => changeTab('SAVED_VIDEOS')}>
          <div className={getNavClass('SAVED_VIDEOS')}>
            <CgPlayListAdd size={22} />
            <span>Saved videos</span>
          </div>
        </Link>
      </div>

      {/* Footer Contact Us Section */}
      <div className="px-4 pb-4">
        <p className="fw-bold mb-3" style={{ color: socialHeadingColor, fontSize: '16px' }}>
          CONTACT US
        </p>
        <div className="d-flex align-items-center gap-3 mb-3">
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-img.png"
            alt="facebook logo"
            style={{ width: '28px', height: '28px' }}
          />
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-img.png"
            alt="twitter logo"
            style={{ width: '28px', height: '28px' }}
          />
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-img.png"
            alt="linked in logo"
            style={{ width: '28px', height: '28px' }}
          />
        </div>
        <p style={{ color: isDarkTheme ? '#94a3b8' : '#475569', fontSize: '14px', lineHeight: '1.5' }}>
          Enjoy! Now to see your channels and recommendations!
        </p>
      </div>
    </div>
  )
}

export default Sidebar
