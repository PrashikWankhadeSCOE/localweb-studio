
import { Link } from 'react-router-dom'

function ServicesPage() {
    return (
        <main className="services-page">

            {/* Services Hero */}
            <section className="services-hero">
                <div className="container services-hero__container">

                    <div className="services-hero__content">
            <span className="services-hero__eyebrow">
              OUR SERVICES
            </span>

                        <h1>
                            Digital Solutions That Help Your Business Grow.
                        </h1>

                        <p>
                            From your first business website to a complete digital
                            redesign, we create modern websites that build trust
                            and turn visitors into customers.
                        </p>

                        <div className="services-hero__actions">
                            <Link
                                to="/contact"
                                className="services-hero__primary-btn"
                            >
                                Start Your Project <span>↗</span>
                            </Link>

                            <a
                                href="#services"
                                className="services-hero__secondary-btn"
                            >
                                Explore Services <span>↓</span>
                            </a>
                        </div>
                    </div>

                    {/* Abstract Visual */}
                    <div className="services-hero__visual">
                        <div className="abstract-circle abstract-circle--outer"></div>
                        <div className="abstract-circle abstract-circle--middle"></div>
                        <div className="abstract-circle abstract-circle--inner"></div>

                        <div className="abstract-orbit abstract-orbit--one"></div>
                        <div className="abstract-orbit abstract-orbit--two"></div>

                        <div className="abstract-center">
                            <span>LW</span>
                            <div className="abstract-center__line"></div>
                            <small>CREATIVE DIGITAL</small>
                        </div>

                        <div className="abstract-dot abstract-dot--one"></div>
                        <div className="abstract-dot abstract-dot--two"></div>
                        <div className="abstract-dot abstract-dot--three"></div>
                    </div>

                </div>
            </section>

            {/* Services section - content will be developed next */}

            {/* Services Overview */}
            <section className="services-overview section" id="services">
                <div className="container">

                    <div className="services-overview__heading">
      <span className="services-overview__eyebrow">
        WHAT WE DO
      </span>

                        <h2>Digital Solutions for Every Business</h2>

                        <p>
                            Every business is different. That's why we create website
                            experiences tailored to your industry, customers and goals.
                        </p>
                    </div>

                    <div className="services-grid">

                        {/* Business Websites */}
                        <article className="service-card">
                            <div className="service-card__icon">01</div>

                            <h3>Business Website Development</h3>

                            <p>
                                Build a professional online presence that introduces your
                                business, showcases your services and earns customer trust.
                            </p>

                            <ul>
                                <li>Professional business design</li>
                                <li>About and services pages</li>
                                <li>Contact and enquiry options</li>
                                <li>Mobile-friendly experience</li>
                            </ul>

                            <Link to="/contact" className="service-card__link">
                                Discuss Your Project <span>↗</span>
                            </Link>
                        </article>

                        {/* Restaurant Websites */}
                        <article className="service-card">
                            <div className="service-card__icon">02</div>

                            <h3>Restaurant Website Development</h3>

                            <p>
                                Present your restaurant's atmosphere, menu and dining
                                experience through an inviting website.
                            </p>

                            <ul>
                                <li>Digital menu presentation</li>
                                <li>Food and ambience gallery</li>
                                <li>Location and contact details</li>
                                <li>Reservation enquiry options</li>
                            </ul>

                            <Link to="/contact" className="service-card__link">
                                Discuss Your Project <span>↗</span>
                            </Link>
                        </article>

                        {/* Gym Websites */}
                        <article className="service-card">
                            <div className="service-card__icon">03</div>

                            <h3>Gym & Fitness Websites</h3>

                            <p>
                                Showcase your fitness facilities, training programs and
                                membership options to attract new members.
                            </p>

                            <ul>
                                <li>Membership plan presentation</li>
                                <li>Training program details</li>
                                <li>Trainer and facility showcase</li>
                                <li>Membership enquiry options</li>
                            </ul>

                            <Link to="/contact" className="service-card__link">
                                Discuss Your Project <span>↗</span>
                            </Link>
                        </article>

                        {/* Salon Websites */}
                        <article className="service-card">
                            <div className="service-card__icon">04</div>

                            <h3>Salon & Beauty Websites</h3>

                            <p>
                                Create an elegant digital presence that highlights your
                                beauty services, expertise and customer experience.
                            </p>

                            <ul>
                                <li>Service and treatment showcase</li>
                                <li>Portfolio and gallery</li>
                                <li>Appointment enquiry options</li>
                                <li>Brand-focused visual design</li>
                            </ul>

                            <Link to="/contact" className="service-card__link">
                                Discuss Your Project <span>↗</span>
                            </Link>
                        </article>

                        {/* Redesign and Maintenance */}
                        <article className="service-card">
                            <div className="service-card__icon">05</div>

                            <h3>Website Redesign & Maintenance</h3>

                            <p>
                                Improve your existing website with a refreshed design,
                                better usability and ongoing technical care.
                            </p>

                            <ul>
                                <li>Website design improvements</li>
                                <li>Responsive layout updates</li>
                                <li>Content and visual updates</li>
                                <li>Maintenance support options</li>
                            </ul>

                            <Link to="/contact" className="service-card__link">
                                Discuss Your Project <span>↗</span>
                            </Link>
                        </article>

                    </div>
                </div>
            </section>

            {/* Industry-Specific Solutions */}
            <section className="industry-solutions section">
                <div className="container">

                    <div className="industry-solutions__heading">
      <span className="industry-solutions__eyebrow">
        INDUSTRIES WE SERVE
      </span>

                        <h2>Websites Designed Around Your Industry</h2>

                        <p>
                            Your business has its own identity. We create tailored
                            digital experiences that reflect what makes it unique.
                        </p>
                    </div>

                    <div className="industry-grid">

                        {/* Business */}
                        <article className="industry-card">
                            <div className="industry-preview industry-preview--business">
                                <div className="preview-business">
                                    <span className="preview-business__logo">YOUR BRAND.</span>
                                    <div className="preview-business__nav">
                                        HOME &nbsp; ABOUT &nbsp; SERVICES
                                    </div>
                                    <div className="preview-business__content">
                                        <span>WELCOME TO YOUR BUSINESS</span>
                                        <h3>Building Trust.<br />Creating Value.</h3>
                                        <div className="preview-business__button">
                                            DISCOVER MORE
                                        </div>
                                    </div>
                                    <div className="preview-business__footer">
                                        PROFESSIONAL • MODERN • TRUSTED
                                    </div>
                                </div>
                                <span className="industry-preview__label">
            BUSINESS WEBSITE CONCEPT
          </span>
                            </div>

                            <div className="industry-card__content">
                                <span className="industry-card__number">01 / BUSINESS</span>
                                <h3>Business Websites</h3>
                                <p>
                                    Establish credibility with a professional website
                                    that showcases your company, services and expertise.
                                </p>
                                <Link to="/contact" className="industry-card__link">
                                    Build Your Business Website <span>↗</span>
                                </Link>
                            </div>
                        </article>

                        {/* Restaurant */}
                        <article className="industry-card">
                            <div className="industry-preview industry-preview--restaurant">
                                <div className="preview-restaurant">
                                    <span className="preview-restaurant__logo">THE GRAND TABLE</span>
                                    <div className="preview-restaurant__nav">
                                        OUR STORY &nbsp; MENU &nbsp; CONTACT
                                    </div>
                                    <div className="preview-restaurant__content">
                                        <span>AN EXPERIENCE TO REMEMBER</span>
                                        <h3>Good Food.<br />Beautiful Moments.</h3>
                                        <div className="preview-restaurant__button">
                                            EXPLORE OUR MENU
                                        </div>
                                    </div>
                                    <span className="preview-restaurant__caption">
              A RESTAURANT WEBSITE CONCEPT
            </span>
                                </div>
                                <span className="industry-preview__label">
            RESTAURANT WEBSITE CONCEPT
          </span>
                            </div>

                            <div className="industry-card__content">
                                <span className="industry-card__number">02 / RESTAURANT</span>
                                <h3>Restaurant Websites</h3>
                                <p>
                                    Showcase your menu, dining atmosphere and unique
                                    experience to help customers discover your restaurant.
                                </p>
                                <Link to="/contact" className="industry-card__link">
                                    Build Your Restaurant Website <span>↗</span>
                                </Link>
                            </div>
                        </article>

                        {/* Fitness */}
                        <article className="industry-card">
                            <div className="industry-preview industry-preview--fitness">
                                <div className="preview-fitness">
                                    <span className="preview-fitness__logo">IRONCORE<span>.</span></span>
                                    <div className="preview-fitness__nav">
                                        TRAIN &nbsp; PROGRAMS &nbsp; MEMBERSHIP
                                    </div>
                                    <div className="preview-fitness__content">
                                        <span>NO EXCUSES. JUST PROGRESS.</span>
                                        <h3>BUILD YOUR<br />STRONGER SELF.</h3>
                                        <div className="preview-fitness__button">
                                            START TRAINING
                                        </div>
                                    </div>
                                    <span className="preview-fitness__caption">
              FITNESS WEBSITE CONCEPT
            </span>
                                </div>
                                <span className="industry-preview__label">
            FITNESS WEBSITE CONCEPT
          </span>
                            </div>

                            <div className="industry-card__content">
                                <span className="industry-card__number">03 / FITNESS</span>
                                <h3>Gym & Fitness Websites</h3>
                                <p>
                                    Highlight your facilities, trainers, fitness programs
                                    and membership options to attract new members.
                                </p>
                                <Link to="/contact" className="industry-card__link">
                                    Build Your Fitness Website <span>↗</span>
                                </Link>
                            </div>
                        </article>

                        {/* Salon */}
                        <article className="industry-card">
                            <div className="industry-preview industry-preview--salon">
                                <div className="preview-salon">
                                    <span className="preview-salon__logo">AURA STUDIO</span>
                                    <div className="preview-salon__nav">
                                        ABOUT &nbsp; SERVICES &nbsp; GALLERY
                                    </div>
                                    <div className="preview-salon__content">
                                        <span>BEAUTY IN EVERY DETAIL</span>
                                        <h3>Discover Your<br />Natural Glow.</h3>
                                        <div className="preview-salon__button">
                                            EXPLORE SERVICES
                                        </div>
                                    </div>
                                    <span className="preview-salon__caption">
              BEAUTY WEBSITE CONCEPT
            </span>
                                </div>
                                <span className="industry-preview__label">
            SALON WEBSITE CONCEPT
          </span>
                            </div>

                            <div className="industry-card__content">
                                <span className="industry-card__number">04 / BEAUTY</span>
                                <h3>Salon & Beauty Websites</h3>
                                <p>
                                    Present your treatments, portfolio and expertise
                                    through an elegant and memorable digital experience.
                                </p>
                                <Link to="/contact" className="industry-card__link">
                                    Build Your Salon Website <span>↗</span>
                                </Link>
                            </div>
                        </article>

                    </div>
                </div>
            </section>

            {/* Why Choose LocalWeb Studio */}
            <section className="services-why section">
                <div className="container">

                    <div className="services-why__heading">
      <span className="services-why__eyebrow">
        THE LOCALWEB DIFFERENCE
      </span>

                        <h2>More Than Just a Website</h2>

                        <p>
                            We combine thoughtful design, practical technology and
                            a business-first approach to create websites that make
                            a meaningful difference.
                        </p>
                    </div>

                    <div className="services-why__grid">

                        {/* Point 1 */}
                        <article className="services-why__card">
                            <div className="services-why__icon">01</div>

                            <h3>Designed Around Your Business</h3>

                            <p>
                                Your business has its own identity. We create tailored
                                website experiences that reflect your brand, services
                                and goals.
                            </p>
                        </article>

                        {/* Point 2 */}
                        <article className="services-why__card">
                            <div className="services-why__icon">02</div>

                            <h3>Mobile-First Experience</h3>

                            <p>
                                Your website should look and work beautifully across
                                smartphones, tablets and desktops, giving every visitor
                                a smooth experience.
                            </p>
                        </article>

                        {/* Point 3 */}
                        <article className="services-why__card">
                            <div className="services-why__icon">03</div>

                            <h3>Clear Communication</h3>

                            <p>
                                From the first discussion to project delivery, we value
                                straightforward conversations, clear expectations
                                and regular updates.
                            </p>
                        </article>

                        {/* Point 4 */}
                        <article className="services-why__card">
                            <div className="services-why__icon">04</div>

                            <h3>Built for Business Growth</h3>

                            <p>
                                We focus on professional presentation, customer trust
                                and clear enquiry paths to help turn website visitors
                                into potential customers.
                            </p>
                        </article>

                    </div>
                </div>
            </section>

            {/* Our Development Process */}
            <section className="services-process section">
                <div className="container">

                    <div className="services-process__heading">
      <span className="services-process__eyebrow">
        HOW WE WORK
      </span>

                        <h2>From First Conversation to Launch</h2>

                        <p>
                            A clear and collaborative process designed to make
                            building your business website simple and straightforward.
                        </p>
                    </div>

                    <div className="services-process__timeline">

                        {/* Step 1 */}
                        <article className="services-process__step">
                            <div className="services-process__number">01</div>

                            <span className="services-process__label">STEP ONE</span>

                            <h3>Discovery & Discussion</h3>

                            <p>
                                We understand your business, goals, target audience
                                and website requirements.
                            </p>
                        </article>

                        {/* Step 2 */}
                        <article className="services-process__step">
                            <div className="services-process__number">02</div>

                            <span className="services-process__label">STEP TWO</span>

                            <h3>Planning & Design</h3>

                            <p>
                                We plan your website structure, layout, content
                                and visual direction.
                            </p>
                        </article>

                        {/* Step 3 */}
                        <article className="services-process__step">
                            <div className="services-process__number">03</div>

                            <span className="services-process__label">STEP THREE</span>

                            <h3>Development</h3>

                            <p>
                                We build your responsive website and implement
                                the agreed features and functionality.
                            </p>
                        </article>

                        {/* Step 4 */}
                        <article className="services-process__step">
                            <div className="services-process__number">04</div>

                            <span className="services-process__label">STEP FOUR</span>

                            <h3>Review & Refinement</h3>

                            <p>
                                We test the website, review your feedback and make
                                the agreed refinements.
                            </p>
                        </article>

                        {/* Step 5 */}
                        <article className="services-process__step">
                            <div className="services-process__number">05</div>

                            <span className="services-process__label">STEP FIVE</span>

                            <h3>Launch & Handover</h3>

                            <p>
                                We launch your website and hand over the agreed
                                project deliverables.
                            </p>
                        </article>

                    </div>
                </div>
            </section>

            {/* Services Final CTA */}
            <section className="services-final-cta">
                <div className="container">

                    <div className="services-final-cta__content">

      <span className="services-final-cta__eyebrow">
        LET'S BUILD SOMETHING GREAT
      </span>

                        <h2>
                            Ready to Take Your Business Online?
                        </h2>

                        <p>
                            Let's discuss your business, understand your goals
                            and create a website that helps you stand out.
                        </p>

                        <div className="services-final-cta__actions">
                            <Link
                                to="/contact"
                                className="services-final-cta__button"
                            >
                                Start Your Project <span>↗</span>
                            </Link>
                        </div>

                        <span className="services-final-cta__note">
        Have questions? Let's talk about your ideas.
      </span>

                    </div>

                    <div className="services-final-cta__decoration">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>

                </div>
            </section>



        </main>
    )
}

export default ServicesPage
