function TrustSection() {
    const benefits = [
        {
            number: '01',
            title: 'Built for Your Business',
            description:
                'Every website is designed around your business goals and customer needs.',
        },
        {
            number: '02',
            title: 'Designed for Every Screen',
            description:
                'Responsive experiences that look professional on mobiles, tablets and desktops.',
        },
        {
            number: '03',
            title: 'Focused on Growth',
            description:
                'Clear layouts and strong calls to action that help visitors connect with your business.',
        },
    ]

    return (
        <section className="trust section">
            <div className="container">

                <div className="trust__intro">
                    <span className="trust__eyebrow">THE LOCALWEB DIFFERENCE</span>
                    <h2>
                        More Than a Website.
                        <span> A Better Business Presence.</span>
                    </h2>
                </div>

                <div className="trust__grid">
                    {benefits.map((benefit) => (
                        <article className="trust__card" key={benefit.number}>
                            <span className="trust__number">{benefit.number}</span>
                            <h3>{benefit.title}</h3>
                            <p>{benefit.description}</p>
                        </article>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default TrustSection