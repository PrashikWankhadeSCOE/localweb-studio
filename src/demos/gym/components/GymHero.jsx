
function GymHero() {
    return (
        <section className="gym-hero" id="home">

            <div className="gym-hero-overlay"></div>

            <div className="gym-container gym-hero-content">

                <span className="gym-eyebrow">
                    ELEVATE YOUR FITNESS EXPERIENCE
                </span>

                <h1>
                    BUILT <span>STRONGER.</span>
                    <br />
                    LIVE BETTER.
                </h1>

                <p className="gym-hero-description">
                    Push beyond your limits with expert coaching,
                    world-class training facilities and a community
                    built around your success.
                </p>

                <div className="gym-hero-actions">
                    <a href="#membership" className="gym-btn">
                        Explore Membership
                    </a>

                    <a href="#programs" className="gym-btn gym-btn-outline">
                        Discover Programs
                    </a>
                </div>

                <div className="gym-hero-stats">

                    <div className="gym-stat">
                        <h3>15<span>+</span></h3>
                        <p>Expert Trainers</p>
                    </div>

                    <div className="gym-stat">
                        <h3>20<span>+</span></h3>
                        <p>Training Programs</p>
                    </div>

                    <div className="gym-stat">
                        <h3>1000<span>+</span></h3>
                        <p>Fitness Members</p>
                    </div>

                </div>

            </div>

            <div className="gym-hero-scroll">
                <span></span>
                SCROLL TO EXPLORE
            </div>

        </section>
    )
}

export default GymHero
