import React from 'react'
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import Home from './Home';
function HomeSocials() {
  return (
    <div className='home_socials'>
        <a href="https://www.linkedin.com/in/fahad-abdelhalim-tahir" target='_blank'><FaLinkedin /></a>
        <a href="https://github.com/K4nar7" target='_blank'><FaGithub /></a>
        <a href="https://www.instagram.com/_fh71" target='_blank'><FaInstagram/></a>
    </div>
  )
}

export default HomeSocials