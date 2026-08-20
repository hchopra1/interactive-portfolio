function Skills() {
    const skills = ['Python', 'Java', 'C', 'JavaScript', 'HTML', 'CSS', 'Git']
 
    return (
        <section id="skills" className="skills">
        <h2>Skills</h2>
        <div className="skills-list">
            {skills.map((skill) => (
                <p className="skill-badge" key={skill}>{skill}</p>
            ))}
        </div>
        </section>
    )
}

export default Skills