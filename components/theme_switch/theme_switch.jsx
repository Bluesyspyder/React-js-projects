import React, { useEffect } from 'react'
import useLocalStorage from './localstorage';
import './theme.css'


function ThemeSwitch() {

  const [theme, setTheme] = useLocalStorage('theme', 'dark');

  function handletoggle() {
    setTheme(theme === 'light' ? 'dark' : 'light');
  }

  return (
    <div className='flex flex-col justify-around items-center h-screen w-screen font-bold text-5xl' data-theme={theme}>
      <div className=''>
        <p className='mb-10 ml-10'>Hello world!</p>
        <button onClick={handletoggle} className='p-4 rounded-2xl'>
          Change Theme
        </button>
      </div>
    </div>
  )
}

export default ThemeSwitch;
