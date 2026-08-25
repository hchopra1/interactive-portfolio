function Projects() {
    const projects = [
        {
            title: 'Interactive Portfolio',
            description: 'A responsive portfolio with interactive programming demos.',
            technology: 'React',
            demo: null,
            github: 'YOUR_PORTFOLIO_GITHUB_LINK'
        },
        {
            title: 'Sorting Visualizer',
            description: 'A visual demonstration of how sorting algorithms work.',
            technology: 'JavaScript',
            demo: 'https://sorting-visualizer-iota-five.vercel.app/',
            github: 'https://github.com/hchopra1/sorting-visualizer'
        }
    ]

    return (
        <section id="projects" className="projects">
            <h2>My Projects</h2>
            <p>Here are some of the projects I've worked on.</p>

            <div className="project-grid">
                {projects.map((project) => (
                    <div className="project-card" key={project.title}>
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>
                        <p className="project-tech">{project.technology}</p>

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
                ))}
            </div>
        </section>
    )
}

export default Projects