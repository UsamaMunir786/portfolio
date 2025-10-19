import './Footer.css'

import {FaHome, FaMailBulk, FaPhone, FaTwitter, FaLinkedin} from 'react-icons/fa'

const Footer = () => {
  return (
    <div className='footer'>
    <div className='footer-container'>
       <div className='left'>
        <div className='location'>
            <FaHome size={20} style={{color:'white', marginRight: '1rem'}} />
        
        <div>
          <p> Housing Society</p><p>Lahore.</p>
        </div>
        </div>
        <div className='phone'>
           <h4>
            <FaPhone size={20} style={{color:'white', marginRight: '1rem'}} />
            03064203068
            </h4>
        </div>
        <div className='email'>
           <h4>
            <FaMailBulk size={20} style={{color:'white', marginRight: '1rem'}} />
            web74165@gmail.com
            </h4>
        </div>

       </div> 
    
    <div className='right'>
      <h4>About my work</h4>
      <p>
      I design and develop full-functional mobile applications using Flutter with Firebase as the backend.
      My focus is on creating clean UI designs, smooth user experiences, and reliable app performance..</p>
      <div className='social'>

      <FaLinkedin
       size={30} style={{color:'white', marginRight: '1.5rem'}} 
      />
      <FaMailBulk
       size={30} style={{color:'white', marginRight: '1.5rem'}} 
       />
      <FaTwitter 
      size={30} style={{color:'white', marginRight: '1rem'}}
       />
      
      </div>
    </div> 
    </div>
    </div>
      
    
  )
}

export default Footer
