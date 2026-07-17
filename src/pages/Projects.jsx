import "../styles/projects.css";

const projects = [
  {
    number: "01",
    icon: "📊",
    title: "Expense Tracker",
    category: "Mobile Application",
    description:
      "A modern Flutter application for managing income, expenses and budgets through a clean and user-friendly interface.",
    tech: ["Flutter", "Dart", "Firebase"],
    liveLink: "#",
    githubLink: "#",
  },
  {
    number: "02",
    icon: "👟",
    title: "Shoe Store",
    category: "Web Application",
    description:
      "A complete e-commerce website developed using ASP.NET Core MVC with product management and SQL Server integration.",
    tech: ["ASP.NET Core", "C#", "SQL Server"],
    liveLink: "#",
    githubLink: "#",
  },
  {
    number: "03",
    icon: "💬",
    title: "Chat Application",
    category: "Frontend Application",
    description:
      "A responsive React chat interface featuring a modern layout, reusable components and a smooth user experience.",
    tech: ["React", "JavaScript", "CSS"],
    liveLink: "#",
    githubLink: "#",
  },
  {
    number: "04",
    icon: "💻",
    title: "Portfolio Website",
    category: "Personal Portfolio",
    description:
      "A responsive developer portfolio created with React, React Router and custom CSS to showcase my work and skills.",
    tech: ["React", "React Router", "CSS"],
    liveLink: "#",
    githubLink: "#",
  },
];

function Projects() {
  return (
    <section className="projects-page">

      <div className="container">

        <div className="projects-heading">

          <p className="section-tag">My Work</p>

          <h1>Featured Projects</h1>

          <p>
            A collection of web and mobile applications I have built while
            improving my development, design and problem-solving skills.
          </p>

        </div>

        <div className="projects-grid">

          {projects.map((project) => (

            <article className="projects-card" key={project.number}>

              <div className="projects-card-top">

                <span className="projects-number">
                  {project.number}
                </span>

                <span className="projects-category">
                  {project.category}
                </span>

              </div>

              <div className="projects-icon">
                {project.icon}
              </div>

              <div className="projects-content">

                <h2>{project.title}</h2>

                <p>{project.description}</p>

                <div className="projects-tech-list">

                  {project.tech.map((item) => (
                    <span key={item}>{item}</span>
                  ))}

                </div>

                <div className="projects-buttons">

                  <a
                    href={project.liveLink}
                    className="projects-live-btn"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo
                  </a>

                  <a
                    href={project.githubLink}
                    className="projects-github-btn"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>

                </div>

              </div>

            </article>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;