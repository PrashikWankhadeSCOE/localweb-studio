
function RestaurantHero() {
    return (
        <section className="restaurant-hero" id="restaurant-home">

            <div className="restaurant-hero-overlay"></div>

            <div className="restaurant-container restaurant-hero-content">

                <span className="restaurant-eyebrow">
                    WELCOME TO THE GRAND TABLE
                </span>

                <h1>
                    An Experience
                    <span>Beyond Dining.</span>
                </h1>

                <p>
                    Discover exceptional flavours, timeless elegance
                    and unforgettable moments crafted around every table.
                </p>

                <div className="restaurant-hero-actions">
                    <a href="#reservation" className="restaurant-btn">
                        Reserve Your Table
                    </a>

                    <a href="#menu" className="restaurant-hero-secondary">
                        Explore Our Menu
                        <span>→</span>
                    </a>
                </div>

                <div className="restaurant-hero-bottom">
                    <span>EXCEPTIONAL CUISINE</span>
                    <span className="restaurant-hero-line"></span>
                    <span>TIMELESS EXPERIENCES</span>
                </div>

            </div>

            <div className="restaurant-hero-scroll">
                <span>SCROLL TO DISCOVER</span>
                <span className="restaurant-scroll-line"></span>
            </div>

        </section>
    )
}

export default RestaurantHero
