import React from 'react'
import User from './User'
import State from './hooks/state'
import Form from './hooks/form'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './pages/Navbar'
import About from './pages/About'
import Service from './pages/Service'
import Contact from './pages/Contact'

const App = () => {
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>}></Route>
      <Route path="/About" element={<About/>}></Route>
      <Route path="/Service" element={<Service/>}></Route>
      <Route path="/Contact" element={<Contact/>}></Route>

    </Routes>
    </>
  )
}

export default App
