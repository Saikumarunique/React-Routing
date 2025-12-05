import React from 'react'
import Navbar from "./Navbar"
import Contact from "./Contact"
import About from "./About"
import Home from "./Home"
import { Route, Routes } from "react-router-dom"

export default function App() {
  return (
    <div>
      <h1>Welcome to the Routing</h1>
      <Navbar />
      <Routes>
        <Route path='/Home' element={<Home />} />
        <Route path='/About' element={<About />} />
        <Route path='/Contact' element={<Contact />} />
      </Routes>
    </div>
  )
}
