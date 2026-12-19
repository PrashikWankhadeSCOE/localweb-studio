function Projects() {
    const projects = [
        {
            number: '01',
            name: 'IronCore Fitness',
            category: 'Gym & Fitness Website',
            description:
                'A bold digital experience designed for gyms, fitness centres and personal trainers.',
            style: 'projects__visual--gym',
            label: 'FITNESS',
        },
        {
            number: '02',
            name: 'The Grand Table',
            category: 'Restaurant Website',
            description:
                'An elegant restaurant website featuring menus, dining experiences and reservations.',
            style: 'projects__visual--restaurant',
            label: 'DINING',
        },
        {
            number: '03',
            name: 'Aura Studio',
            category: 'Salon & Beauty Website',
            description:
                'A refined online presence for salons, beauty studios and wellness businesses.',
            style: 'projects__visual--salon',
            label: 'BEAUTY',
        },
    ]

    return (
        <section className="projects section">
            <div className="container">

                <div className="projects__header">
                    <div>
                        <span className="projects__eyebrow">SELECTED CONCEPTS</span>
                        <h2>Ideas Turned Into Digital Experiences.</h2>
                    </div>

                    <p>
                        Explore a few website concepts that demonstrate how we can
                        bring different local businesses to life online.
                    </p>
                </div>

                <div className="projects__grid">
                    {projects.map((project) => (
                        <article className="projects__card" key={project.number}>

                            <div className={`projects__visual ${project.style}`}>
                <span className="projects__visual-label">
                  {project.label}
                </span>
                                <span className="projects__visual-brand">
                  {project.name}
                </span>
                                <span className="projects__visual-caption">
                  WEBSITE CONCEPT
                </span>
                            </div>

                            <div className="projects__details">
                                <div>
                  <span className="projects__category">
                    {project.category}
                  </span>
                                    <h3>{project.name}</h3>
                                    <p>{project.description}</p>
                                </div>

                                <span className="projects__number">
                  {project.number}
                </span>
                            </div>

                            <span className="projects__disclaimer">
                Concept project · Not a client website
              </span>

                        </article>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default Projects