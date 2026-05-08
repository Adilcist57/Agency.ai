import React, { useEffect } from 'react'
import assets from '../assets/assets'

const ThemeToggleBtn = ({ theme, setTheme }) => {

  useEffect(()=>{
    const preferDarkMode = window.matchMedia(('prefers-colors-scheme: dark')).
    matches;
    setTheme(theme || (preferDarkMode ? 'dark' : 'light'))
  },[])

  useEffect(()=>{
    if(theme === 'dark'){
      document.documentElement.classList.add('dark')
    } else{
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('theme',theme)
    },[theme])

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <button onClick={toggleTheme}>
      {theme === 'dark' ? (
        <img 
          src={assets.sun_icon} 
          className='size-8.5 p-1.5 border border-gray-500 rounded-full' 
          alt='light mode'
        />
      ) : (
        <img 
          src={assets.moon_icon} 
          className='size-8.5 p-1.5 border border-gray-500 rounded-full' 
          alt='dark mode'
        />
      )}
    </button>
  )
}

export default ThemeToggleBtn;