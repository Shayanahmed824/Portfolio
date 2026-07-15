import "../styles/contact.css";

function Contact() {
  return (
    <section className="contact-page">
      <div className="container">
        <p className="section-tag">Contact Me</p>

        <h1>Let's Work Together</h1>

        <div className="contact-wrapper">
          <div className="contact-info">
            <h2>Get In Touch</h2>

            <p>
              I'm always interested in new projects, internships and
              freelance opportunities.
            </p>

            <div className="info-box">
              📧 <span>shayan@example.com</span>
            </div>

            <div className="info-box">
              📱 <span>+92 300 1234567</span>
            </div>

            <div className="info-box">
              📍 <span>Karachi, Pakistan</span>
            </div>
          </div>

          <form className="contact-form">
            <input
              type="text"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              placeholder="Your Email"
              required
            />

            <input
              type="text"
              placeholder="Subject"
              required
            />

            <textarea
              rows="6"
              placeholder="Your Message"
              required
            ></textarea>

            <button type="submit">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;