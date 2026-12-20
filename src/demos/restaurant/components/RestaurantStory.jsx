
function RestaurantStory() {
    return (
        <section className="restaurant-story restaurant-section" id="story">

            <div className="restaurant-container restaurant-story-grid">

                {/* Image side */}
                <div className="restaurant-story-visual">
                    <div className="restaurant-story-image"></div>

                    <div className="restaurant-story-image-caption">
                        <span>THE ART OF FINE DINING</span>
                    </div>

                    <div className="restaurant-story-decoration"></div>
                </div>

                {/* Content side */}
                <div className="restaurant-story-content">

                    <span className="restaurant-eyebrow">
                        OUR STORY
                    </span>

                    <h2>
                        A Passion for
                        <span>Exceptional Dining.</span>
                    </h2>

                    <div className="restaurant-story-divider"></div>

                    <p className="restaurant-story-intro">
                        Great dining is more than a meal.
                        It is a moment to slow down, connect
                        and experience something extraordinary.
                    </p>

                    <p className="restaurant-story-description">
                        At The Grand Table, we bring together thoughtful
                        culinary creations, carefully selected ingredients
                        and warm hospitality. Every detail is designed
                        to make your time with us feel special — from
                        the first welcome to the final course.
                    </p>

                    <a href="#experience" className="restaurant-story-link">
                        Discover Our Philosophy
                        <span>→</span>
                    </a>

                    <div className="restaurant-story-signature">
                        <span>THE GRAND TABLE</span>
                        <small>AN EXPERIENCE BEYOND DINING</small>
                    </div>

                </div>

            </div>

        </section>
    )
}

export default RestaurantStory
