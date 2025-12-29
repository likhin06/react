function Contact() {
  return (
    <div className="container">
      <h2>Contact Information</h2>

      <p>📞 Phone: +91 98765 43210</p>
      <p>📧 Email: support@techgrow.com</p>
      <p>📍 Bangalore, India</p>

      <h3>Send Us a Message</h3>
      <form className="contact-form">
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <input type="text" placeholder="Subject" />
        <textarea placeholder="Message"></textarea>
        <button>Send Message</button>
      </form>
    </div>
  );
}

export default Contact;
