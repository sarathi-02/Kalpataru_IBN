import React from "react";
import "./Contact.css";

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-header">
        <h2>Contact Us</h2>
        <p>We’d love to hear from you! Reach out for queries, collaborations, or just to say hello.</p>
      </div>

      <div className="contact-container">
        {/* Left side: form */}
        <div className="contact-form">
          <form>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit" className="btn">Send Message</button>
          </form>
        </div>

        {/* Right side: info */}
        <div className="contact-info">
          <h3>Get in Touch</h3>
          <p><strong>Email:</strong> info@kalpataru.com</p>
          <p><strong>Phone:</strong> +91 98765 43210</p>
          <p><strong>Address:</strong> Sri Krishna, First Floor,
Old no 19, new no. 23, Dhanasekharan street,
Kodambakkam., Chennai</p>

          <div className="social-links">
            <a href="#">🌐 </a>
            <a href="#">📘 </a>
            <a href="#">🐦</a>
            <a href="#">📸 </a>
          </div>
        </div>
      </div>
    </section>
  );
}
