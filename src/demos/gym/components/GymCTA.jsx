import { getGymWhatsAppLink } from '../gymWhatsApp'

function GymCTA() {
    return (
        <section className="gym-cta" id="contact">
            <div className="gym-container gym-cta-content">

                <span className="gym-eyebrow">
                    YOUR STRONGER JOURNEY STARTS HERE
                </span>

                <h2>
                    READY TO BUILD
                    <br />
                    YOUR <span>STRONGER SELF?</span>
                </h2>

                <p>
                    Take the first step towards a stronger, healthier
                    lifestyle. Explore our membership options and
                    find the right training experience for you.
                </p>

                <div className="gym-cta-actions">
                    <a href="#membership" className="gym-btn">
                        Explore Membership
                    </a>

                    <a
                        href={getGymWhatsAppLink(
                            "Hello IronCore Fitness! I'm interested in joining your gym. Please share more details."
                        )}
                        className="gym-btn gym-btn-outline"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Chat on WhatsApp
                    </a>
                </div>

            </div>

            <div className="gym-cta-decoration">
                IRONCORE
            </div>
        </section>
    )
}

export default GymCTA
