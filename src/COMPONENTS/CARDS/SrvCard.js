import React from 'react'
import './SrvCard.css'
import cardImg from './IMAGES-CARD/simg.webp'
import Orderbtn from '../BUTTON/Orderbtn'

const Scard = () => {
  return (
    <>
    
        <div className='card'>

        <img src={cardImg} className='imgcard' alt='img' />
        <p>Our Signature Soups</p>
        <Orderbtn />
        </div>
    
    
    
    </>
  )
}

export default Scard
