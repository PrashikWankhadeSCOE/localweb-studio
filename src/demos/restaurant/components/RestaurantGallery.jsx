
const galleryImages = [
    {
        id: 1,
        title: 'The Dining Room',
        category: 'AMBIENCE',
        image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=90',
        className: 'gallery-large',
    },
    {
        id: 2,
        title: 'Culinary Art',
        category: 'CUISINE',
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=85',
        className: 'gallery-small',
    },
    {
        id: 3,
        title: 'An Elegant Setting',
        category: 'EXPERIENCE',
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=85',
        className: 'gallery-small',
    },
    {
        id: 6,
        title: 'Evening at The Grand Table',
        category: 'AMBIENCE',
        image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=90',
        className: 'gallery-wide',
    },
    {
        id: 4,
        title: 'Made with Passion',
        category: 'CRAFTSMANSHIP',
        image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=85',
        className: 'gallery-small',
    },
    {
        id: 5,
        title: 'A Taste of Excellence',
        category: 'CUISINE',
        image: 'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85',
        className: 'gallery-small',
    },
    {
        id: 7,
        title: 'The Perfect Evening',
        category: 'DINING EXPERIENCE',
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85',
        className: 'gallery-wide',
    },
]


function RestaurantGallery() {
    return (
        <section className="restaurant-gallery restaurant-section" id="gallery">

            <div className="restaurant-container">

                <div className="restaurant-gallery-heading">

                    <span className="restaurant-eyebrow">
                        A GLIMPSE INTO OUR WORLD
                    </span>

                    <h2>
                        Moments Worth
                        <span>Remembering.</span>
                    </h2>

                    <p>
                        From beautiful surroundings to thoughtfully
                        crafted plates, discover the details that make
                        every visit special.
                    </p>

                </div>

                <div className="restaurant-gallery-grid">

                    {galleryImages.map((item) => (
                        <article
                            className={`restaurant-gallery-item ${item.className}`}
                            key={item.id}
                        >

                            <img
                                src={item.image}
                                alt={item.title}
                                loading="lazy"
                            />

                            <div className="restaurant-gallery-overlay">

                                <span>{item.category}</span>

                                <h3>{item.title}</h3>

                                <div className="restaurant-gallery-overlay-line"></div>

                            </div>

                        </article>
                    ))}

                </div>

            </div>

        </section>
    )
}

export default RestaurantGallery
