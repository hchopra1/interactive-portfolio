import { useState } from 'react'
import SortingVisualizer from './SortingVisualizer'

function Projects() {
    
    const [showVisualizer, setShowVisualizer] = useState(false)
    
    const projects = [
        {
            title: 'Interactive Portfolio',
            description: 'A responsive portfolio with interactive programming demos.',
            technology: 'React',
            demo: "#"
        },
        {
            title: 'Sorting Visualizer',
            description: 'A visual demonstration of how sorting algorithms work.',
            technology: 'JavaScript',
            demo: "#"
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
                        {project.title === 'Sorting Visualizer' && (
                            <button 
                            className="demo-button"
                            onClick={() => setShowVisualizer(!showVisualizer)}>
                                {showVisualizer ? 'Close Demo' : 'View Demo'}
                            </button>
                            )}
                    </div>
                ))}
            </div>

            {showVisualizer && (
            <div className="demo-container">
                <SortingVisualizer />
            </div>
            )}
        </section>
    )
}

export default Projects