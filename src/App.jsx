import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

import Header from './components/Header/Header.jsx'
import Sidebar from './components/Sidebar/Sidebar.jsx'

function App() {
  return (  
    <div className='app'>

      <Header />

      <div className='app-layout'>
        <Sidebar />

        <main className='main-content'>
          <h1>Dashboard</h1>
          <p>Welcome to Food Management System</p>
          <p className='testLine'>Ok it Working in git code line</p>
        </main>
      </div>
    </div>
  )
}

export default App;
