import ProjectCard from './ProjectCard'
import projects from '../data/projects'

function Projects() {
    return (
        <section id="projects" className="projects">
            <h2>My Projects</h2>
            <p>Here are some of the projects I've worked on.</p>

            <div className="project-grid">
                {projects.map((project) => (
                    <ProjectCard
                        key={project.title}
                        project={project}
                    />
                ))}
            </div>
        </section>
    )
}

export default Projects