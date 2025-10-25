import React from 'react'
import './skills.css'
import CSS from '../../assets/css3.svg'
import EXpress from '../../assets/expressjs.svg'
import Figma from '../../assets/figma.svg'
import Javascript from '../../assets/javascript.svg'
import NodeJs from '../../assets/nodejs.svg'
import ReactJs from '../../assets/react.svg'

import Tailwind from '../../assets/tailwindcss.svg'

const skillsData = [{
  id: 1,
  icon: CSS,
  title: 'CSS',
  description: 'User Interface'
}, {
  id: 2,
  icon: Javascript,
  title: 'JavaScript',
  description: 'Programming Language'
}, {
  id: 3,
  icon: ReactJs,
  title: 'React',
  description: 'Frontend Library'
}, {
  id: 4,
  icon: NodeJs,
  title: 'Node.js',
  description: 'Backend Runtime'
}, {
  id: 5,
  icon: EXpress,
  title: 'Express.js',
  description: 'Web Framework'
}, {
  id: 6,
  icon: Figma,
  title: 'Figma',
  description: 'Design Tool'
}, {
  id: 7,
  icon: Tailwind,
  title: 'Tailwind CSS',
  description: 'Utility-First CSS Framework'
}];
function Skills() {
  return (
    <section className='skills' id='skills'>
      <div className="top_section">
        <h5>What Skills I Have</h5>
        <h2>My Exprience</h2>
      </div>
      <div className="container container_skills">
        {skillsData.map(({id, icon, title, description }) => (

        <article className='card_skill' key={id}>
          <div className="icon">
            <img src={icon} alt="" />
          </div>
          <div className="content">
            <h4>{title}</h4>
            <p className='text-light'>{description}</p>
          </div>
        </article>))
        }
      </div>
    </section>
  )
}

export default Skills