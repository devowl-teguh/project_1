const projects = [
  ['project-purple', 'Neon architecture'],
  ['project-brand', 'Creative agency'],
  ['project-forest', 'Automotive'],
  ['project-orbit', 'Digital experience'],
  ['project-forest', 'Adventure'],
  ['project-purple', 'Generative design'],
]

export default function Projects() {
  return (
    <section id="portfolio" className="portfolio">
      <div className="portfolio-heading">
        <h2 className="section-title">Portfolio</h2>
      </div>
      <div className="portfolio-tabs"><span>All</span><span>Coded</span><span>Designed</span></div>
      <div className="project-grid">
        {projects.map(([className, title], index) => (
          <article className={`project ${className}`} key={`${title}-${index}`}>
            <div><small>Coded, designed</small><h3>{title}</h3><a href="#contact">More</a></div>
          </article>
        ))}
      </div>
      <p className="portfolio-more">And many more to come!</p>
    </section>
  )
}
