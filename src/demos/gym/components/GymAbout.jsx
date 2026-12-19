
function GymAbout() {
    const highlights = [
        {
            number: '01',
            title: 'Expert Coaching',
            description: 'Get guidance from trainers who understand your fitness journey.',
        },
        {
            number: '02',
            title: 'Premium Facilities',
            description: 'Train with quality equipment in a motivating environment.',
        },
        {
            number: '03',
            title: 'Results That Matter',
            description: 'Follow a structured approach designed around your goals.',
        },
    ]

    return (
        <section className="gym-about gym-section" id="about">
            <div className="gym-container gym-about-grid">

                <div className="gym-about-image">
                    <img
                        src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=85"
                        alt="Premium gym training facility"
                    />

                    <div className="gym-about-image-label">
                        <span>IRONCORE</span>
                        <strong>BUILT FOR MORE.</strong>
                    </div>
                </div>

                <div className="gym-about-content">
                    <span className="gym-eyebrow">
                        ABOUT IRONCORE
                    </span>

                    <h2>
                        MORE THAN A GYM.
                        <br />
                        <span className="gym-accent">
                            A STRONGER YOU.
                        </span>
                    </h2>

                    <p className="gym-about-intro">
                        At IronCore Fitness, we believe strength is
                        built through consistency, discipline and
                        the right environment.
                    </p>

                    <p>
                        Whether you're beginning your fitness journey
                        or pushing towards your next personal best,
                        our training environment is designed to help
                        you move forward with confidence.
                    </p>

                    <div className="gym-about-highlights">
                        {highlights.map((item) => (
                            <div
                                className="gym-about-highlight"
                                key={item.number}
                            >
                                <span className="gym-about-number">
                                    {item.number}
                                </span>

                                <div>
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <a href="#programs" className="gym-btn">
                        Discover Our Programs
                    </a>
                </div>

            </div>
        </section>
    )
}

export default GymAbout
