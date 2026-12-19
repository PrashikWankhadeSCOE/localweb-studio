
function GymMembership() {
    const plans = [
        {
            name: 'Essential',
            subtitle: 'A strong start to your fitness journey.',
            price: '₹1,499',
            period: '/ month',
            features: [
                'Full gym access',
                'Standard equipment access',
                'Locker facilities',
                'Basic fitness assessment',
            ],
            featured: false,
            button: 'Choose Essential',
        },
        {
            name: 'Performance',
            subtitle: 'For those ready to push further.',
            price: '₹2,499',
            period: '/ month',
            features: [
                'Everything in Essential',
                'Personal training consultation',
                'Group training sessions',
                'Monthly progress tracking',
                'Priority equipment access',
            ],
            featured: true,
            button: 'Choose Performance',
        },
        {
            name: 'Elite',
            subtitle: 'A more personalised fitness experience.',
            price: '₹3,999',
            period: '/ month',
            features: [
                'Everything in Performance',
                'Personal training sessions',
                'Custom fitness guidance',
                'Nutrition guidance',
                'Premium locker facilities',
            ],
            featured: false,
            button: 'Choose Elite',
        },
    ]

    return (
        <section className="gym-membership gym-section" id="membership">
            <div className="gym-container">

                <div className="gym-membership-heading">
                    <span className="gym-eyebrow">
                        MEMBERSHIP OPTIONS
                    </span>

                    <h2>
                        INVEST IN <span className="gym-accent">YOURSELF.</span>
                    </h2>

                    <p>
                        Choose a membership that matches your goals
                        and take the next step towards a stronger you.
                    </p>
                </div>

                <div className="gym-membership-grid">
                    {plans.map((plan) => (
                        <article
                            key={plan.name}
                            className={`gym-plan-card ${
                                plan.featured ? 'gym-plan-featured' : ''
                            }`}
                        >
                            {plan.featured && (
                                <span className="gym-plan-badge">
                                    MOST POPULAR
                                </span>
                            )}

                            <div className="gym-plan-top">
                                <h3>{plan.name}</h3>
                                <p>{plan.subtitle}</p>
                            </div>

                            <div className="gym-plan-price">
                                <strong>{plan.price}</strong>
                                <span>{plan.period}</span>
                            </div>

                            <div className="gym-plan-divider"></div>

                            <ul>
                                {plan.features.map((feature) => (
                                    <li key={feature}>
                                        <span>✓</span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <a
                                href="#contact"
                                className={`gym-btn ${
                                    plan.featured ? '' : 'gym-btn-outline'
                                }`}
                            >
                                {plan.button}
                            </a>
                        </article>
                    ))}
                </div>

                <p className="gym-membership-note">
                    Need help choosing? Contact our team to find the
                    right membership for your fitness goals.
                </p>

            </div>
        </section>
    )
}

export default GymMembership
