export default function Projects() {
  const projects = [
    { title: 'Project One', desc: 'A modern web application built with React and Vite.', tags: ['React', 'Vite', 'CSS'] },
    { title: 'Project Two', desc: 'High-performance dashboard with complex data visualization.', tags: ['React', 'D3.js', 'Performance'] },
    { title: 'Project Three', desc: 'E-commerce platform with seamless user experience.', tags: ['Next.js', 'Stripe', 'Tailwind'] },
  ];

  return (
    <section id="projects" style={{ padding: 'var(--spacing-xl) 0' }}>
      <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: 'var(--spacing-xl)' }}>Featured Projects</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--spacing-lg)', maxWidth: '1200px', margin: '0 auto' }}>
        {projects.map((proj, idx) => (
          <div key={idx} className="glass-panel project-card" style={{ padding: 'var(--spacing-lg)', transition: 'all 0.3s ease' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: 'var(--spacing-sm)' }}>{proj.title}</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-md)' }}>{proj.desc}</p>
            <div style={{ display: 'flex', gap: 'var(--spacing-sm)', flexWrap: 'wrap' }}>
              {proj.tags.map(tag => (
                <span key={tag} style={{ background: 'var(--bg-color)', padding: '0.25rem 0.75rem', borderRadius: '16px', fontSize: '0.85rem', color: 'var(--accent-color)' }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
