import React from 'react'
import {Link} from 'react-router-dom'

export default function NavBar() {
  return (
    <nav>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/Weather">Weather</Link>
        </li>
        <li>
            <Link to="/About">About</Link>  
        </li>
        <li>
            <Link to="/Contact">s'authentifier</Link>  
        </li>

      </ul>
    </nav>
  )
}
