function Pricing() {
    const packages = [
        {
            number: '01',
            name: 'Starter',
            description: 'A professional starting point for small businesses.',
            features: [
                'Professional website design',
                'Mobile-responsive layout',
                'Essential business information',
                'Contact and WhatsApp integration',
            ],
            label: 'For businesses getting started',
            featured: false,
        },
        {
            number: '02',
            name: 'Business',
            description: 'A complete website to strengthen your online presence.',
            features: [
                'Everything in Starter',
                'Multiple website pages',
                'Services and project sections',
                'Enquiry form integration',
                'Basic SEO setup',
            ],
            label: 'For growing businesses',
            featured: true,
        },
        {
            number: '03',
            name: 'Premium',
            description: 'A tailored digital experience for ambitious businesses.',
            features: [
                'Everything in Business',
                'Custom design experience',
                'Advanced website sections',
                'Enhanced interactions',
                'Priority project support',
            ],
            label: 'For businesses wanting more',
            featured: false,
        },
    ]

    return (
        <section className="pricing section">
            <div className="container">

                <div className="pricing__header">
                    <span className="pricing__eyebrow">OUR PACKAGES</span>
                    <h2>Choose the Right Starting Point.</h2>
                    <p>
                        Every business is different. Explore our website packages
                        and find the right direction for your goals.
                    </p>
                </div>

                <div className="pricing__grid">
                    {packages.map((item) => (
                        <article
                            className={`pricing__card ${
                                item.featured ? 'pricing__card--featured' : ''
                            }`}
                            key={item.number}
                        >
                            <span className="pricing__number">{item.number}</span>

                            <h3>{item.name}</h3>
                            <p className="pricing__description">{item.description}</p>

                            <div className="pricing__divider"></div>

                            <span className="pricing__features-label">
                PACKAGE HIGHLIGHTS
              </span>

                            <ul className="pricing__features">
                                {item.features.map((feature) => (
                                    <li key={feature}>
                                        <span aria-hidden="true">✓</span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <div className="pricing__footer">
                                <span>{item.label}</span>
                                <a href="/contact">
                                    Discuss Package <span aria-hidden="true">↗</span>
                                </a>
                            </div>
                        </article>
                    ))}
                </div>

                <p className="pricing__note">
                    Final pricing and project scope will be confirmed after
                    understanding your business requirements.
                </p>

            </div>
        </section>
    )
}

export default Pricing