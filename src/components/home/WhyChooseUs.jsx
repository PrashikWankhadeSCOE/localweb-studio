function WhyChooseUs() {
    const reasons = [
        {
            number: '01',
            title: 'Personal Attention',
            description:
                'We take time to understand your business, your customers and what you want your website to achieve.',
        },
        {
            number: '02',
            title: 'Modern Design',
            description:
                'Clean, professional designs that create a strong first impression and build customer confidence.',
        },
        {
            number: '03',
            title: 'Mobile-First Experience',
            description:
                'Your website will be designed to work smoothly across smartphones, tablets and desktops.',
        },
        {
            number: '04',
            title: 'Clear Communication',
            description:
                'Stay informed throughout the project with transparent discussions and clearly defined deliverables.',
        },
    ]

    return (
        <section className="why section">
            <div className="container">

                <div className="why__layout">

                    <div className="why__intro">
                        <span className="why__eyebrow">WHY LOCALWEB STUDIO</span>

                        <h2>
                            A Website Partner That Understands Your Business.
                        </h2>

                        <p>
                            Building a website should feel simple and collaborative.
                            We focus on thoughtful design, practical solutions and
                            experiences that support your business goals.
                        </p>

                        <a href="/contact" className="why__link">
                            Let's Discuss Your Project <span>↗</span>
                        </a>
                    </div>

                    <div className="why__list">
                        {reasons.map((reason) => (
                            <article className="why__item" key={reason.number}>
                                <span className="why__number">{reason.number}</span>

                                <div>
                                    <h3>{reason.title}</h3>
                                    <p>{reason.description}</p>
                                </div>
                            </article>
                        ))}
                    </div>

                </div>

            </div>
        </section>
    )
}

export default WhyChooseUs