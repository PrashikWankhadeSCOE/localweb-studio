import { useState } from 'react'

function FAQ() {
    const [activeIndex, setActiveIndex] = useState(0)

    const questions = [
        {
            question: 'How long does it take to build a website?',
            answer:
                'The timeline depends on the number of pages, features and content required. We will provide an estimated timeline after understanding your project.',
        },
        {
            question: 'Will my website work on mobile devices?',
            answer:
                'Yes. Our websites are designed to provide a responsive experience across smartphones, tablets and desktop screens.',
        },
        {
            question: 'Can I request changes during development?',
            answer:
                'Yes. We discuss your requirements and feedback during the project. The number of revisions and their scope will be agreed upon before development begins.',
        },
        {
            question: 'Will you help with domain and hosting?',
            answer:
                'Yes. We can guide you through domain registration and hosting setup. Any third-party charges will be discussed separately.',
        },
        {
            question: 'Can I update my website later?',
            answer:
                'Yes. We can discuss future content updates, new features and maintenance support depending on your requirements.',
        },
        {
            question: 'How do I get started?',
            answer:
                'Simply contact us through WhatsApp or our enquiry form. We will discuss your business, understand your needs and suggest a suitable approach.',
        },
    ]

    const toggleQuestion = (index) => {
        setActiveIndex(activeIndex === index ? -1 : index)
    }

    return (
        <section className="faq section">
            <div className="container">

                <div className="faq__layout">

                    <div className="faq__intro">
                        <span className="faq__eyebrow">HAVE QUESTIONS?</span>
                        <h2>Good Questions. Clear Answers.</h2>
                        <p>
                            Here are some common questions about working with
                            LocalWeb Studio.
                        </p>

                        <a href="/contact" className="faq__contact">
                            Still have questions? Contact us <span>↗</span>
                        </a>
                    </div>

                    <div className="faq__list">
                        {questions.map((item, index) => (
                            <article className="faq__item" key={item.question}>
                                <button
                                    type="button"
                                    className="faq__question"
                                    onClick={() => toggleQuestion(index)}
                                    aria-expanded={activeIndex === index}
                                >
                                    <span>{item.question}</span>
                                    <span className="faq__icon">
                    {activeIndex === index ? '−' : '+'}
                  </span>
                                </button>

                                {activeIndex === index && (
                                    <div className="faq__answer">
                                        <p>{item.answer}</p>
                                    </div>
                                )}
                            </article>
                        ))}
                    </div>

                </div>

            </div>
        </section>
    )
}

export default FAQ