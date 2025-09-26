import React from 'react'
import  "./pages.css"

const Contact = () => {
  return (
    <>
     <section className="contact">
      <div className="contact-container">
        <h1>Anand Mobile Shop</h1>
        <p>
          Have questions? We'd love to hear from you. Fill out the form or
          contact us directly.
        </p>

        <div className="contact-info">
          <div>
            <h3>📍 Address</h3>
            <p>123 Main Street, Dindigul,Tamilnadu, India</p>
          </div>
          <div>
            <h3>📞 Phone</h3>
            <p>+91 9360206400</p>
          </div>
          <div>
            <h3>✉️ Email</h3>
            <p>support@anandmobiles.com</p>
          </div>
        </div>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
    </>
  )
}

export default Contact