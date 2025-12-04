import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <div>
      <h1>Welcome Saikumar</h1>
      <nav>
        <ul>
          <li><Link to="/home">Home</Link></li>
            <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>
    </div>
  )
}
