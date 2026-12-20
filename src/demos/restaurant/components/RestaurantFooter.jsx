
import '../styles/restaurant-footer.css'

const footerLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Our Story', href: '#story' },
    { label: 'Our Menu', href: '#digital-menu' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reservations', href: '#reservation' },
]

function RestaurantFooter() {
    return (
        <footer className="restaurant-footer">
            <div className="restaurant-container">

                <div className="restaurant-footer-main">

                    {/* Brand */}
                    <div className="restaurant-footer-brand">
                        <a href="#home" className="restaurant-footer-logo">
                            THE GRAND TABLE
                            <span>AN EXPERIENCE BEYOND DINING</span>
                        </a>

                        <p>
                            Where exceptional cuisine meets timeless elegance.
                            Discover a dining experience crafted to make every
                            moment memorable.
                        </p>

                        <div className="restaurant-footer-socials">
                            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
                                Instagram
                            </a>
                            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">
                                Facebook
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="restaurant-footer-column">
                        <h3>Explore</h3>

                        <ul>
                            {footerLinks.map((link) => (
                                <li key={link.label}>
                                    <a href={link.href}>{link.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Opening Hours */}
                    <div className="restaurant-footer-column">
                        <h3>Opening Hours</h3>

                        <ul className="restaurant-footer-hours">
                            <li>
                                <span>Monday – Friday</span>
                                <span>12 PM – 11 PM</span>
                            </li>
                            <li>
                                <span>Saturday – Sunday</span>
                                <span>12 PM – 12 AM</span>
                            </li>
                        </ul>

                        <p className="restaurant-footer-note">
                            Hours shown are illustrative demo content.
                        </p>
                    </div>

                    {/* Contact */}
                    <div className="restaurant-footer-column">
                        <h3>Get In Touch</h3>

                        <ul className="restaurant-footer-contact">
                            <li>Address: Add restaurant address</li>
                            <li>Phone: Add contact number</li>
                            <li>Email: Add restaurant email</li>
                        </ul>

                        <a href="#reservation" className="restaurant-footer-reserve">
                            Reserve Your Table →
                        </a>
                    </div>

                </div>

                <div className="restaurant-footer-bottom">
                    <p>
                        © {new Date().getFullYear()} The Grand Table.
                        All rights reserved.
                    </p>

                    <p>Designed with elegance. Crafted for experiences.</p>
                </div>

            </div>
        </footer>
    )
}

export default RestaurantFooter
