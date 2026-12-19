function ProjectsPage() {
    const projects = [
        {
            name: 'IronCore Fitness',
            category: 'Gym & Fitness',
            description:
                'A bold website concept designed to help a fitness studio showcase its facilities, programs and memberships.',
            type: 'GYM WEBSITE CONCEPT',
        },
        {
            name: 'The Grand Table',
            category: 'Restaurant',
            description:
                'An elegant restaurant website concept focused on showcasing the menu, atmosphere and dining experience.',
            type: 'RESTAURANT WEBSITE CONCEPT',
        },
        {
            name: 'Aura Studio',
            category: 'Salon & Beauty',
            description:
                'A refined beauty studio website concept highlighting services, style and appointment enquiries.',
            type: 'SALON WEBSITE CONCEPT',
        },
    ]

    return (
        <main className="inner-page">
            <section className="inner-page__hero">
                <div className="container">
                    <span className="inner-page__eyebrow">OUR PROJECTS</span>

                    <h1>
                        Digital Experiences Built to Make Businesses Stand Out.
                    </h1>

                    <p>
                        Explore website concepts created for different local business
                        industries. Each concept demonstrates how thoughtful design
                        can strengthen a business's online presence.
                    </p>
                </div>
            </section>

            <section className="inner-page__content section">
                <div className="container">
                    <h2>Selected Website Concepts</h2>

                    <div className="projects-page__grid">
                        {projects.map((project) => (
                            <article
                                className="projects-page__card"
                                key={project.name}
                            >
                                <div className="projects-page__preview">
                                    <span>{project.type}</span>
                                    <h3>{project.name}</h3>
                                </div>

                                <div className="projects-page__details">
                                    <span>{project.category}</span>
                                    <p>{project.description}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    )
}

export default ProjectsPage