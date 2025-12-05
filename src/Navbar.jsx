import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <div>
      {/* <h1>Welcome Saikumar</h1> */}
      <nav>
        <ul>
          <li><Link to="/Home">Home</Link></li>
          <li><Link to="/Contact">Contact</Link></li>
          <li><Link to="/About">About</Link></li>
        </ul>
      </nav>
    </div>
  )
}