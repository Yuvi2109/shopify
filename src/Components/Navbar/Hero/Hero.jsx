import React from 'react'
import './Hero.css'

const Hero = () => {
  return (
    <>
      <div className="hero">
        <div className="hero-left">
          <h2>Best Deal! Best Price! Best Quality!</h2>
          <div className="hand-hand-icdcdcon">
            <img src="" alt="" />
            {/* <p>New</p> */}
          </div>
          <p>New Collection</p>
          <p>For Everyone</p>
        </div>
        <div className="hero-latest-btn">
          <div>Latest Collection---</div>
          <img src="" alt="" />
        </div>
        <div className="hero-right">
          <img src="https://www.bringitonline.in/uploads/2/2/4/5/22456530/male-model-shoot-ecommerce-male-model-portfolio-shoot-bringitonline-in-4_orig.jpg" alt=""  style={{height:"200px"}}/>
        </div>
      </div>
    </>
  )
}

export default Hero
