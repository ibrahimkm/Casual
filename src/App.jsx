import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Course from './Course.jsx'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
function App() {

  return (
    <>
      <Navbar />
      <Course ></Course>
      <Footer />
    </>
  )
}

export default App
