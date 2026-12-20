
function SalonFooter() {
    return (
        <footer className="salon-footer">

            <div className="salon-container">

                <div className="salon-footer-main">

                    {/* Brand */}
                    <div className="salon-footer-brand">
                        <a href="#home" className="salon-footer-logo">
                            AURA
                            <span>STUDIO</span>
                        </a>

                        <p className="salon-footer-tagline">
                            Beauty. Style. Confidence.
                        </p>

                        <p className="salon-footer-description">
                            A space where beauty meets artistry.
                            Discover personalised beauty, modern styling
                            and thoughtful care at Aura Studio.
                        </p>
                        <div className="salon-footer-social">
                            <a
                                href="https://www.instagram.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Instagram"
                                className="salon-social-icon"
                            >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <rect x="3" y="3" width="18" height="18" rx="5" />
                                    <circle cx="12" cy="12" r="4" />
                                    <circle cx="18" cy="6" r="1" />
                                </svg>
                            </a>

                            <a
                                href="https://www.facebook.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Facebook"
                                className="salon-social-icon"
                            >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M14 21v-8h3l.5-4H14V7c0-1.2.4-2 2-2h1.5V1.5C16.7 1.3 15.8 1.2 15 1.2c-3.3 0-5 2-5 5.5V9H7v4h3v8z" />
                                </svg>
                            </a>
                        </div>
                    </div>


                    {/* Quick Links */}
                    <div className="salon-footer-column">
                        <h4>Explore</h4>

                        <ul>
                            <li><a href="#home">Home</a></li>
                            <li><a href="#about">About Us</a></li>
                            <li><a href="#services">Our Services</a></li>
                            <li><a href="#bridal">Bridal Studio</a></li>
                            <li><a href="#gallery">Gallery</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div className="salon-footer-column">
                        <h4>Our Services</h4>

                        <ul>
                            <li><a href="#services">Hair Styling</a></li>
                            <li><a href="#services">Hair Colour</a></li>
                            <li><a href="#services">Men's Grooming</a></li>
                            <li><a href="#services">Skin & Facial</a></li>
                            <li><a href="#services">Makeup Artistry</a></li>
                            <li><a href="#bridal">Bridal Beauty</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="salon-footer-column salon-footer-contact">
                        <h4>Get In Touch</h4>

                        <div className="salon-footer-contact-item">
                            <span>LOCATION</span>
                            <p>Pune, Maharashtra, India</p>
                        </div>

                        <div className="salon-footer-contact-item">
                            <span>WHATSAPP</span>
                            <a href="https://wa.me/918626045643" target="_blank" rel="noreferrer">
                                Connect With Us
                            </a>
                        </div>

                        <div className="salon-footer-contact-item">
                            <span>OPENING HOURS</span>
                            <p>Monday – Sunday</p>
                            <p>10:00 AM – 8:00 PM</p>
                        </div>
                    </div>
                </div>

                <div className="salon-footer-bottom">
                    <p>
                        © {new Date().getFullYear()} Aura Studio.
                        All Rights Reserved.
                    </p>

                    <a href="/privacy-policy">
                        Privacy Policy
                    </a>

                    <span>Beauty. Style. Confidence.</span>
                </div>

            </div>

        </footer>
    )
}

export default SalonFooter
