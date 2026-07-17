import "../styles/about.css";

function About() {
  return (
    <section className="about-page">

      <div className="container">

        <div className="about-heading">

          <p className="section-tag">About Me</p>

          <h1>Get To Know Me</h1>

          <p>
            A little about my journey, the technologies I use and the kind of
            applications I enjoy building.
          </p>

        </div>

        <div className="about-grid">

          <div className="about-card">

            <div className="about-card-top">

              <span className="about-number">01</span>

              <h2>Who I Am</h2>

            </div>

            <p>
              I'm <span>Shayan Ahmed</span>, a BSCS student and aspiring Full
              Stack Developer with a passion for building modern, responsive
              and scalable web and mobile applications. I enjoy transforming
              ideas into real-world solutions by creating clean, user-friendly
              and visually appealing interfaces.
            </p>

            <p>
              My primary technologies include React, Flutter, ASP.NET Core MVC,
              JavaScript, C# and SQL Server. I enjoy working on both frontend
              and backend development, focusing on writing clean, maintainable
              code and developing applications that deliver a smooth and
              efficient user experience.
            </p>

            <p>
              I'm always eager to learn new technologies, improve my
              programming skills and explore modern development practices.
              Every project I build helps me grow as a developer and brings me
              one step closer to becoming a skilled Full Stack Developer
              capable of building high-quality software.
            </p>

            <div className="about-highlights">

              <span>Frontend Development</span>

              <span>Backend Development</span>

              <span>Mobile Applications</span>

              <span>Responsive Design</span>

            </div>

          </div>

          <div className="stats">

            <div className="stat-box">

              <span className="stat-number">01</span>

              <h2>10+</h2>

              <p>Projects Completed</p>

            </div>

            <div className="stat-box">

              <span className="stat-number">02</span>

              <h2>6+</h2>

              <p>Technologies</p>

            </div>

            <div className="stat-box">

              <span className="stat-number">03</span>

              <h2>2+</h2>

              <p>Years Learning</p>

            </div>

            <div className="stat-box">

              <span className="stat-number">04</span>

              <h2>100%</h2>

              <p>Passion</p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;