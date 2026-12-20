
import { useState } from 'react'

function RestaurantNavbar() {
    const [menuOpen, setMenuOpen] = useState(false)

    const navLinks = [
        { label: 'Home', href: '#restaurant-home' },
        { label: 'Our Story', href: '#story' },
        { label: 'Menu', href: '#menu' },
        { label: 'Experience', href: '#experience' },
        { label: 'Contact', href: '#contact' },
    ]

    const closeMenu = () => setMenuOpen(false)

    return (
        <header className="restaurant-navbar">
            <div className="restaurant-container restaurant-navbar-inner">

                <a
                    href="#restaurant-home"
                    className="restaurant-logo"
                    onClick={closeMenu}
                >
                    <span className="restaurant-logo-name">
                        THE GRAND TABLE
                    </span>

                    <span className="restaurant-logo-subtitle">
                        AN EXPERIENCE BEYOND DINING
                    </span>
                </a>

                <nav
                    id="restaurant-navigation"
                    className={`restaurant-nav ${
                        menuOpen ? 'restaurant-nav-open' : ''
                    }`}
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

                    <a
                        href="#reservation"
                        className="restaurant-mobile-reserve"
                        onClick={closeMenu}
                    >
                        Reserve a Table
                    </a>
                </nav>

                <a
                    href="#reservation"
                    className="restaurant-btn restaurant-nav-cta"
                >
                    Reserve a Table
                </a>

                <button
                    type="button"
                    className={`restaurant-menu-toggle ${
                        menuOpen ? 'active' : ''
                    }`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={menuOpen}
                    aria-controls="restaurant-navigation"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

            </div>
        </header>
    )
}

export default RestaurantNavbar
