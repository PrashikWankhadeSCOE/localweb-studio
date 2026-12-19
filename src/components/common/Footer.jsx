import { Link } from 'react-router-dom'

function Footer() {
    return (
        <footer className="footer">
            <div className="container">

                <div className="footer__main">

                    {/* Brand */}
                    <div className="footer__brand">
                        <Link to="/" className="footer__logo">
                            LocalWeb<span>Studio</span>
                        </Link>

                        <p>
                            Websites that help local businesses grow.
                            Thoughtfully designed and professionally built.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="footer__column">
                        <h3>Explore</h3>
                        <Link to="/">Home</Link>
                        <Link to="/services">Services</Link>
                        <Link to="/projects">Our Work</Link>
                        <Link to="/about">About Us</Link>
                        <Link to="/contact">Contact</Link>
                    </div>

                    {/* Services */}
                    <div className="footer__column">
                        <h3>Our Services</h3>
                        <Link to="/services">Business Websites</Link>
                        <Link to="/services">Restaurant Websites</Link>
                        <Link to="/services">Gym Websites</Link>
                        <Link to="/services">Salon Websites</Link>
                    </div>

                    {/* Contact */}
                    <div className="footer__column">
                        <h3>Get in Touch</h3>
                        <Link to="/contact">Start a Project</Link>
                        <Link to="/contact">Request an Enquiry</Link>
                        <span>Bhukum, Bhugaon & Pune</span>
                        <span>Contact details coming soon</span>
                    </div>

                </div>

                <div className="footer__bottom">
                    <p>
                        © {new Date().getFullYear()} LocalWeb Studio.
                        All rights reserved.
                    </p>

                    <div className="footer__legal">
                        <Link to="/privacy-policy">Privacy Policy</Link>
                    </div>
                </div>

            </div>
        </footer>
    )
}

export default Footer