
import '../styles/salon-pricing.css'

const pricingCategories = [
    {
        title: 'Hair & Styling',
        subtitle: 'A little refresh, a whole new look.',
        services: [
            { name: "Men's Haircut", price: '₹500 onwards' },
            { name: "Women's Haircut", price: '₹800 onwards' },
            { name: 'Hair Spa', price: '₹1,200 onwards' },
            { name: 'Hair Colour', price: '₹2,500 onwards' },
            { name: 'Hair Styling', price: '₹1,000 onwards' },
        ],
    },
    {
        title: 'Skin & Beauty',
        subtitle: 'Feel refreshed. Look radiant.',
        services: [
            { name: 'Express Facial', price: '₹1,000 onwards' },
            { name: 'Luxury Facial', price: '₹2,500 onwards' },
            { name: 'Clean-up', price: '₹700 onwards' },
            { name: 'Manicure', price: '₹600 onwards' },
            { name: 'Pedicure', price: '₹800 onwards' },
        ],
    },
    {
        title: 'Makeup & Occasion',
        subtitle: 'For moments worth remembering.',
        services: [
            { name: 'Party Makeup', price: '₹3,000 onwards' },
            { name: 'Engagement Makeup', price: '₹6,000 onwards' },
            { name: 'Reception Makeup', price: '₹8,000 onwards' },
            { name: 'Bridal Makeup', price: '₹15,000 onwards' },
            { name: 'Bridal Consultation', price: 'Complimentary' },
        ],
    },
]

function SalonPricing() {
    return (
        <section className="salon-pricing salon-section" id="pricing">
            <div className="salon-container">

                <div className="salon-pricing-heading">
                    <span className="salon-eyebrow">OUR PRICE GUIDE</span>

                    <h2>
                        Thoughtful Beauty.
                        <br />
                        <span>Transparent Pricing.</span>
                    </h2>

                    <p>
                        Discover services designed around your style,
                        your comfort and your beauty goals.
                    </p>
                </div>

                <div className="salon-pricing-grid">
                    {pricingCategories.map((category) => (
                        <article
                            className="salon-pricing-card"
                            key={category.title}
                        >
                            <div className="salon-pricing-card-header">
                                <h3>{category.title}</h3>
                                <p>{category.subtitle}</p>
                            </div>

                            <div className="salon-pricing-services">
                                {category.services.map((service) => (
                                    <div
                                        className="salon-pricing-row"
                                        key={service.name}
                                    >
                                        <span>{service.name}</span>
                                        <strong>{service.price}</strong>
                                    </div>
                                ))}
                            </div>

                            <a href="#contact" className="salon-pricing-link">
                                Enquire Now <span>→</span>
                            </a>
                        </article>
                    ))}
                </div>

                <p className="salon-pricing-note">
                    * Prices shown are illustrative for this demo website.
                    Final pricing may vary depending on hair length,
                    products and individual requirements.
                </p>

            </div>
        </section>
    )
}

export default SalonPricing
