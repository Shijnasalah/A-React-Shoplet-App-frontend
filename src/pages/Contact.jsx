import { useState } from "react";
export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }
  return (
    <section className="container page-section">
      <div className="page-title">
        <span className="eyebrow">WE'D LOVE TO HEAR FROM YOU</span>
        <h1>Contact Us</h1>
        <p>Have a question? Send us a message.</p>
        </div>
      <div className="contact-layout">
        <div className="contact-details">
          <h2>Get in touch</h2>
          <p>Our team is happy to help with your questions.</p>
          <div>✉<span><b>Email</b><small>support@shopLet.com</small></span></div>
          <div>☎ <span><b>Phone</b><small>+91 98765 43210</small></span></div>
          <div>🏠<span><b>Address</b><small>Kerala, India</small></span></div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>Your name<input required type="text" placeholder="Enter your name" /></label>
          <label>Email address<input required type="email" placeholder="Enter your email" /></label>
          <label>Message<textarea required rows="5" placeholder="How can we help you?" /></label>
          <button className="btn btn-primary" type="submit">Send message</button>
          {submitted && <p className="success-message">Thank you! Your message has been recorded in this demo.</p>}
        </form>
      </div>
    </section>
  );
}
