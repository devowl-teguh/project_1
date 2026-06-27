export default function Hero() {
  return (
    <section id="hero" style={{ padding: 'var(--spacing-xl) 0', minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <div className="glass-panel" style={{ padding: 'var(--spacing-xl)', textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: 'var(--spacing-md)', fontWeight: 700 }}>
          Hi, I'm <span style={{ color: 'var(--accent-color)' }}>[Your Name]</span>
        </h1>
        <h2 style={{ fontSize: '2rem', color: 'var(--text-secondary)', marginBottom: 'var(--spacing-lg)', fontWeight: 400 }}>
          Senior Frontend Developer
        </h2>
        <p style={{ fontSize: '1.2rem', marginBottom: 'var(--spacing-lg)', maxWidth: '600px', margin: '0 auto var(--spacing-lg)' }}>
          I craft high-performance, responsive, and visually stunning web applications with modern technologies.
        </p>
        <div style={{ display: 'flex', gap: 'var(--spacing-md)', justifyContent: 'center' }}>
          <a href="#projects" className="btn-primary" style={{ padding: '0.75rem 1.5rem', background: 'var(--accent-color)', color: '#fff', borderRadius: '8px', fontWeight: 600 }}>View My Work</a>
          <a href="#contact" className="btn-secondary" style={{ padding: '0.75rem 1.5rem', background: 'transparent', border: '1px solid var(--text-primary)', color: 'var(--text-primary)', borderRadius: '8px', fontWeight: 600 }}>Get In Touch</a>
        </div>
      </div>
    </section>
  );
}
