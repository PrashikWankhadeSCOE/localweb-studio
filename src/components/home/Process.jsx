function Process() {
    const steps = [
        {
            number: '01',
            title: 'Discovery',
            description:
                'We understand your business, target customers, goals and website requirements.',
        },
        {
            number: '02',
            title: 'Planning',
            description:
                'We plan the website structure, content, features and visual direction.',
        },
        {
            number: '03',
            title: 'Development',
            description:
                'We design, develop and test your website across different devices.',
        },
        {
            number: '04',
            title: 'Launch',
            description:
                'We publish your website and help you get started with your new digital presence.',
        },
    ]

    return (
        <section className="process section">
            <div className="container">

                <div className="process__header">
                    <span className="process__eyebrow">HOW WE WORK</span>
                    <h2>A Simple Process. A Better Website.</h2>
                    <p>
                        From the first conversation to launch, we keep the process
                        straightforward and transparent.
                    </p>
                </div>

                <div className="process__grid">
                    {steps.map((step) => (
                        <article className="process__card" key={step.number}>
                            <span className="process__number">{step.number}</span>
                            <div className="process__line"></div>
                            <h3>{step.title}</h3>
                            <p>{step.description}</p>
                        </article>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default Process