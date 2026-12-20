
import '../styles/salon-hero.css'

function SalonHero() {
    return (
        <section className="salon-hero">

            <div className="salon-hero-image">
                <img
                    src="/images/aura-hero.png"
                    alt="Luxury beauty portrait featuring elegant styling at Aura Studio"
                />
            </div>

            <div className="salon-hero-overlay" />

            <div className="salon-container salon-hero-content">

                <span className="salon-hero-eyebrow">
                    BEAUTY · STYLE · CONFIDENCE
                </span>

                <h1>
                    Your Style.
                    <span>Your Aura.</span>
                </h1>

                <p>
                    A premium destination for beauty, grooming
                    and bridal artistry. Discover a style that
                    celebrates the best version of you.
                </p>

                <div className="salon-hero-actions">

                    <a
                        href="#services"
                        className="salon-btn salon-hero-primary"
                    >
                        Explore Our Services
                        <span>→</span>
                    </a>

                    <a
                        href="#contact"
                        className="salon-btn salon-hero-secondary"
                    >
                        Book An Appointment
                    </a>

                </div>

                <div className="salon-hero-bottom">
                    <span>01 — BEAUTY</span>
                    <span>02 — GROOMING</span>
                    <span>03 — BRIDAL</span>
                </div>

            </div>

        </section>
    )
}

export default SalonHero
