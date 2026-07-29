import "./Projects.css";

function Projects() {

  const projects = [
    {
      id: 1,
      name: "Weather Application",
      description:
        "A web application that provides real-time weather information for any location.",
      image: "/images.png",
      tech: ["React", "API"],
      live: "#",
      github: "#",
    },

    {
      id: 2,
      name: "Portfolio Project",
      description:
        "A responsive personal portfolio website showcasing my skills, projects and contact information.",
      image: "/portfolio.webp",
      tech: ["React", "CSS"],
      live: "#",
      github: "#",
    },

    {
      id: 3,
      name: "Basic Chatbot",
      description:
        "A conversational application capable of handling basic user interactions and responses.",
      image: "/Chatbot.webp",
      tech: ["Python"],
      live: "#",
      github: "#",
    },

    {
      id: 4,
      name: "Password Strength Checker",
      description:
        "A program that analyzes passwords and determines their strength based on length, numbers, characters and symbols.",
      image: "/pass_str_checker.png",
      tech: ["Python", "String"],
      live: "#",
      github: "#",
    },

    {
      id: 5,
      name: "Password Generator",
      description:
        "A program that generates secure randomized passwords using letters, numbers and special characters.",
      image: "/Pass_gen.png",
      tech: ["Python", "Random"],
      live: "#",
      github: "#",
    },
  ];

  return (
    <section id="projects" className="projects-section">

      <h2 className="projects-title">
        My Projects
      </h2>

      <p className="projects-subtitle">
        Some projects I've built while learning web development and programming.
      </p>

      <div className="projects-grid">

        {projects.map((project) => (

          <article
            className="project-card"
            key={project.id}
          >

            {/* Project Image */}

            <div className="project-image-container">

              <img
                src={project.image}
                alt={`${project.name} screenshot`}
                className="project-image"
              />

            </div>


            {/* Project Content */}

            <div className="project-card-body">

              <h3>{project.name}</h3>

              <p className="project-description">
                {project.description}
              </p>


              {/* Technologies */}

              <div className="project-tags">

                {project.tech.map((technology) => (

                  <span
                    className="project-tag"
                    key={technology}
                  >
                    {technology}
                  </span>

                ))}

              </div>


              {/* Buttons */}

              <div className="project-links">

                <a
                  href={project.live}
                  className="project-btn"
                >
                  Live Demo
                </a>

                <a
                  href={project.github}
                  className="project-btn github-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>

              </div>

            </div>

          </article>

        ))}

      </div>

    </section>
  );
}

export default Projects;