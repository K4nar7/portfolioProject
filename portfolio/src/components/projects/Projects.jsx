import React from 'react'
import './projects.css'
import Img1 from '../../assets/image.png'
import Img2 from '../../assets/portfolio2.jpg'
import Img3 from '../../assets/portfolio3.jpg'
import Img4 from '../../assets/portfolio4.jpg'
import Img5 from '../../assets/portfolio5.png'
import Img6 from '../../assets/portfolio6.jpg'
const protfolioData = [{
  id: 1,
  icon: Img1,
  title: 'Project 1',
  github:'https://github.com/K4nar7/E-commerce',demo:'https://lupinus.vercel.app/'
}, 
//   id: 2,
//   icon: Img2,
//   title: 'Project 2',
//   github:'https://github.com/yourusername/css-project',demo:'https://yourusername.github.io/css-project'
// }, {
//   id: 3,
//   icon: Img3,
//   title: 'Project 3',
//   github:'https://github.com/yourusername/css-projec',demo:'https://yourusername.github.io/css-project'
// }, {
//   id: 4,
//   icon: Img4,
//   title: 'Project 4',
//   github:'https://github.com/yourusername/css-project',demo:'https://yourusername.github.io/css-project'
// }, {
//   id: 5,
//   icon: Img5,
//   title: 'Project 5',
//   github:'https://github.com/yourusername/css-projec',demo:'https://yourusername.github.io/css-project'
// }, {
//   id: 6,
//   icon: Img6,
//   title: 'Project 6',
//   github:'https://github.com/yourusername/css-projec',demo:'https://yourusername.github.io/css-project'
];
function Projects() {
  return (
    <section className="projects" id='projects'>
      <div className="top_section">
        <h5>My Recent Work</h5>
        <h2>Portfolio</h2>
      </div>
      <div className="container projects_container">
        {protfolioData.map(({id, icon, title, github, demo}) => (
          <article key={id} className="portifolio_item">
          <div className="portifolio_item_img">
            <img src={icon} alt="" />
          </div>
          <h3>{title}</h3>
          <div className="portfolio_item_btns">

            <a href={github} className='btn btn-primary'>GitHub</a>
            <a href={demo} className='btn'>Live Demo</a>
          </div>
        </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
