
function GymTestimonials() {
    const testimonials = [
        {
            name: 'Rahul Sharma',
            role: 'Strength Training',
            initials: 'RS',
            review: 'The training environment and structured programs make it easier to stay consistent. Every session motivates me to improve.',
        },
        {
            name: 'Ananya Desai',
            role: 'Personal Training',
            initials: 'AD',
            review: 'I appreciate the personalised approach and the attention to proper technique. It has made my fitness journey more focused.',
        },
        {
            name: 'Arjun Mehta',
            role: 'Fitness & Conditioning',
            initials: 'AM',
            review: 'A motivating environment with a great focus on training. I enjoy having a clear routine and goals to work towards.',
        },
    ]

    return (
        <section className="gym-testimonials gym-section" id="testimonials">
            <div className="gym-container">

                <div className="gym-testimonials-heading">
                    <span className="gym-eyebrow">
                        MEMBER EXPERIENCES
                    </span>

                    <h2>
                        STRONGER <span className="gym-accent">TOGETHER.</span>
                    </h2>

                    <p>
                        A supportive training environment can make
                        every step of your fitness journey count.
                    </p>
                </div>

                <div className="gym-testimonials-grid">
                    {testimonials.map((item) => (
                        <article
                            className="gym-testimonial-card"
                            key={item.name}
                        >
                            <div className="gym-testimonial-stars" aria-label="Five out of five stars">
                                ★★★★★
                            </div>

                            <p className="gym-testimonial-review">
                                "{item.review}"
                            </p>

                            <div className="gym-testimonial-divider"></div>

                            <div className="gym-testimonial-author">
                                <div className="gym-testimonial-avatar">
                                    {item.initials}
                                </div>

                                <div>
                                    <h3>{item.name}</h3>
                                    <span>{item.role}</span>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default GymTestimonials
