import React from 'react'

const ThemeAndVideoContext = React.createContext({
  isDarkTheme: false,
  toggleTheme: () => {},
  savedVideos: [],
  addVideo: () => {},
  removeVideo: () => {},
  activeTab: 'HOME',
  changeTab: () => {},
})

export default ThemeAndVideoContext
