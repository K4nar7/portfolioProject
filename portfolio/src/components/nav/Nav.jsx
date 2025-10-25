import React from 'react'
import { useState } from 'react'
import './nav.css'
import {IoHomeOutline} from 'react-icons/io5'
import {LuUserRound} from 'react-icons/lu'
import {BiBook} from 'react-icons/bi'
import {RiServiceLine} from 'react-icons/ri'
import {BiMessageSquareDetail} from 'react-icons/bi'
export default function Nav() {
  const [activeLink, setActiveLink] = useState('#');



  return (
    <nav>

          <a href="#home" className={activeLink === '#home' ? 'active' : ''} onClick={() => setActiveLink('#home')}>
            <IoHomeOutline />
          </a>


          <a href="#about" className={activeLink === '#about' ? 'active' : ''} onClick={() => setActiveLink('#about')}>
            <LuUserRound />
          </a>
    

          <a href="#skills" className={activeLink === '#skills' ? 'active' : ''} onClick={() => setActiveLink('#skills')}>
            <BiBook />
          </a>


          <a href="#projects" className={activeLink === '#projects' ? 'active' : ''} onClick={() => setActiveLink('#projects')}>
            <RiServiceLine />
          </a>


          <a href="#contact" className={activeLink === '#contact' ? 'active' : ''} onClick={() => setActiveLink('#contact')}>
            <BiMessageSquareDetail />
          </a>
      
     
    </nav>
  )
}
