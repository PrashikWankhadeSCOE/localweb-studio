
import '../styles/salon-stylists.css'

const stylists = [
    {
        name: 'Aarav Mehta',
        role: 'Creative Hair Director',
        speciality: 'HAIR STYLING & COLOUR',
        description:
            'Passionate about contemporary cuts, personalised styling and creating looks that reflect individuality.',
        image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=85',
        alt: 'Portrait of a male hairstylist',
    },
    {
        name: 'Ananya Kapoor',
        role: 'Senior Makeup Artist',
        speciality: 'MAKEUP & BRIDAL ARTISTRY',
        description:
            'Brings an artistic eye and thoughtful attention to detail to bridal and occasion makeup.',
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=85',
        alt: 'Portrait of a female makeup artist',
    },
    {
        name: 'Rohan Desai',
        role: 'Grooming Specialist',
        speciality: "MEN'S GROOMING",
        description:
            'Combines modern grooming techniques with a personalised approach to everyday style.',
        image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=85',
        alt: 'Portrait of a male grooming specialist',
    },
]

function SalonStylists() {
    return (
        <section className="salon-stylists salon-section" id="stylists">

            <div className="salon-container">

                {/* Heading */}

                <div className="salon-stylists-heading">

                    <span className="salon-eyebrow">
                        THE PEOPLE BEHIND THE BEAUTY
                    </span>

                    <h2>
                        Meet Our
                        <span>Creative Artists.</span>
                    </h2>

                    <p>
                        Every beautiful transformation begins with
                        talented hands, creative minds and a genuine
                        passion for making people feel confident.
                    </p>

                </div>

                {/* Stylist cards */}

                <div className="salon-stylists-grid">

                    {stylists.map((stylist, index) => (
                        <article
                            className="salon-stylist-card"
                            key={stylist.name}
                        >

                            <div className="salon-stylist-image">

                                <img
                                    src={stylist.image}
                                    alt={stylist.alt}
                                    loading="lazy"
                                />

                                <span className="salon-stylist-number">
                                    0{index + 1}
                                </span>

                            </div>

                            <div className="salon-stylist-content">

                                <span className="salon-stylist-speciality">
                                    {stylist.speciality}
                                </span>

                                <h3>{stylist.name}</h3>

                                <h4>{stylist.role}</h4>

                                <p>{stylist.description}</p>

                            </div>

                        </article>
                    ))}

                </div>

                <p className="salon-stylists-disclaimer">
                    Stylist names and profiles are illustrative demo content.
                </p>

            </div>

        </section>
    )
}

export default SalonStylists
