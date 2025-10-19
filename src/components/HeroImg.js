import './HeroImg.css'

import React, { Link } from 'react-router-dom'
import IntroImg from '../Images/intro-bg.jpg'

const HeroImg = () => {
  return (
    <div className='hero'>
    <div className='mask'>
        <img className='into-img' src= {IntroImg} />
    </div>
    <div className='content'>
        <p>HI, I'M A Flutter Developer.</p>
        <h1>Flutter Developer.</h1>
        <div>
            <a href="https://drive.google.com/file/d/1P8RXqJXDjX6HHlVTT_jpsIMk1HmXXQaT/view?usp=sharing" className="btn">My_CV</a>
       
            <Link to="/contact" className="btn btn-light">Contact</Link>
        </div>
    </div>
      
    </div>
  )
}

export default HeroImg
