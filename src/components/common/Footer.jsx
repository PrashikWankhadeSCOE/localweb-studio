function Footer() {
    return (
        <footer className="footer">
            <div className="container">

                <div className="footer__main">

                    {/* Brand */}
                    <div className="footer__brand">
                        <a href="/public" className="footer__logo">
                            LocalWeb<span>Studio</span>
                        </a>

                        <p>
                            Websites that help local businesses grow.
                            Thoughtfully designed and professionally built.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="footer__column">
                        <h3>Explore</h3>
                        <a href="/public">Home</a>
                        <a href="/services">Services</a>
                        <a href="/projects">Our Work</a>
                        <a href="/about">About Us</a>
                        <a href="/contact">Contact</a>
                    </div>

                    {/* Services */}
                    <div className="footer__column">
                        <h3>Our Services</h3>
                        <a href="/services">Business Websites</a>
                        <a href="/services">Restaurant Websites</a>
                        <a href="/services">Gym Websites</a>
                        <a href="/services">Salon Websites</a>
                    </div>

                    {/* Contact */}
                    <div className="footer__column">
                        <h3>Get in Touch</h3>
                        <a href="/contact">Start a Project</a>
                        <a href="/contact">Request an Enquiry</a>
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
                        <a href="/privacy-policy">Privacy Policy</a>
                    </div>
                </div>

            </div>
        </footer>
    )
}

export default Footer