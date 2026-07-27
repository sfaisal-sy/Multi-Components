import React from 'react'
import './Navbar.css'
import logo from './logo.svg'
const Navbar = () => {
  return (
    
        <>
            <nav>
                <img src={logo} className='logo' alt='logo' />
                <ul className='pages'>
                    <li><a href='Home'>Home</a></li>
                    <li><a href='./About.js'>About</a></li>
                    <li><a href='Services'>Serices</a></li>
                </ul>
                    <button type='button'>Login / Register</button>
            </nav>
            <hr />


        </>

  )
}

export default Navbar
