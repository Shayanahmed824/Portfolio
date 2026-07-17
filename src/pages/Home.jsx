import Hero from "../components/Hero";
import { Link } from "react-router-dom";
import "../styles/home.css";

function Home() {
  return (
    <>

      {/* ================= HERO ================= */}

      <Hero />

      {/* ================= FEATURED PROJECTS ================= */}

      <section className="featured-projects">

        <div className="container">

          <div className="section-heading">

            <p className="section-tag">Featured Projects</p>

            <h2>Some Things I Have Built</h2>

            <p className="section-description">
              A selection of web and mobile applications I have created while
              improving my development, design and problem-solving skills.
            </p>

          </div>

          <div className="project-grid">

            <article className="project-card">

              <div className="project-top">

                <span className="project-number">01</span>

                <span className="project-category">
                  Mobile Application
                </span>

              </div>

              <div className="project-icon">
                📊
              </div>

              <h3>Expense Tracker</h3>

              <p>
                A modern Flutter application for managing income, expenses and
                financial activity through a clean and responsive interface.
              </p>

              <div className="project-technologies">

                <span>Flutter</span>

                <span>Dart</span>

                <span>Firebase</span>

              </div>

            </article>

            <article className="project-card">

              <div className="project-top">

                <span className="project-number">02</span>

                <span className="project-category">
                  Web Application
                </span>

              </div>

              <div className="project-icon">
                👟
              </div>

              <h3>Shoe Store</h3>

              <p>
                An ASP.NET Core MVC e-commerce website with product management,
                categories, database integration and a responsive storefront.
              </p>

              <div className="project-technologies">

                <span>ASP.NET Core</span>

                <span>C#</span>

                <span>SQL Server</span>

              </div>

            </article>

            <article className="project-card">

              <div className="project-top">

                <span className="project-number">03</span>

                <span className="project-category">
                  Frontend Project
                </span>

              </div>

              <div className="project-icon">
                💻
              </div>

              <h3>React Portfolio</h3>

              <p>
                A responsive personal portfolio website featuring modern
                layouts, reusable components, smooth interactions and routing.
              </p>

              <div className="project-technologies">

                <span>React</span>

                <span>JavaScript</span>

                <span>CSS</span>

              </div>

            </article>

          </div>

          <div className="section-action">

            <Link to="/projects" className="btn btn-outline">
              View All Projects
            </Link>

          </div>

        </div>

      </section>

      {/* ================= SKILLS ================= */}

      <section className="home-skills">

        <div className="container">

          <div className="section-heading">

            <p className="section-tag">My Skills</p>

            <h2>Technologies I Work With</h2>

            <p className="section-description">
              I use modern technologies to build responsive websites,
              full-stack applications and cross-platform mobile experiences.
            </p>

          </div>

          <div className="skills-grid">

            <div className="skill-box">

              <div className="skill-icon">
                ⚛
              </div>

              <div className="skill-content">

                <h3>React</h3>

                <p>Frontend Library</p>

              </div>

            </div>

            <div className="skill-box">

              <div className="skill-icon">
                JS
              </div>

              <div className="skill-content">

                <h3>JavaScript</h3>

                <p>Web Development</p>

              </div>

            </div>

            <div className="skill-box">

              <div className="skill-icon">
                💙
              </div>

              <div className="skill-content">

                <h3>Flutter</h3>

                <p>Mobile Development</p>

              </div>

            </div>

            <div className="skill-box">

              <div className="skill-icon">
                C#
              </div>

              <div className="skill-content">

                <h3>C#</h3>

                <p>Backend Development</p>

              </div>

            </div>

            <div className="skill-box">

              <div className="skill-icon">
                🖥
              </div>

              <div className="skill-content">

                <h3>ASP.NET Core</h3>

                <p>Full Stack Framework</p>

              </div>

            </div>

            <div className="skill-box">

              <div className="skill-icon">
                🗄
              </div>

              <div className="skill-content">

                <h3>SQL Server</h3>

                <p>Database Management</p>

              </div>

            </div>

            <div className="skill-box">

              <div className="skill-icon">
                &lt;/&gt;
              </div>

              <div className="skill-content">

                <h3>HTML & CSS</h3>

                <p>Frontend Design</p>

              </div>

            </div>

            <div className="skill-box">

              <div className="skill-icon">
                📱
              </div>

              <div className="skill-content">

                <h3>Responsive Design</h3>

                <p>All Screen Sizes</p>

              </div>

            </div>

          </div>

          <div className="section-action">

            <Link to="/skills" className="btn btn-outline">
              Explore My Skills
            </Link>

          </div>

        </div>

      </section>

      {/* ================= WHY CHOOSE ME ================= */}

      <section className="why-me">

        <div className="container">

          <div className="section-heading">

            <p className="section-tag">Why Choose Me</p>

            <h2>Focused On Quality and Experience</h2>

            <p className="section-description">
              I focus on building applications that look modern, perform
              smoothly and provide a simple experience for users.
            </p>

          </div>

          <div className="why-grid">

            <div className="why-card">

              <div className="why-icon">
                ⚡
              </div>

              <h3>Fast Performance</h3>

              <p>
                I build optimized applications with clean structure, efficient
                code and smooth performance.
              </p>

            </div>

            <div className="why-card">

              <div className="why-icon">
                🎨
              </div>

              <h3>Modern Interface</h3>

              <p>
                I create clean and visually appealing interfaces with attention
                to spacing, colors and usability.
              </p>

            </div>

            <div className="why-card">

              <div className="why-icon">
                📱
              </div>

              <h3>Fully Responsive</h3>

              <p>
                Every layout is designed to work properly across desktop,
                tablet and mobile devices.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ================= CTA ================= */}

      <section className="cta">

        <div className="cta-glow"></div>

        <div className="container cta-content">

          <p className="section-tag">Have A Project In Mind?</p>

          <h2>
            Let's Build Something
            <span> Amazing Together.</span>
          </h2>

          <p>
            I am interested in new projects, internships and opportunities
            where I can contribute, learn and create meaningful digital
            experiences.
          </p>

          <div className="cta-buttons">

            <Link to="/contact" className="btn btn-primary">
              Contact Me
            </Link>

            <Link to="/projects" className="btn btn-outline">
              View Projects
            </Link>

          </div>

          <div className="availability">

            <span className="availability-dot"></span>

            Available for internships and freelance opportunities

          </div>

        </div>

      </section>

    </>
  );
}

export default Home;