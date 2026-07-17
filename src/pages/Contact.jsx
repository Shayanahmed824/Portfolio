import "../styles/contact.css";

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();

    // Abhi form sirf UI hai.
    // Baad mein EmailJS ya backend yahan connect hoga.
  };

  return (
    <section className="contact-page">

      <div className="container">

        <div className="contact-heading">

          <p className="section-tag">Contact Me</p>

          <h1>Let's Work Together</h1>

          <p>
            Have a project, internship opportunity or idea in mind? Send me a
            message and I will be happy to discuss it with you.
          </p>

        </div>

        <div className="contact-wrapper">

          <div className="contact-info">

            <div className="contact-info-top">

              <span className="contact-number">01</span>

              <div>
                <h2>Get In Touch</h2>

                <p>
                  I'm always interested in new projects, internships and
                  freelance opportunities.
                </p>
              </div>

            </div>

            <div className="contact-details">

              <div className="info-box">

                <div className="info-icon">
                  📧
                </div>

                <div className="info-content">

                  <span>Email</span>

                  <p>shayan@example.com</p>

                </div>

              </div>

              <div className="info-box">

                <div className="info-icon">
                  📱
                </div>

                <div className="info-content">

                  <span>Phone</span>

                  <p>+92 300 1234567</p>

                </div>

              </div>

              <div className="info-box">

                <div className="info-icon">
                  📍
                </div>

                <div className="info-content">

                  <span>Location</span>

                  <p>Karachi, Pakistan</p>

                </div>

              </div>

            </div>

            <div className="contact-availability">

              <span className="contact-status-dot"></span>

              Available for internships and freelance work

            </div>

          </div>

          <form className="contact-form" onSubmit={handleSubmit}>

            <div className="form-heading">

              <span className="contact-number">02</span>

              <div>
                <h2>Send A Message</h2>

                <p>
                  Fill out the form below and share the details of your project.
                </p>
              </div>

            </div>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              autoComplete="name"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              autoComplete="email"
              required
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
            />

            <textarea
              name="message"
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