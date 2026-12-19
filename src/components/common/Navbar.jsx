
import { useState } from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const closeMenu = () => {
        setIsMenuOpen(false)
    }

    return (
        <header className="navbar">
            <div className="container navbar__container">

                {/* Brand */}
                <Link to="/" className="navbar__brand" onClick={closeMenu}>
                    <span className="navbar__brand-name">
                        LocalWeb<span>Studio</span>
                    </span>

                    <span className="navbar__tagline">
                        Websites that help businesses grow
                    </span>
                </Link>

                {/* Navigation links */}
                <nav
                    id="main-navigation"
                    className={`navbar__links ${isMenuOpen ? 'navbar__links--open' : ''}`}
                >
                    <Link to="/" onClick={closeMenu}>Home</Link>
                    <Link to="/services" onClick={closeMenu}>Services</Link>
                    <Link to="/projects" onClick={closeMenu}>Our Work</Link>
                    <Link to="/about" onClick={closeMenu}>About</Link>
                    <Link to="/contact" onClick={closeMenu}>Contact</Link>

                    {/* CTA inside mobile menu */}
                    <Link
                        to="/contact"
                        className="navbar__mobile-cta"
                        onClick={closeMenu}
                    >
                        Let's Talk <span aria-hidden="true">↗</span>
                    </Link>
                </nav>

                {/* Desktop CTA */}
                <Link to="/contact" className="navbar__cta">
                    Let's Talk
                    <span aria-hidden="true">↗</span>
                </Link>

                {/* Mobile menu button */}
                <button
                    className={`navbar__toggle ${isMenuOpen ? 'navbar__toggle--active' : ''}`}
                    type="button"
                    aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={isMenuOpen}
                    aria-controls="main-navigation"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

            </div>
        </header>
    )
}

export default Navbar
