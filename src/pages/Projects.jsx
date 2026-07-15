import "../styles/projects.css";

const projects = [
  {
    title: "Expense Tracker",
    description:
      "A modern Flutter application for managing income, expenses and budgets with a clean UI.",
    tech: ["Flutter", "Firebase"],
  },
  {
    title: "Shoe Store",
    description:
      "An e-commerce website developed using ASP.NET Core MVC with SQL Server.",
    tech: ["ASP.NET Core", "SQL Server"],
  },
  {
    title: "Chat Application",
    description:
      "A responsive React chat interface with a modern user experience.",
    tech: ["React", "JavaScript"],
  },
  {
    title: "Portfolio Website",
    description:
      "A responsive developer portfolio built with React and custom CSS.",
    tech: ["React", "CSS"],
  },
];

function Projects() {
  return (
    <section className="projects-page">

      <div className="container">

        <p className="section-tag">My Work</p>

        <h1>Featured Projects</h1>

        <div className="projects-grid">

          {projects.map((project, index) => (

            <div className="project-card" key={index}>

              <div className="project-image">
                Project Preview
              </div>

              <div className="project-content">

                <h2>{project.title}</h2>

                <p>{project.description}</p>

                <div className="tech-list">

                  {project.tech.map((item, i) => (
                    <span key={i}>{item}</span>
                  ))}

                </div>

                <div className="project-buttons">

                  <button className="live-btn">
                    Live Demo
                  </button>

                  <button className="github-btn">
                    GitHub
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;