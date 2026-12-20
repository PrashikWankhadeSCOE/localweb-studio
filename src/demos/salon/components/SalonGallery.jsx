
import '../styles/salon-gallery.css'
const galleryImages = [
    {
        image: 'https://plus.unsplash.com/premium_photo-1724762178439-1f93ad3f3cb6?q=80&w=2004&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D?auto=format&fit=crop&w=900&q=85',
        alt: 'Premium salon interior and styling stations',
        category: 'THE SPACE',
    },
    {
        image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=85',
        alt: 'Professional barber grooming service',
        category: 'MEN’S GROOMING',
    },
    {
        image: 'https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=900&q=85',
        alt: 'Elegant beauty portrait',
        category: 'BEAUTY',
    },
    {
        image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85',
        alt: 'Fashion-inspired beauty and styling',
        category: 'PERSONAL STYLE',
    },
    {
        image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=85',
        alt: 'Professional beauty portrait',
        category: 'MAKEUP ARTISTRY',
    },
    {
        image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85',
        alt: 'Traditional Indian wedding celebration',
        category: 'BRIDAL MOMENTS',
    },
    {
        image: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=900&q=85',
        alt: 'Beautiful wedding celebration',
        category: 'BRIDAL BEAUTY',
    },
]


function SalonGallery() {
    return (
        <section className="salon-gallery salon-section" id="gallery">
            <div className="salon-container">

                <div className="salon-gallery-heading">
                    <span className="salon-eyebrow">A GLIMPSE OF AURA</span>

                    <h2>
                        Beauty in Every
                        <br />
                        <span>Little Detail.</span>
                    </h2>

                    <p>
                        Explore our world of beauty, creativity and
                        personalised artistry.
                    </p>
                </div>

                <div className="salon-gallery-grid">
                    {galleryImages.map((item, index) => (
                        <div
                            className={`salon-gallery-item salon-gallery-item-${index + 1}`}
                            key={item.image}
                        >
                            <img
                                src={item.image}
                                alt={item.alt}
                                loading="lazy"
                            />

                            <div className="salon-gallery-overlay">
                                <span>{item.category}</span>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default SalonGallery
