import Hero from "../components/Hero";
import "../styles/home.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>

      <Hero />

      {/* ================= ABOUT PREVIEW ================= */}

      <section className="home-about">

        <div className="container">

          <p className="section-tag">About Me</p>

          <h2>Passionate Full Stack Developer</h2>

          <p className="about-text">
            Hello! I'm <strong>Shayan Ahmed</strong>, a BSCS student from
            Karachi who enjoys creating modern, responsive and interactive
            websites and applications.
          </p>

          <p className="about-text">
            I specialize in React, Flutter, ASP.NET Core MVC, C#, SQL Server,
            JavaScript and modern frontend design. I enjoy turning ideas into
            beautiful and functional applications.
          </p>

          <div className="about-cards">

            <div className="mini-card">
              <h3>10+</h3>
              <p>Projects Completed</p>
            </div>

            <div className="mini-card">
              <h3>6+</h3>
              <p>Technologies</p>
            </div>

            <div className="mini-card">
              <h3>2+</h3>
              <p>Years Learning</p>
            </div>

          </div>

        </div>

      </section>

      {/* ================= SKILLS ================= */}

      <section className="home-skills">

        <div className="container">

          <p className="section-tag">My Skills</p>

          <h2>Technologies I Use</h2>

          <div className="skills-grid">

            <div className="skill-box">⚛ React</div>

            <div className="skill-box">🎯 JavaScript</div>

            <div className="skill-box">💙 Flutter</div>

            <div className="skill-box">🟣 C#</div>

            <div className="skill-box">🖥 ASP.NET Core</div>

            <div className="skill-box">🗄 SQL Server</div>

            <div className="skill-box">🎨 HTML / CSS</div>

            <div className="skill-box">📱 Responsive Design</div>

          </div>

        </div>

      </section>

      {/* ================= FEATURED PROJECTS ================= */}

      <section className="featured-projects">

        <div className="container">

          <p className="section-tag">Projects</p>

          <h2>Featured Work</h2>

          <div className="project-grid">

            <div className="project-card">

              <div className="project-image"></div>

              <h3>Expense Tracker</h3>

              <p>
                Flutter application for managing income and expenses with
                beautiful charts.
              </p>

            </div>

            <div className="project-card">

              <div className="project-image"></div>

              <h3>Shoe Store</h3>

              <p>
                Modern ASP.NET Core MVC e-commerce website with SQL Server.
              </p>

            </div>

            <div className="project-card">

              <div className="project-image"></div>

              <h3>React Portfolio</h3>

              <p>
                Responsive portfolio with animations and premium UI.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ================= WHY CHOOSE ME ================= */}

      <section className="why-me">

        <div className="container">

          <h2>Why Choose Me?</h2>

          <div className="why-grid">

            <div className="why-card">

              <h3>⚡ Fast</h3>

              <p>
                Optimized websites with excellent performance.
              </p>

            </div>

            <div className="why-card">

              <h3>🎨 Modern UI</h3>

              <p>
                Beautiful interfaces with smooth user experience.
              </p>

            </div>

            <div className="why-card">

              <h3>📱 Responsive</h3>

              <p>
                Looks perfect on desktop, tablet and mobile.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ================= CTA ================= */}

      <section className="cta">

        <h2>Let's Build Something Amazing Together 🚀</h2>

        <p>
          I'm always excited to work on new ideas and challenging projects.
        </p>

<Link to="/contact" className="btn btn-primary">
  Contact Me
</Link>

      </section>

    </>
  );
}

export default Home;