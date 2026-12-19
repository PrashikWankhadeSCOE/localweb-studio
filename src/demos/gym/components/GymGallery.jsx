
function GymGallery() {
    const images = [
        {
            image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=85',
            title: 'Premium Facilities',
            className: 'gallery-large',
        },
        {
            image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=85',
            title: 'Strength Training',
            className: '',
        },
        {
            image: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&w=800&q=85',
            title: 'Functional Fitness',
            className: '',
        },
        {
            image: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=800&q=85',
            title: 'Cardio & Conditioning',
            className: '',
        },
        {
            image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=800&q=85',
            title: 'Performance Training',
            className: '',
        },
        {
            image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=800&q=85',
            title: 'Personal Training',
            className: 'gallery-wide',
        },
        {
            image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=85',
            title: 'Train Together',
            className: '',
        },



    ]

    return (
        <section className="gym-gallery gym-section" id="gallery">
            <div className="gym-container">

                <div className="gym-gallery-heading">
                    <span className="gym-eyebrow">
                        INSIDE IRONCORE
                    </span>

                    <h2>
                        EXPERIENCE THE <span className="gym-accent">ENERGY.</span>
                    </h2>

                    <p>
                        A glimpse into the environment where dedication
                        meets determination and stronger habits are built.
                    </p>
                </div>

                <div className="gym-gallery-grid">
                    {images.map((item, index) => (
                        <div
                            className={`gym-gallery-item ${item.className}`}
                            key={item.title}
                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                loading="lazy"
                            />

                            <div className="gym-gallery-overlay">
                                <span>0{index + 1}</span>
                                <h3>{item.title}</h3>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default GymGallery
