function Projects() {
    const projects = [
        {
            title: 'Interactive Portfolio',
            description: 'A responsive portfolio with interactive programming demos.',
            technology: 'React'
        },
        {
            title: 'Sorting Visualizer',
            description: 'A visual demonstration of how sorting algorithms work.',
            technology: 'JavaScript'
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
                        <p>{project.technology}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Projects