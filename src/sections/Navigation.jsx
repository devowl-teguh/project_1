import { useState } from 'react'

export default function Navigation() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="navigation">
      <a href="#home" className="nav-logo" onClick={close}>TG</a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>☰</button>
      <nav className={`nav-menu ${open ? 'open' : ''}`}>
        <a href="#about" onClick={close}>About me</a>
        <a href="#skills" onClick={close}>Skills</a>
        <a href="#portfolio" onClick={close}>Portfolio</a>
        <a href="#contact" className="contact-btn" onClick={close}>Contact me</a>
      </nav>
    </header>
  )
}
