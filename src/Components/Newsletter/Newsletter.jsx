import React from 'react'
import './Newsletter.css'

const Newsletter = () => {
  return (
    <div>
        <div className="newsletter">
            <h1>Get Exclusive Offer on your E-mail</h1>
            <p>Subscribe to our  newsletter amd stay updated</p>
            <div>
                <input type="email"  placeholder='Your E-mail'/>
                <button>Subscribe</button>
            </div>
        </div>
    </div>
  )
}

export default Newsletter
