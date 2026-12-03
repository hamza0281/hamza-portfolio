const projects = [
  {
    title: "TaskFlow",
    description:
      "Full-stack task management app with a React frontend, a Node.js/Express REST API with CRUD operations, and MongoDB for storage. Deployed on Render.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/hamza0281/taskflow",
    live: "https://taskflow-x5fk.onrender.com/",
  },
  {
    title: "HEV Energy Management Simulation",
    description:
      "MATLAB/Simulink simulation of a hybrid electric vehicle over the UDDS drive cycle, comparing ICE-only, series and parallel hybrid control strategies.",
    tech: ["MATLAB", "Simulink", "Stateflow"],
    github: "https://github.com/hamza0281/hev-energy-management",
    live: "",
  },
  {
    title: "Spotify Web Player Clone",
    description:
      "Responsive music player UI with play/pause, shuffle, repeat, a seekable progress bar and live track time.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "",
    live: "",
  },
  {
    title: "Simon Says Memory Game",
    description:
      "Memory game with random sequence generation, input checking, level progression and game-over reset.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "",
    live: "",
  },
];

function Projects() {
  return (
    <section id="projects">
      <h2 className="section-title">My <span>Projects</span></h2>

      <div className="project-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="tags">
              {project.tech.map((t) => (
                <span className="tag" key={t}>{t}</span>
              ))}
            </div>

            <div className="links">
              {project.github && <a href={project.github} target="_blank">GitHub</a>}
              {project.live && <a href={project.live} target="_blank">Live Demo</a>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;