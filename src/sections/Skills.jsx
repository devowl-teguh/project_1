const groups = [
  { title: 'Using now:', skills: [['HTML5', '▰'], ['CSS3', '▰'], ['SASS', 'S'], ['JavaScript', 'JS'], ['React', '⚛'], ['Bootstrap', 'B'], ['Git', '◆'], ['Figma', '●']] },
  { title: 'Learning:', skills: [['Node.js', '⬡'], ['MySQL', '⌁'], ['MongoDB', '●'], ['TypeScript', 'TS']] },
  { title: 'Other skills:', skills: [['English C1/C2', '🇬🇧'], ['Spanish B1/B2', '🇪🇸'], ['C++', 'C++'], ['C', 'C']] },
]

export default function Skills() {
  return (
    <section id="skills" className="skills section-light">
      <h2 className="section-title">Skills</h2>
      <div className="skills-content">
        {groups.map((group) => (
          <div className="skill-group" key={group.title}>
            <h3>{group.title}</h3>
            <div className="skill-grid">
              {group.skills.map(([name, icon]) => (
                <div className="skill" key={name}>
                  <span className={`skill-icon icon-${name.toLowerCase().replace(/[^a-z]/g, '')}`}>{icon}</span>
                  <p>{name}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
