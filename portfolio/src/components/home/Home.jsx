import React from 'react'
import './home.css'
import Me from '../../assets/me.png'
import CV from '../../assets/cv.pdf'
import HomeSocials from './HomeSocials'
function Home() {
  return (
    <div className="home" id='home'>
      <div className="container home_container">
        <h4>Hello I'm</h4>
        <h1 >Fahad Tahir</h1>
        <h4 className='text-light'>Data Scientist & fullStack web Developer</h4>
        <div className="btns">
          <a href={CV} className="btn" download>Download CV</a>
         
          <a href="#projects" className="btn btn-primary">Let's Talk</a>
        </div>
        <div className="me">
          <img src={Me} alt="Me" />
        </div>
        <a href="#about" className='scroll_down'>Scroll Down</a>
        <HomeSocials />
      </div>
    </div>
  )
}

export default Home