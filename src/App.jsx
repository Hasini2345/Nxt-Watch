import { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import ThemeAndVideoContext from './context/ThemeAndVideoContext'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Home from './pages/Home'
import Trending from './pages/Trending'
import Gaming from './pages/Gaming'
import SavedVideos from './pages/SavedVideos'
import VideoDetail from './pages/VideoDetail'
import NotFound from './pages/NotFound'

function App() {
  const [isDarkTheme, setIsDarkTheme] = useState(() => {
    return localStorage.getItem('theme') === 'dark'
  })
  
  const [savedVideos, setSavedVideos] = useState(() => {
    const saved = localStorage.getItem('saved_videos')
    return saved ? JSON.parse(saved) : []
  })
  
  const [activeTab, setActiveTab] = useState('HOME')

  useEffect(() => {
    if (isDarkTheme) {
      document.body.classList.add('dark-theme')
    } else {
      document.body.classList.remove('dark-theme')
    }
    localStorage.setItem('theme', isDarkTheme ? 'dark' : 'light')
  }, [isDarkTheme])

  const toggleTheme = () => {
    setIsDarkTheme(prev => !prev)
  }

  const addVideo = video => {
    setSavedVideos(prev => {
      const exists = prev.find(v => v.id === video.id)
      if (exists) return prev
      const updated = [...prev, video]
      localStorage.setItem('saved_videos', JSON.stringify(updated))
      return updated
    })
  }

  const removeVideo = id => {
    setSavedVideos(prev => {
      const updated = prev.filter(v => v.id !== id)
      localStorage.setItem('saved_videos', JSON.stringify(updated))
      return updated
    })
  }

  const changeTab = tab => {
    setActiveTab(tab)
  }

  return (
    <ThemeAndVideoContext.Provider
      value={{
        isDarkTheme,
        toggleTheme,
        savedVideos,
        addVideo,
        removeVideo,
        activeTab,
        changeTab,
      }}
    >
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/trending" element={<ProtectedRoute><Trending /></ProtectedRoute>} />
        <Route path="/gaming" element={<ProtectedRoute><Gaming /></ProtectedRoute>} />
        <Route path="/saved-videos" element={<ProtectedRoute><SavedVideos /></ProtectedRoute>} />
        <Route path="/videos/:id" element={<ProtectedRoute><VideoDetail /></ProtectedRoute>} />
        <Route path="/not-found" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/not-found" replace />} />
      </Routes>
    </ThemeAndVideoContext.Provider>
  )
}

export default App
