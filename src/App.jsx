import Navigation from './sections/Navigation'
import Hero from './sections/Hero'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Contact from './sections/Contact'

function About() {
  return (
    <section id="about" className="about section-light">
      <h2 className="section-title">About me</h2>
      <p className="section-description">I am a front-end developer and UI designer focused on clean, accessible and thoughtful digital experiences.</p>
      <a className="explore" href="#skills">Explore</a>
      <div className="separator">⌄⌄⌄</div>
      <div className="services">
        <article><h3>Design</h3><p>I design sites based on your needs and suggestions, from the first idea to the final polished interface.</p></article>
        <article><h3>Development</h3><p>I build fast, responsive websites that work beautifully across modern browsers and devices.</p></article>
        <article><h3>Maintenance</h3><p>I can maintain, improve and evolve your current website so it remains useful and dependable.</p></article>
      </div>
      <div className="separator">⌄⌄⌄</div>
    </section>
  )
}

export default function App() {
  return (
    <main>
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <footer>
        <a href="#home" className="back-top">⌃<span>Back to top</span></a>
        <div className="footer-socials"><a href="https://facebook.com">f</a><a href="https://linkedin.com">in</a><a href="https://instagram.com">◎</a><a href="mailto:hello@example.com">✉</a></div>
        <p>©{new Date().getFullYear()} Tomasz Gajda. All Rights Reserved.</p>
      </footer>
    </main>
  )
}
