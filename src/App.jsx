import Hero from './sections/Hero'
import Projects from './sections/Projects'
import Contact from './sections/Contact'

function App() {
  return (
    <main className="app-container" style={{ padding: '0 var(--spacing-md)' }}>
      <Hero />
      <Projects />
      <Contact />
      <footer style={{ textAlign: 'center', padding: 'var(--spacing-lg) 0', color: 'var(--text-secondary)', marginTop: 'var(--spacing-xl)', borderTop: '1px solid var(--border-color)' }}>
        <p>&copy; {new Date().getFullYear()} Senior Frontend Developer. Built with React & Vite.</p>
      </footer>
    </main>
  )
}

export default App
