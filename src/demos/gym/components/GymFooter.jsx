import { getGymWhatsAppLink } from '../gymWhatsApp'


function GymFooter() {
    const currentYear = new Date().getFullYear()

    const quickLinks = [
        { label: 'Home', href: '#home' },
        { label: 'About Us', href: '#about' },
        { label: 'Programs', href: '#programs' },
        { label: 'Membership', href: '#membership' },
        { label: 'Gallery', href: '#gallery' },
    ]

    const programs = [
        'Strength Training',
        'Personal Training',
        'Functional Fitness',
        'Cardio & Conditioning',
    ]

    return (
        <footer className="gym-footer">

            <div className="gym-container">

                <div className="gym-footer-main">

                    <div className="gym-footer-brand">
                        <a href="#home" className="gym-logo">
                            <span className="gym-logo-mark">IC</span>

                            <span className="gym-logo-text">
                                IRON<span>CORE</span>
                                <small>FITNESS CLUB</small>
                            </span>
                        </a>

                        <p>
                            Built Stronger. Live Better.
                            Discover a training environment designed
                            to help you move forward with confidence.
                        </p>

                        <div className="gym-footer-socials">
                            <a href="https://www.instagram.com/prashik.dev/"
                               target="_blank"
                               rel="noreferrer"
                               aria-label="Instagram">
                                IG
                            </a>

                            <a href="https://www.linkedin.com/in/prashik-wankhade/"
                               target="_blank"
                               rel="noreferrer"
                               aria-label="Facebook">
                                FB
                            </a>

                            <a href="https://www.youtube.com/"
                               target="_blank"
                               rel="noreferrer"
                               aria-label="YouTube">
                                YT
                            </a>
                        </div>
                    </div>

                    <div className="gym-footer-column">
                        <h3>QUICK LINKS</h3>

                        {quickLinks.map((link) => (
                            <a href={link.href} key={link.label}>
                                {link.label}
                            </a>
                        ))}
                    </div>

                    <div className="gym-footer-column">
                        <h3>OUR PROGRAMS</h3>

                        {programs.map((program) => (
                            <a href="#programs" key={program}>
                                {program}
                            </a>
                        ))}
                    </div>

                    <div className="gym-footer-column gym-footer-contact">
                        <h3>GET IN TOUCH</h3>

                        <p>
                            Have questions about membership?
                            We'd love to hear from you.
                        </p>

                        <a
                            href={getGymWhatsAppLink(
                                "Hello IronCore Fitness! I would like to know more about your gym and membership options."
                            )}
                            className="gym-footer-contact-link"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Contact Our Team ↗
                        </a>

                        <span className="gym-footer-location">
                            Location: Add gym address
                        </span>
                    </div>

                </div>

                <div className="gym-footer-bottom">
                    <p>
                        © {currentYear} IronCore Fitness.
                        All rights reserved.
                    </p>

                    <a href="#home" className="gym-back-top">
                        BACK TO TOP ↑
                    </a>
                </div>

            </div>

        </footer>
    )
}

export default GymFooter
