export default function Contact() {
  return (
    <section id="contact" style={{ padding: 'var(--spacing-xl) 0', textAlign: 'center' }}>
      <div className="glass-panel" style={{ padding: 'var(--spacing-xl)', maxWidth: '600px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: 'var(--spacing-md)' }}>Let's Connect</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-lg)' }}>
          I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
        </p>
        <a href="mailto:hello@example.com" className="btn-primary" style={{ display: 'inline-block', padding: '1rem 2rem', background: 'var(--accent-color)', color: '#fff', borderRadius: '8px', fontWeight: 600, fontSize: '1.1rem' }}>
          Say Hello
        </a>
      </div>
    </section>
  );
}
