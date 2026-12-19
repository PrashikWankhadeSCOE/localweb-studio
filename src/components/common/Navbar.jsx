import { Link } from 'react-router-dom'

function Navbar() {
    return (
        <header className="navbar">
            <div className="container navbar__container">

                {/* Brand */}
                <Link to="/" className="navbar__brand">
                    <span className="navbar__brand-name">
                        LocalWeb<span>Studio</span>
                    </span>

                    <span className="navbar__tagline">
                        Websites that help businesses grow
                    </span>
                </Link>

                {/* Navigation links */}
                <nav className="navbar__links">
                    <Link to="/">Home</Link>
                    <Link to="/services">Services</Link>
                    <Link to="/projects">Our Work</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>
                </nav>

                {/* CTA */}
                <Link to="/contact" className="navbar__cta">
                    Let's Talk
                    <span aria-hidden="true">↗</span>
                </Link>

            </div>
        </header>
    )
}

export default Navbar