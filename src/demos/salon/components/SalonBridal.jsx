
import '../styles/salon-bridal.css'

const bridalServices = [
    {
        title: 'Bridal Makeup',
        description:
            'A personalised bridal look designed to complement your features, outfit and wedding vision.',
    },
    {
        title: 'Pre-Bridal Beauty',
        description:
            'A thoughtful collection of beauty and grooming experiences as you prepare for your special day.',
    },
    {
        title: 'Wedding Occasion Styling',
        description:
            'Beautiful makeup and hairstyling for engagements, receptions and wedding celebrations.',
    },
]

const bridalPackages = [
    {
        name: 'The Essential',
        subtitle: 'BEAUTIFUL BEGINNINGS',
        description:
            'A refined beauty experience for intimate celebrations.',
        features: [
            'Personalised makeup consultation',
            'Professional makeup application',
            'Basic hairstyling',
            'Finishing and touch-ups',
        ],
        featured: false,
    },
    {
        name: 'The Signature',
        subtitle: 'OUR SIGNATURE EXPERIENCE',
        description:
            'A more detailed experience for your most memorable moments.',
        features: [
            'Detailed bridal consultation',
            'Premium bridal makeup',
            'Personalised hairstyling',
            'Draping assistance',
            'Pre-event beauty planning',
        ],
        featured: true,
    },
    {
        name: 'The Grand',
        subtitle: 'THE COMPLETE EXPERIENCE',
        description:
            'An extended beauty experience for your wedding celebrations.',
        features: [
            'Complete bridal consultation',
            'Luxury bridal makeup',
            'Customised hairstyling',
            'Draping and finishing',
            'Pre-bridal beauty planning',
            'Wedding occasion styling consultation',
        ],
        featured: false,
    },
]

function SalonBridal() {
    return (
        <section className="salon-bridal salon-section" id="bridal">

            {/* Bridal Introduction */}

            <div className="salon-container">

                <div className="salon-bridal-intro">

                    <div className="salon-bridal-image">

                        <img
                            src="https://images.openai.com/static-rsc-4/JCWbP79ZUZq4RUeKtyR7ewrS8G97FPby7SUlZVxsrSWZOD1Wd7qbD2Ku8Hv3O-fibQ7NkglxX-3OpNeW7t5uimY0xErX09-u-Z7J8Zs_bk6xXlkvWmZzdQPrR6opaZ943Qq91V6bwZ3LOnqSv_9azhz21UkRLJaX6ZxIchqWMB8?purpose=inline"
                            alt="Elegant traditional Indian bridal look"
                            loading="lazy"
                        />

                        <div className="salon-bridal-image-label">
                            <span>YOUR SPECIAL MOMENT</span>
                        </div>
                    </div>

                    <div className="salon-bridal-content">

                        <span className="salon-eyebrow">
                            THE BRIDAL EXPERIENCE
                        </span>

                        <h2>
                            Your Most Beautiful Day
                            <span>Begins Here.</span>
                        </h2>

                        <p>
                            Every bride deserves to feel extraordinary.
                            At Aura Studio, we bring together thoughtful
                            beauty planning, professional artistry and
                            personalised attention to create a look
                            that feels beautifully yours.
                        </p>

                        <div className="salon-bridal-services">

                            {bridalServices.map((service, index) => (
                                <div
                                    className="salon-bridal-service"
                                    key={service.title}
                                >
                                    <span>
                                        0{index + 1}
                                    </span>

                                    <div>
                                        <h3>{service.title}</h3>
                                        <p>{service.description}</p>
                                    </div>
                                </div>
                            ))}

                        </div>

                        <a
                            href="#contact"
                            className="salon-btn"
                        >
                            Enquire About Bridal Services
                            <span>→</span>
                        </a>

                    </div>

                </div>

            </div>

            {/* Bridal Packages */}

            <div className="salon-bridal-packages">

                <div className="salon-container">

                    <div className="salon-bridal-packages-heading">

                        <span className="salon-eyebrow">
                            CURATED FOR YOUR CELEBRATION
                        </span>

                        <h2>
                            Bridal Experiences,
                            <span>Made for You.</span>
                        </h2>

                        <p>
                            Explore our sample bridal experiences.
                            Each package can be personalised to suit
                            your celebration and preferences.
                        </p>

                    </div>

                    <div className="salon-bridal-packages-grid">

                        {bridalPackages.map((pkg) => (
                            <article
                                className={`salon-bridal-package ${pkg.featured ? 'salon-bridal-package-featured' : ''}`}
                                key={pkg.name}
                            >

                                <span className="salon-bridal-package-subtitle">
                                    {pkg.subtitle}
                                </span>

                                <h3>{pkg.name}</h3>

                                <p className="salon-bridal-package-description">
                                    {pkg.description}
                                </p>

                                <div className="salon-bridal-package-divider" />

                                <ul>
                                    {pkg.features.map((feature) => (
                                        <li key={feature}>
                                            <span>✦</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                <a
                                    href="#contact"
                                    className="salon-bridal-package-link"
                                >
                                    Enquire About This Package
                                    <span>→</span>
                                </a>

                            </article>
                        ))}

                    </div>

                    <p className="salon-bridal-disclaimer">
                        Package names and inclusions are illustrative
                        demo content. Final services and pricing can
                        be customised.
                    </p>

                </div>

            </div>

        </section>
    )
}

export default SalonBridal
