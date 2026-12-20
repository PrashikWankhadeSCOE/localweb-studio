
import { useState } from 'react'
import '../styles/salon-navbar.css'

const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Bridal', href: '#bridal' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
]

function SalonNavbar() {
    const [menuOpen, setMenuOpen] = useState(false)

    const closeMenu = () => setMenuOpen(false)

    return (
        <header className="salon-navbar">
            <div className="salon-container salon-navbar-inner">

                {/* Brand */}

                <a
                    href="#home"
                    className="salon-navbar-brand"
                    onClick={closeMenu}
                    aria-label="Aura Studio Home"
                >
                    <span className="salon-brand-name">AURA</span>
                    <span className="salon-brand-subtitle">STUDIO</span>
                </a>

                {/* Desktop Navigation */}

                <nav
                    id="salon-navigation"
                    className={`salon-navbar-links ${menuOpen ? 'salon-navbar-links-open' : ''}`}
                    aria-label="Main navigation"
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            onClick={closeMenu}
                        >
                            {link.label}
                        </a>
                    ))}

                    {/* Mobile Appointment Button */}

                    <a
                        href="#contact"
                        className="salon-btn salon-mobile-book-btn"
                        onClick={closeMenu}
                    >
                        Book Appointment
                    </a>
                </nav>

                {/* Desktop Appointment Button */}

                <a
                    href="#contact"
                    className="salon-btn salon-navbar-book-btn"
                >
                    Book Appointment
                </a>

                {/* Mobile Menu Button */}

                <button
                    type="button"
                    className={`salon-navbar-toggle ${menuOpen ? 'salon-navbar-toggle-active' : ''}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                    aria-expanded={menuOpen}
                    aria-controls="salon-navigation"
                >
                    <span />
                    <span />
                    <span />
                </button>

            </div>
        </header>
    )
}

export default SalonNavbar
