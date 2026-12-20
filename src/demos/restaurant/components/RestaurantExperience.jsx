
const experiences = [
    {
        id: 1,
        number: '01',
        title: 'Exceptional Ambience',
        description:
            'An atmosphere where warm lighting, elegant interiors and thoughtful details create the perfect setting for every occasion.',
        image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=85',
    },
    {
        id: 2,
        number: '02',
        title: 'Culinary Craftsmanship',
        description:
            'Every creation reflects a passion for quality ingredients, careful preparation and the art of bringing flavours together.',
        image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=85',
    },
    {
        id: 3,
        number: '03',
        title: 'Personalised Hospitality',
        description:
            'From your first welcome to your final course, thoughtful service makes every visit feel personal and memorable.',
        image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=85',
    },
]

function RestaurantExperience() {
    return (
        <section
            className="restaurant-experience restaurant-section"
            id="experience"
        >

            <div className="restaurant-container">

                <div className="restaurant-experience-heading">

                    <span className="restaurant-eyebrow">
                        THE GRAND TABLE EXPERIENCE
                    </span>

                    <h2>
                        More Than
                        <span>Just a Meal.</span>
                    </h2>

                    <p>
                        Every visit is an opportunity to enjoy exceptional
                        flavours, beautiful surroundings and hospitality
                        that makes you feel at home.
                    </p>

                </div>

                <div className="restaurant-experience-grid">

                    {experiences.map((item) => (
                        <article
                            className="restaurant-experience-card"
                            key={item.id}
                        >

                            <div className="restaurant-experience-image-wrap">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="restaurant-experience-image"
                                    loading="lazy"
                                />

                                <span className="restaurant-experience-number">
                                    {item.number}
                                </span>
                            </div>

                            <div className="restaurant-experience-content">

                                <h3>{item.title}</h3>

                                <p>{item.description}</p>

                                <span className="restaurant-experience-line"></span>

                            </div>

                        </article>
                    ))}

                </div>

            </div>

        </section>
    )
}

export default RestaurantExperience
