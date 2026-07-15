import "../styles/about.css";

function About() {
  return (
    <section className="about-page">

      <div className="container">

        <p className="section-tag">About Me</p>

        <h1>Get To Know Me</h1>

        <div className="about-grid">

          <div className="about-card">

            <h2>Who I Am</h2>

            <p>
  I'm <span>Shayan Ahmed</span>, a BSCS student and aspiring Full Stack
  Developer with a passion for building modern, responsive and scalable web
  and mobile applications. I enjoy transforming ideas into real-world
  solutions by creating clean, user-friendly and visually appealing
  interfaces.
</p>

<p>
  My primary technologies include React, Flutter, ASP.NET Core MVC,
  JavaScript, C# and SQL Server. I enjoy working on both frontend and backend
  development, focusing on writing clean, maintainable code and developing
  applications that deliver a smooth and efficient user experience.
</p>

<p>
  I'm always eager to learn new technologies, improve my programming skills
  and explore modern development practices. Every project I build helps me
  grow as a developer and brings me one step closer to becoming a skilled
  Full Stack Developer capable of building high-quality software.
</p>
          </div>

          <div className="stats">

            <div className="stat-box">

              <h2>10+</h2>

              <p>Projects Completed</p>

            </div>

            <div className="stat-box">

              <h2>6+</h2>

              <p>Technologies</p>

            </div>

            <div className="stat-box">

              <h2>2+</h2>

              <p>Years Learning</p>

            </div>

            <div className="stat-box">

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