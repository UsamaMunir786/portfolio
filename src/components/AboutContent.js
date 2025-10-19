import { Link } from 'react-router-dom'
import './AboutContent.css'

import react2 from '../Images/react2.webp'
import flutter from '../Images/flutter.jpeg'



const AboutContent = () => {
  return (
    <div className='about'>
    <div className='left'>
        <h1>Who am i</h1>
        <p>Hello, I'm usama <br/>I'm a Flutter Developer specializing in building beautiful, responsive, and secure mobile apps with Firebase as the backend.
           I also develop modern, responsive React websites that deliver great user experiences.</p>
        <Link href='/contact'>
            <button className='btn'>Contact</button>
        </Link>
    </div>
    <div
    className='right'>
        <div className='img-container'>
            <div className='img-stack top'>
                <img src={flutter} className='img'/>
            </div>
            <div className='img-stack bottom'>
                <img src={react2} className='img'/>
            </div>
        </div>
    </div>
      
    </div>
  )
}

export default AboutContent
