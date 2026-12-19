
import { useState } from 'react'

function GymNavbar() {
    const [menuOpen, setMenuOpen] = useState(false)

    const navLinks = [
        { label: 'Home', href: '#home' },
        { label: 'About', href: '#about' },
        { label: 'Programs', href: '#programs' },
        { label: 'Membership', href: '#membership' },
        { label: 'Contact', href: '#contact' },
    ]

    const closeMenu = () => setMenuOpen(false)

    return (
        <header className="gym-navbar">
            <div className="gym-container gym-navbar-inner">

                <a
                    href="#home"
                    className="gym-logo"
                    onClick={closeMenu}
                >
                    <span className="gym-logo-mark">IC</span>

                    <span className="gym-logo-text">
                        IRON<span>CORE</span>
                        <small>FITNESS CLUB</small>
                    </span>
                </a>

                <nav
                    id="gym-navigation"
                    className={`gym-nav ${menuOpen ? 'gym-nav-open' : ''}`}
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
                </nav>

                <a
                    href="#membership"
                    className="gym-btn gym-nav-cta"
                >
                    Join Now
                </a>

                <button
                    type="button"
                    className={`gym-menu-toggle ${menuOpen ? 'active' : ''}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={menuOpen}
                    aria-controls="gym-navigation"
                >
                    <span />
                    <span />
                    <span />
                </button>

            </div>
        </header>
    )
}

export default GymNavbar
