import React from 'react'
import './about.css'
import { FaAward } from 'react-icons/fa'
import { FiUsers } from 'react-icons/fi'
import {VscFolderLibrary} from 'react-icons/vsc' 
import IMageMe from '../../assets/me-about.jpg'
function About() {
  return (
    <section className="about" id="about">
      <div className="top_section">
        <h5>Get To Know</h5>
        <h2>About Me</h2>
      </div>
      <div className="container about_container">
        <div className="about_me">
          <div className="about_me_image">
            <img src={IMageMe} alt="About Me" />
          </div>
          
        </div>
        <div className="about_content">
        <div className="about_cards">
         <div className="about_card">
           <div className="about_icon">
            <FaAward />
            <h5>Experience</h5>
            <small>Fresh Graduate</small>
          </div>
         </div>
           <div className="about_card">
          <div className="about_icon">
            <VscFolderLibrary />
            <h5>Projects</h5>
            <small>5+ Completed</small>
          </div>
        </div>
      </div>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo nesciunt nulla beatae atque assumenda quis odio. Sit voluptatibus eos deleniti dicta eaque error eum obcaecati, iusto corporis! Cupiditate, non? Quibusdam alias fugiat at cumque sunt quam, cum praesentium repellendus voluptates eveniet nostrum quae, enim iste eaque unde eos, est nisi!</p>
      <a href="#contact" className='btn btn-primary'>Let's Talk </a>
          </div>
      </div>
      
      
      
    
    </section>
  )
}

export default About