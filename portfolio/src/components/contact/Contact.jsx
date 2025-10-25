import React, { useRef } from 'react';
import './contact.css'
import {MdOutlineEmail} from 'react-icons/md'

import {BsWhatsapp} from 'react-icons/bs'

import emailjs from '@emailjs/browser';



const contactData = [
  {
    id: 1,
    icon: <MdOutlineEmail />,
    title: 'Email',
    info: 'fahad.busdev@gmail.com',
    link: 'mailto:fahad.busdev@gmail.com'
  },
 
  {
    id: 2,
    icon: <BsWhatsapp />,
    title: 'WhatsApp',
    info: '+1234567890',
    link: 'https://wa.me/1234567890' 
  }
]
function Contact() {
  
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_dmhh4k7', 'template_pv5buhk', form.current, {
        publicKey: 'WRn_K6fW2x5e-zAIl',
      })
     
  };
  return (
    <section className="contact" id="contact">
      <div className="top_section">
        <h5>Get In Touch</h5>
        <h2>Contact Me</h2>
      </div>
      <div className="container contact_container">
        <div className="contact_options ">
          {contactData.map(({id, icon, title, info, link}) => (
            <article key={id} className="contact_option">
              {icon}
              <h4>{title}</h4>
              <h5>{info}</h5>
              <a href={link} target='_blank' >Send a message</a>
            </article>
          ))}
        </div>
        <form ref={form} onSubmit={sendEmail} action="">
          <input type="text" placeholder='Your Name' name='name'/>
          <input type="email" placeholder='Your Email' name='email'/>
          <textarea name="message" id="" rows={10}
          placeholder='Enter your message'></textarea>
          <button className='btn btn-primary'>Send Message</button>
        </form>
      </div>
    </section>
  )
}

export default Contact