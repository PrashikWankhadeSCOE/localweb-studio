function Navbar() {
    return (
        <header className="navbar">
            <div className="container navbar__container">

                {/* Brand */}
                <a href="/" className="navbar__brand">
          <span className="navbar__brand-name">
            LocalWeb<span>Studio</span>
          </span>
                    <span className="navbar__tagline">
            Websites that help businesses grow
          </span>
                </a>

                {/* Navigation links */}
                <nav className="navbar__links">
                    <a href="/">Home</a>
                    <a href="/services">Services</a>
                    <a href="/projects">Our Work</a>
                    <a href="/about">About</a>
                    <a href="/contact">Contact</a>
                </nav>

                {/* CTA */}
                <a href="/contact" className="navbar__cta">
                    Let's Talk
                    <span aria-hidden="true">↗</span>
                </a>

            </div>
        </header>
    )
}

export default Navbar