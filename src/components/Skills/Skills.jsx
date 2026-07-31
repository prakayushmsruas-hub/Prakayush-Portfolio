import "./Skills.css";

function Skills() {

  const skills = [
    { id: 1, name: "HTML", level: 90 },
    { id: 2, name: "CSS", level: 80 },
    { id: 3, name: "JavaScript", level: 75 },
    { id: 4, name: "React", level: 80 },
    { id: 5, name: "Git & GitHub", level: 70 },
    { id: 6, name: "Python", level: 80 },
    { id: 7, name: "MySQL", level: 15 },
    { id: 8, name: "NumPy", level: 20 },
    { id: 9, name: "Pandas", level: 20 },
    { id: 10, name: "Matplotlib", level: 10 },
    { id: 11, name: "DSA", level: 10 },
    { id: 12, name: "C Programming", level: 50 },
  ];

  return (
    <section id="skills" className="skills-section">

      <h2 className="skills-title">My Skills</h2>

      <p className="skills-subtitle">
        Technologies and tools I'm currently learning and working with.
      </p>

      <div className="skill-grid">

        {skills.map((skill, index) => (

          <div className="skill-item" key={skill.id}>

            <div className="skill-top">

              <span className="skill-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="skill-percent">
                {skill.level}%
              </span>

            </div>

            <h3>{skill.name}</h3>

            <div className="skill-bar">

              <div
                className="skill-progress"
                style={{ width: `${skill.level}%` }}
              ></div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Skills;