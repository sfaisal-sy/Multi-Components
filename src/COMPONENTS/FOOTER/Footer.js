import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <>
    
    <div className='footerdiv'>
        <div className='intro'>
            <p>
                The Salt’n Pepper Restaurants are an example of gracious dinning, outstanding service, extraordinary classic and contemporary cuisine. The restaurants have become the ultimate dinning destinations in Lahore. From family occasions to business dinner and moments of the heart, this place is where unforgettable memories are made.
            </p>
        </div>
        <div className='sitelink'>
            <h3>Site Links</h3>
            <ul>
                <li>Home</li>
                <li>About</li>
                <li>Services</li>
                
            </ul>
        </div>

        <div className='contactus'>
            <h3>Contact us</h3>
            <p>

                Head office Address
                Foodconsults (Pvt) Ltd
                <br />
                23-Usman Block, New GardenTown, Lahore, Pakistan
                Head office number
                <br />
                +92 42 358 509 31
                <br />
                +92 42 358 509 30
                <br />
                Email Address
                snpfood@brain.net.pk
                <br />
                Free delivery number
                <br />
                +92 42 111 100 678
                <br />
                +92 03 111 444 610
            </p>
        </div>

    </div>
    
    </>
  )
}

export default Footer
