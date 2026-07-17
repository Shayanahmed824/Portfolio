import "../styles/skills.css";

function Skills() {
  return (
    <section className="skills-page">

      <div className="container">

        <div className="skills-heading">

          <p className="section-tag">My Skills</p>

          <h1>Skills & Technologies</h1>

          <p className="skills-intro">
            These are the technologies I use to build modern, responsive web
            and mobile applications with clean and maintainable code.
          </p>

        </div>

        <div className="skills-grid">

          <div className="skill-card">

            <div className="skill-card-top">

              <div className="skill-title">

                <div className="skill-card-icon">⚛</div>

                <div>
                  <h2>React</h2>
                  <p>Frontend Development</p>
                </div>

              </div>

              <span className="skill-percentage">90%</span>

            </div>

            <div className="progress">

              <div className="progress-fill react"></div>

            </div>

          </div>

          <div className="skill-card">

            <div className="skill-card-top">

              <div className="skill-title">

                <div className="skill-card-icon">💙</div>

                <div>
                  <h2>Flutter</h2>
                  <p>Mobile Development</p>
                </div>

              </div>

              <span className="skill-percentage">80%</span>

            </div>

            <div className="progress">

              <div className="progress-fill flutter"></div>

            </div>

          </div>

          <div className="skill-card">

            <div className="skill-card-top">

              <div className="skill-title">

                <div className="skill-card-icon">🖥</div>

                <div>
                  <h2>ASP.NET Core</h2>
                  <p>Backend Development</p>
                </div>

              </div>

              <span className="skill-percentage">85%</span>

            </div>

            <div className="progress">

              <div className="progress-fill asp"></div>

            </div>

          </div>

          <div className="skill-card">

            <div className="skill-card-top">

              <div className="skill-title">

                <div className="skill-card-icon">C#</div>

                <div>
                  <h2>C#</h2>
                  <p>Programming Language</p>
                </div>

              </div>

              <span className="skill-percentage">85%</span>

            </div>

            <div className="progress">

              <div className="progress-fill csharp"></div>

            </div>

          </div>

          <div className="skill-card">

            <div className="skill-card-top">

              <div className="skill-title">

                <div className="skill-card-icon">🗄</div>

                <div>
                  <h2>SQL Server</h2>
                  <p>Database Management</p>
                </div>

              </div>

              <span className="skill-percentage">80%</span>

            </div>

            <div className="progress">

              <div className="progress-fill sql"></div>

            </div>

          </div>

          <div className="skill-card">

            <div className="skill-card-top">

              <div className="skill-title">

                <div className="skill-card-icon">&lt;/&gt;</div>

                <div>
                  <h2>HTML & CSS</h2>
                  <p>Responsive Web Design</p>
                </div>

              </div>

              <span className="skill-percentage">95%</span>

            </div>

            <div className="progress">

              <div className="progress-fill html"></div>

            </div>

          </div>

          <div className="skill-card">

            <div className="skill-card-top">

              <div className="skill-title">

                <div className="skill-card-icon">JS</div>

                <div>
                  <h2>JavaScript</h2>
                  <p>Web Development</p>
                </div>

              </div>

              <span className="skill-percentage">85%</span>

            </div>

            <div className="progress">

              <div className="progress-fill javascript"></div>

            </div>

          </div>

          <div className="skill-card">

            <div className="skill-card-top">

              <div className="skill-title">

                <div className="skill-card-icon">📱</div>

                <div>
                  <h2>Responsive Design</h2>
                  <p>Desktop, Tablet & Mobile</p>
                </div>

              </div>

              <span className="skill-percentage">90%</span>

            </div>

            <div className="progress">

              <div className="progress-fill responsive"></div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Skills;