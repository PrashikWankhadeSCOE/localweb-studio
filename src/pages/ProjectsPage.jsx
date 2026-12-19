
import { Link } from 'react-router-dom'

function ProjectsPage() {
    const projects = [
        {
            name: 'IronCore Fitness',
            category: 'Gym & Fitness',
            type: '01 / GYM & FITNESS WEBSITE CONCEPT',
            description:
                'A bold digital experience designed to help a fitness studio showcase its training programs, facilities and membership opportunities.',
            theme: 'fitness',
            previewLabel: 'NO EXCUSES. JUST PROGRESS.',
            previewHeadline: ['BUILD YOUR', 'STRONGER SELF.'],
            previewButton: 'START TRAINING',
            tags: [
                'Modern Design',
                'Membership Showcase',
                'Responsive Layout',
            ],
        },
        {
            name: 'The Grand Table',
            category: 'Restaurant',
            type: '02 / RESTAURANT WEBSITE CONCEPT',
            description:
                'An elegant restaurant experience that highlights the menu, dining atmosphere and helps customers discover the perfect place to dine.',
            theme: 'restaurant',
            previewLabel: 'AN EXPERIENCE TO REMEMBER',
            previewHeadline: ['GOOD FOOD.', 'BEAUTIFUL MOMENTS.'],
            previewButton: 'EXPLORE OUR MENU',
            tags: [
                'Elegant Design',
                'Digital Menu',
                'Enquiry Experience',
            ],
        },
        {
            name: 'Aura Studio',
            category: 'Salon & Beauty',
            type: '03 / SALON & BEAUTY WEBSITE CONCEPT',
            description:
                'A refined digital presence created to present beauty services, showcase expertise and encourage appointment enquiries.',
            theme: 'salon',
            previewLabel: 'BEAUTY IN EVERY DETAIL',
            previewHeadline: ['DISCOVER YOUR', 'NATURAL GLOW.'],
            previewButton: 'EXPLORE SERVICES',
            tags: [
                'Luxury Aesthetic',
                'Service Showcase',
                'Appointment Enquiries',
            ],
        },
    ]

    return (
        <main className="inner-page projects-page">

            {/* Projects Hero */}
            <section className="projects-hero">
                <div className="container projects-hero__container">

                    <div className="projects-hero__content">

                        <span className="projects-hero__eyebrow">
                            OUR CREATIVE PORTFOLIO
                        </span>

                        <h1>
                            Websites That Bring
                            <span> Business Ideas to Life.</span>
                        </h1>

                        <p>
                            Explore our website concepts designed for different
                            business industries. Every project reflects our approach
                            to thoughtful design, engaging experiences and
                            business-focused solutions.
                        </p>

                        <div className="projects-hero__actions">
                            <a
                                href="#featured-projects"
                                className="projects-hero__primary-btn"
                            >
                                Explore Our Work <span>↓</span>
                            </a>

                            <Link
                                to="/contact"
                                className="projects-hero__secondary-btn"
                            >
                                Start Your Project <span>↗</span>
                            </Link>
                        </div>

                    </div>

                    <div className="projects-hero__visual">
                        <div className="projects-hero__visual-card">
                            <span>DESIGNING DIGITAL EXPERIENCES</span>

                            <div className="projects-hero__visual-logo">
                                LW<span>.</span>
                            </div>

                            <div className="projects-hero__visual-line"></div>

                            <p>Creative ideas. Meaningful websites.</p>

                            <div className="projects-hero__visual-index">
                                PORTFOLIO / 2026
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* Featured Projects */}
            <section
                className="featured-projects section"
                id="featured-projects"
            >
                <div className="container">

                    <div className="featured-projects__heading">
                        <span>SELECTED WORK</span>

                        <h2>Concepts Made to Inspire</h2>

                        <p>
                            Explore our creative website concepts, each designed
                            around the unique identity and goals of a business.
                        </p>
                    </div>

                    <div className="featured-projects__list">

                        {projects.map((project, index) => (
                            <article
                                className={`featured-project ${
                                    index % 2 !== 0
                                        ? 'featured-project--reverse'
                                        : ''
                                }`}
                                key={project.name}
                            >

                                {/* Website Preview */}
                                <div
                                    className={`featured-project__preview featured-project__preview--${project.theme}`}
                                >
                                    <div className="project-browser">

                                        <div className="project-browser__top">
                                            <span>
                                                {project.name.toUpperCase()}
                                            </span>

                                            <span>
                                                {project.category.toUpperCase()}
                                            </span>
                                        </div>

                                        <div className="project-browser__hero">

                                            <span>
                                                {project.previewLabel}
                                            </span>

                                            <h3>
                                                {project.previewHeadline.map(
                                                    (line) => (
                                                        <span key={line}>
                                                            {line}
                                                        </span>
                                                    )
                                                )}
                                            </h3>

                                            <span className="project-browser__button">
                                                {project.previewButton}
                                            </span>

                                        </div>
                                    </div>
                                </div>

                                {/* Project Information */}
                                <div className="featured-project__details">

                                    <span className="featured-project__category">
                                        {project.type}
                                    </span>

                                    <h3>{project.name}</h3>

                                    <p>{project.description}</p>

                                    <div className="featured-project__tags">
                                        {project.tags.map((tag) => (
                                            <span key={tag}>{tag}</span>
                                        ))}
                                    </div>

                                    <span className="featured-project__coming">
                                        DEMO COMING SOON
                                    </span>

                                </div>

                            </article>
                        ))}

                    </div>
                </div>
            </section>

            {/* Projects Final CTA */}
            <section className="projects-final-cta">
                <div className="container">
                    <div className="projects-final-cta__content">

                        <span className="projects-final-cta__eyebrow">
                            HAVE A PROJECT IN MIND?
                        </span>

                        <h2>
                            Let's Build Something
                            <span> Remarkable Together.</span>
                        </h2>

                        <p>
                            Your business deserves a website that makes
                            a lasting impression. Let's discuss your ideas
                            and bring your vision to life.
                        </p>

                        <Link
                            to="/contact"
                            className="projects-final-cta__button"
                        >
                            Start Your Project
                            <span aria-hidden="true">↗</span>
                        </Link>

                        <span className="projects-final-cta__note">
                            Thoughtful design. Meaningful digital experiences.
                        </span>

                    </div>
                </div>

                <div
                    className="projects-final-cta__decoration"
                    aria-hidden="true"
                ></div>
            </section>

        </main>
    )
}

export default ProjectsPage
