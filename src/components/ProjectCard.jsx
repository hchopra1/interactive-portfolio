function ProjectCard({ project }) {
    return (
        <div className="project-card">
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="project-tech-list">
                {project.technologies.map((technology) => (
                    <span className="project-tech" key={technology}>
                        {technology}
                    </span>
                ))}
            </div>

            <div className="project-links">
                {project.demo && (
                    <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                    >
                        Live Demo
                    </a>
                )}

                {project.github && (
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                    >
                        GitHub
                    </a>
                )}
            </div>
        </div>
    )
}

export default ProjectCard