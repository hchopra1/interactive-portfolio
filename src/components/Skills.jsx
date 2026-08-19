function Skills() {
    const skills = ['Python', 'Java', 'C', 'JavaScript', 'HTML', 'CSS', 'Git']
 
    return (
        <section id="skills">
        <h2>Skills</h2>
        <div>
            {skills.map((skill) => (
                <p key={skill}>{skill}</p>
            ))}
        </div>
        </section>
    )
}

export default Skills