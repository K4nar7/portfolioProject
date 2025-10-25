import React from 'react';
import Home from './components/home/Home';
import About from './components/about/About';
import Skills from './components/skills/Skills';
import Projects from './components/projects/Projects';
import Contact from './components/contact/Contact';
import Footer from './components/footer/Footer';
import Nav from './components/nav/Nav';
function App() {
  

  return (
    <>
      <Nav />
     <Home />
     <About />
     <Skills />
     <Projects />
     <Contact />
     <Footer />
    </>
  )
}

export default App
