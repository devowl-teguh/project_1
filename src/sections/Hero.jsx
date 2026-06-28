export default function Hero() {
  return (
    <>
      <section id="home" className="hero">
        <div className="hero-copy">
          <a className="hero-mark" href="#home" aria-label="Home">TG</a>
          <div className="hero-intro">
            <p>Hi, I am</p>
            <h1>Tomasz Gajda</h1>
            <h2>Front-end Developer / UI Designer</h2>
            <div className="socials" aria-label="Social links">
              <a href="mailto:hello@example.com" aria-label="Email">@</a>
              <a href="https://github.com" aria-label="GitHub">GH</a>
              <a href="https://linkedin.com" aria-label="LinkedIn">in</a>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="portrait" aria-label="Portrait placeholder">
            <span>TG</span>
          </div>
          <p className="photo-note">This is not my photo,<br />but I dearly hope to<br />get one just like this.</p>
        </div>
      </section>

      <section className="berries">
        <div>
          <h2>IT BERRIES</h2>
          <p>
            Nulla in velit a metus rhoncus tempus. Nulla congue nulla vel sem varius finibus.
            Sed ornare sit amet lorem sed viverra. In vel urna quis libero viverra facilisis ut ac est.
          </p>
          <a href="#about">READ MORE</a>
        </div>
        <span className="berries-logo">IT</span>
      </section>
    </>
  )
}
