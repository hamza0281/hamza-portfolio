const skillGroups = [
  { title: "Frontend", items: ["React", "JavaScript", "HTML5", "CSS3", "Responsive Design"] },
  { title: "Backend", items: ["Node.js", "Express.js", "Python", "REST APIs"] },
  { title: "Database", items: ["MongoDB", "SQL"] },
  { title: "Tools & Others", items: ["Git", "GitHub", "Render", "Java", "DSA"] },
];

function Skills() {
  return (
    <section id="skills">
      <h2 className="section-title">My <span>Skills</span></h2>
      <div className="skill-grid">
        {skillGroups.map((group) => (
          <div className="skill-group" key={group.title}>
            <h3>{group.title}</h3>
            <div className="tags">
              {group.items.map((item) => (
                <span className="tag" key={item}>{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;