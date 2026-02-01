import React, { useRef } from "react";
import "./Contact.css";
import { MdEmail, MdLocationOn } from "react-icons/md";
import { BsLinkedin, BsWhatsapp, BsPhone } from "react-icons/bs";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const form = useRef(); // Step 2: create a reference for the form

  const sendEmail = (e) => {
    e.preventDefault(); // prevent default page reload

    emailjs
      .sendForm(
        "service_a8892hc",   
        "template_9ye3fn3",  
        form.current,
        "giFl31_VfA4bmhODz"    
      )
      .then(
        (result) => {
          alert("Message sent successfully!");
          form.current.reset(); // clear the form
        },
        (error) => {
          alert("Failed to send message. Try again.");
          console.log(error.text);
        }
      );
  };

  return (
    <section id="contact">
      <h5>Get In Touch</h5>
      <h2>Contact Me</h2>

      <div className="container contact_container">
        {/* ===== Contact Options ===== */}
        <div className="contact_options">
          <article className="contact_option">
            <MdEmail className="contact_icon" />
            <h4>Email</h4>
            <h5>ranashilpa022@gmail.com</h5>
            <a href="mailto:ranashilpa022@gmail.com" target="_blank" rel="noreferrer">
              Send a message
            </a>
          </article>

          <article className="contact_option">
            <BsPhone className="contact_icon" />
            <h4>Phone</h4>
            <h5>+91 7879448719</h5>
            <a href="tel:+917879448719">
              Call now
            </a>
          </article>

          <article className="contact_option">
            <BsLinkedin className="contact_icon" />
            <h4>LinkedIn</h4>
            <h5>Shilpa Rana</h5>
            <a href="https://www.linkedin.com/in/shilpa-rana-6165082a2/" target="_blank" rel="noreferrer">
              Connect
            </a>
          </article>          
        </div>

        {/* ===== Contact Form ===== */}
        <form ref={form} onSubmit={sendEmail} className="contact_form">
          <input type="text" name="name" placeholder="Your Full Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <textarea
            name="message"
            rows="6"
            placeholder="Your Message"
            required
          ></textarea>
          <button type="submit" className="btn btn-primary">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
