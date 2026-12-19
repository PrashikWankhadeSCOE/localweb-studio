function Services() {
    const services = [
        {
            number: '01',
            title: 'Business Websites',
            description:
                'Professional websites that introduce your business, showcase your services and help customers contact you.',
            tag: 'For Local Businesses',
        },
        {
            number: '02',
            title: 'Restaurant Websites',
            description:
                'Beautiful restaurant websites with menus, location details and easy enquiry options.',
            tag: 'For Restaurants & Cafes',
        },
        {
            number: '03',
            title: 'Gym & Fitness Websites',
            description:
                'Modern fitness websites designed to highlight memberships, facilities and training programmes.',
            tag: 'For Gyms & Trainers',
        },
        {
            number: '04',
            title: 'Salon & Beauty Websites',
            description:
                'Elegant websites that showcase treatments, services, pricing and appointment enquiries.',
            tag: 'For Salons & Studios',
        },
    ]

    return (
        <section className="services section">
            <div className="container">

                <div className="services__header">
                    <div>
                        <span className="services__eyebrow">WHAT WE DO</span>
                        <h2>Digital Solutions for Your Business.</h2>
                    </div>

                    <p>
                        From your first website to a complete digital presence,
                        we create experiences that help your business stand out.
                    </p>
                </div>

                <div className="services__grid">
                    {services.map((service) => (
                        <article className="services__card" key={service.number}>
                            <span className="services__number">{service.number}</span>

                            <div>
                                <h3>{service.title}</h3>
                                <p>{service.description}</p>
                            </div>

                            <div className="services__footer">
                                <span>{service.tag}</span>
                                <span aria-hidden="true">↗</span>
                            </div>
                        </article>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default Services