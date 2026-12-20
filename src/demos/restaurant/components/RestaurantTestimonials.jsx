
const testimonials = [
    {
        id: 1,
        name: 'Aarav Mehta',
        role: 'DINING GUEST',
        quote: 'An absolutely beautiful dining experience. The ambience, presentation and attention to detail made the evening feel truly special.',
        initial: 'A',
    },
    {
        id: 2,
        name: 'Ananya Sharma',
        role: 'DINING GUEST',
        quote: 'Every detail felt thoughtfully planned. From the warm welcome to the beautifully presented dishes, it was an evening to remember.',
        initial: 'A',
    },
    {
        id: 3,
        name: 'Rohan Desai',
        role: 'DINING GUEST',
        quote: 'A wonderful atmosphere, delightful food and attentive hospitality. A place I would love to visit again.',
        initial: 'R',
    },
]

function RestaurantTestimonials() {
    return (
        <section
            className="restaurant-testimonials restaurant-section"
            id="testimonials"
        >

            <div className="restaurant-container">

                <div className="restaurant-testimonials-heading">

                    <span className="restaurant-eyebrow">
                        GUEST EXPERIENCES
                    </span>

                    <h2>
                        Words from
                        <span>Our Guests.</span>
                    </h2>

                    <p>
                        The moments that matter most are the ones
                        our guests take with them.
                    </p>

                </div>

                <div className="restaurant-testimonials-grid">

                    {testimonials.map((item, index) => (
                        <article
                            className={`restaurant-testimonial-card ${
                                index === 1 ? 'featured' : ''
                            }`}
                            key={item.id}
                        >

                            <div className="restaurant-testimonial-quote">
                                “
                            </div>

                            <div
                                className="restaurant-testimonial-stars"
                                aria-label="Illustrative five out of five stars"
                            >
                                ★★★★★
                            </div>

                            <p className="restaurant-testimonial-text">
                                {item.quote}
                            </p>

                            <div className="restaurant-testimonial-divider"></div>

                            <div className="restaurant-testimonial-author">

                                <div className="restaurant-testimonial-avatar">
                                    {item.initial}
                                </div>

                                <div>
                                    <h3>{item.name}</h3>
                                    <span>{item.role}</span>
                                </div>

                            </div>

                        </article>
                    ))}

                </div>

                <p className="restaurant-testimonial-disclaimer">
                    Illustrative sample testimonials for demonstration purposes.
                </p>

            </div>

        </section>
    )
}

export default RestaurantTestimonials
