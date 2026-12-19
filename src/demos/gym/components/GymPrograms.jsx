
function GymPrograms() {
    const programs = [
        {
            number: '01',
            title: 'Strength Training',
            description: 'Build strength, improve endurance and develop a stronger foundation.',
            image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=85',
            category: 'BUILD STRENGTH',
        },
        {
            number: '02',
            title: 'Personal Training',
            description: 'Get personalised coaching and a training plan aligned with your goals.',
            image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=85',
            category: 'TRAIN SMARTER',
        },
        {
            number: '03',
            title: 'Functional Fitness',
            description: 'Improve mobility, coordination and everyday physical performance.',
            image: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=900&q=85',
            category: 'MOVE BETTER',
        },
        {
            number: '04',
            title: 'Cardio & Conditioning',
            description: 'Improve stamina and build a stronger cardiovascular foundation.',
            image: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=900&q=85',
            category: 'PUSH LIMITS',
        },
    ]

    return (
        <section className="gym-programs gym-section" id="programs">
            <div className="gym-container">

                <div className="gym-programs-heading">
                    <div>
                        <span className="gym-eyebrow">
                            TRAIN WITH PURPOSE
                        </span>

                        <h2>
                            FIND YOUR <span className="gym-accent">STRENGTH.</span>
                        </h2>
                    </div>

                    <p>
                        Discover training experiences designed to
                        help you build strength, improve performance
                        and reach your fitness goals.
                    </p>
                </div>

                <div className="gym-programs-grid">
                    {programs.map((program) => (
                        <article
                            className="gym-program-card"
                            key={program.number}
                        >
                            <div className="gym-program-image">
                                <img
                                    src={program.image}
                                    alt={program.title}
                                    loading="lazy"
                                />

                                <span className="gym-program-number">
                                    {program.number}
                                </span>

                                <span className="gym-program-category">
                                    {program.category}
                                </span>
                            </div>

                            <div className="gym-program-info">
                                <h3>{program.title}</h3>

                                <p>{program.description}</p>

                                <a href="#contact">
                                    ENQUIRE NOW <span>↗</span>
                                </a>
                            </div>
                        </article>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default GymPrograms
