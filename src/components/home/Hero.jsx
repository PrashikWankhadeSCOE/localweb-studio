function Hero() {
    return (
        <section className="hero">
            <div className="container hero__container">

                <div className="hero__content">

          <span className="hero__eyebrow">
            DIGITAL EXPERIENCES FOR LOCAL BUSINESSES
          </span>

                    <h1>
                        Your Business Deserves More Than Just a{' '}
                        <span>Website.</span>
                    </h1>

                    <p className="hero__description">
                        We create premium, modern websites that elevate your brand,
                        build customer trust and help your business grow online.
                    </p>

                    <div className="hero__actions">
                        <a href="/contact" className="hero__button hero__button--primary">
                            Start Your Project <span>↗</span>
                        </a>

                        <a href="/projects" className="hero__button hero__button--secondary">
                            Explore Our Work
                        </a>
                    </div>

                    <div className="hero__trust">
                        <span>✦</span>
                        Thoughtfully designed. Professionally built. Made to grow.
                    </div>

                </div>

                <div className="hero__visual">
                    <div className="hero__visual-card">
                        <span className="hero__visual-label">YOUR BUSINESS</span>
                        <h2>Make Your First Impression Count.</h2>
                        <p>Your digital presence starts here.</p>
                        <div className="hero__visual-line"></div>
                        <span className="hero__visual-caption">LOCALWEB STUDIO</span>
                    </div>
                </div>

            </div>
        </section>
    )
}

export default Hero