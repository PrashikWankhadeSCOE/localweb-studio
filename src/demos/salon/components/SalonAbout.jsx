
import '../styles/salon-about.css'

function SalonAbout() {
    const values = [
        {
            number: '01',
            title: 'Personalised Care',
            description:
                'Every client is unique. We tailor our services to your style, preferences and personality.',
        },
        {
            number: '02',
            title: 'Expert Artistry',
            description:
                'Our approach combines creativity, attention to detail and a passion for beautiful results.',
        },
        {
            number: '03',
            title: 'Inclusive Beauty',
            description:
                'A welcoming space for everyone, celebrating individuality through beauty and self-expression.',
        },
    ]

    return (
        <section className="salon-about salon-section" id="about">

            <div className="salon-container">

                <div className="salon-about-grid">

                    {/* Image Side */}

                    <div className="salon-about-images">

                        <div className="salon-about-image-main">
                            <img
                                src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1000&q=85"
                                alt="Beautiful modern salon interior"
                            />
                        </div>

                        <div className="salon-about-image-small">
                            <img
                                src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=600&q=85"
                                alt="Professional hair styling at a salon"
                            />
                        </div>

                        <div className="salon-about-image-caption">
                            <span>THE AURA EXPERIENCE</span>
                        </div>

                    </div>

                    {/* Content Side */}

                    <div className="salon-about-content">

                        <span className="salon-eyebrow">
                            A LITTLE ABOUT US
                        </span>

                        <h2>
                            Beauty Is Personal.
                            <span>So Are We.</span>
                        </h2>

                        <p className="salon-about-intro">
                            At Aura Studio, we believe beauty is more
                            than appearance. It is about feeling
                            confident, expressing yourself and
                            embracing what makes you unique.
                        </p>

                        <p className="salon-about-description">
                            From everyday grooming and contemporary
                            hairstyling to special occasion beauty
                            and bridal artistry, we bring together
                            creativity, care and thoughtful
                            attention to detail in one welcoming space.
                        </p>

                        {/* Brand Values */}

                        <div className="salon-about-values">

                            {values.map((value) => (
                                <div
                                    className="salon-about-value"
                                    key={value.number}
                                >
                                    <span className="salon-about-value-number">
                                        {value.number}
                                    </span>

                                    <div>
                                        <h3>{value.title}</h3>
                                        <p>{value.description}</p>
                                    </div>
                                </div>
                            ))}

                        </div>

                        <a
                            href="#services"
                            className="salon-btn salon-about-btn"
                        >
                            Discover Our Services
                            <span>→</span>
                        </a>

                    </div>

                </div>

            </div>

        </section>
    )
}

export default SalonAbout
