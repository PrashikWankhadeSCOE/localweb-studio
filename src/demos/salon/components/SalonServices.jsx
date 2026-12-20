
import '../styles/salon-services.css'

const services = [
    {
        number: '01',
        title: 'Hair Styling & Treatments',
        description:
            'From precision haircuts to nourishing treatments, discover hair care tailored to your style.',
        image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=85',
        imageAlt: 'Professional hair styling',
        category: 'HAIR CARE',
    },
    {
        number: '02',
        title: 'Hair Colour & Highlights',
        description:
            'Refresh your look with beautiful colour, dimensional highlights and personalised techniques.',
        image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=900&q=85',
        imageAlt: 'Modern hair colour and styling',
        category: 'COLOUR STUDIO',
    },
    {
        number: '03',
        title: "Men's Grooming",
        description:
            'Modern haircuts, beard styling and grooming essentials designed around your personality.',
        image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=85',
        imageAlt: "Men's grooming service",
        category: 'GROOMING',
    },
    {
        number: '04',
        title: 'Skin & Facial Treatments',
        description:
            'Enjoy refreshing facial experiences and thoughtful skincare treatments for a radiant look.',
        image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85',
        imageAlt: 'Relaxing facial treatment',
        category: 'SKIN & WELLNESS',
    },
    {
        number: '05',
        title: 'Makeup & Occasion Styling',
        description:
            'Beautiful makeup and polished styling for celebrations, events and memorable occasions.',
        image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=85',
        imageAlt: 'Professional makeup artistry',
        category: 'MAKEUP STUDIO',
    },
    {
        number: '06',
        title: 'Bridal Beauty',
        description:
            'Thoughtfully curated bridal beauty experiences for your most special moments.',
        image: 'https://images.unsplash.com/photo-1717341829793-7dd4390e59e7?auto=format&fit=crop&w=900&q=85',
        imageAlt: 'Bridal beauty and makeup',
        category: 'BRIDAL',
    },
]

function SalonServices() {
    return (
        <section className="salon-services salon-section" id="services">

            <div className="salon-container">

                {/* Section heading */}

                <div className="salon-services-heading">

                    <div>
                        <span className="salon-eyebrow">
                            THE ART OF SELF-CARE
                        </span>

                        <h2>
                            Beauty Services,
                            <span>Beautifully Personal.</span>
                        </h2>
                    </div>

                    <p>
                        Whether it is a fresh new look, everyday grooming
                        or a special celebration, discover services
                        designed around you.
                    </p>

                </div>

                {/* Service cards */}

                <div className="salon-services-grid">

                    {services.map((service) => (
                        <article
                            className="salon-service-card"
                            key={service.number}
                        >

                            <div className="salon-service-image">

                                <img
                                    src={service.image}
                                    alt={service.imageAlt}
                                    loading="lazy"
                                />

                                <span className="salon-service-number">
                                    {service.number}
                                </span>

                            </div>

                            <div className="salon-service-content">

                                <span className="salon-service-category">
                                    {service.category}
                                </span>

                                <h3>{service.title}</h3>

                                <p>{service.description}</p>

                                <a href="#contact">
                                    Explore Service
                                    <span>→</span>
                                </a>

                            </div>

                        </article>
                    ))}

                </div>

                {/* Bottom CTA */}

                <div className="salon-services-bottom">

                    <p>
                        Not sure which service is right for you?
                        Let's find your perfect experience.
                    </p>

                    <a href="#contact" className="salon-btn">
                        Book A Consultation
                        <span>→</span>
                    </a>

                </div>

            </div>

        </section>
    )
}

export default SalonServices
