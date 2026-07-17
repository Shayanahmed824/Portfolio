import { Link } from "react-router-dom";
import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-glow hero-glow-1"></div>
      <div className="hero-glow hero-glow-2"></div>

      <div className="hero-content">

        <div className="hero-left">

          <p className="hero-tag">👋 Hello, I'm</p>

          <h1>
            Shayan <span>Ahmed</span>
          </h1>

          <h2>Full Stack Developer</h2>

          <p className="hero-description">
            I build modern, responsive and scalable web & mobile
            applications using React, Flutter, ASP.NET Core MVC and SQL Server.
          </p>

          <div className="hero-buttons">

            <a href="/cv.pdf" className="btn btn-primary">
              Download CV
            </a>

            <Link to="/contact" className="btn btn-outline">
              Contact Me
            </Link>

          </div>

        </div>

<div className="hero-right">

  <div className="code-card">

    <span className="code-blue">const</span> developer = {"{"}<br />

    &nbsp;&nbsp;name: <span className="code-green">"Shayan Ahmed"</span>,<br />

    &nbsp;&nbsp;role: <span className="code-green">"Full Stack Developer"</span>,<br />

    &nbsp;&nbsp;location: <span className="code-green">"Karachi, Pakistan"</span>,<br />

    &nbsp;&nbsp;skills: [<br />
    &nbsp;&nbsp;&nbsp;&nbsp;"React",<br />
    &nbsp;&nbsp;&nbsp;&nbsp;"Flutter",<br />
    &nbsp;&nbsp;&nbsp;&nbsp;"ASP.NET Core",<br />
    &nbsp;&nbsp;&nbsp;&nbsp;"SQL Server"<br />
    &nbsp;&nbsp;]<br />

    {"}"};

  </div>

</div>

      </div>

      <div className="scroll-indicator">
        <span>Scroll Down</span>
        <div className="arrow">↓</div>
      </div>

    </section>
  );
}

export default Hero;