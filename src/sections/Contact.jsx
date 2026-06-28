export default function Contact() {
  return (
    <section id="contact" className="contact section-light">
      <h2 className="section-title">Contact</h2>
      <p className="section-description">If you have a project in mind or simply want to say hello, send me a message.</p>
      <div className="separator">⌄⌄⌄</div>
      <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
        <input type="text" placeholder="ENTER YOUR NAME*" aria-label="Name" required />
        <input type="email" placeholder="ENTER YOUR EMAIL*" aria-label="Email" required />
        <input type="tel" placeholder="PHONE NUMBER" aria-label="Phone number" />
        <textarea placeholder="YOUR MESSAGE*" aria-label="Message" required />
        <button type="submit">Submit</button>
      </form>
    </section>
  )
}
