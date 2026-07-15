import "../styles/skills.css";

function Skills() {
  return (
    <section className="skills-page">

      <div className="container">

        <p className="section-tag">My Skills</p>

        <h1>Skills & Technologies</h1>

        <p className="skills-intro">
          These are the technologies I use to build modern web and mobile
          applications.
        </p>

        <div className="skills-grid">

          <div className="skill-card">
            <h2>⚛ React</h2>
            <div className="progress">
              <div className="progress-fill react"></div>
            </div>
            <span>90%</span>
          </div>

          <div className="skill-card">
            <h2>💙 Flutter</h2>
            <div className="progress">
              <div className="progress-fill flutter"></div>
            </div>
            <span>80%</span>
          </div>

          <div className="skill-card">
            <h2>🖥 ASP.NET Core</h2>
            <div className="progress">
              <div className="progress-fill asp"></div>
            </div>
            <span>85%</span>
          </div>

          <div className="skill-card">
            <h2>🟣 C#</h2>
            <div className="progress">
              <div className="progress-fill csharp"></div>
            </div>
            <span>85%</span>
          </div>

          <div className="skill-card">
            <h2>🗄 SQL Server</h2>
            <div className="progress">
              <div className="progress-fill sql"></div>
            </div>
            <span>80%</span>
          </div>

          <div className="skill-card">
            <h2>🎨 HTML & CSS</h2>
            <div className="progress">
              <div className="progress-fill html"></div>
            </div>
            <span>95%</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Skills;