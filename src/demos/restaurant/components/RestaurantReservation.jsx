
import { useState } from 'react'

function RestaurantReservation() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '2',
        requests: '',
    })

    const [submitted, setSubmitted] = useState(false)

    const handleChange = (event) => {
        const { name, value } = event.target

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }))
    }

    const handleSubmit = (event) => {
        event.preventDefault()

        setSubmitted(true)

        // Frontend demonstration only.
        // Connect a backend or form service before accepting real bookings.
    }

    return (
        <section
            className="restaurant-reservation restaurant-section"
            id="reservation"
        >

            <div className="restaurant-container restaurant-reservation-grid">

                {/* Introduction */}

                <div className="restaurant-reservation-content">

                    <span className="restaurant-eyebrow">
                        YOUR TABLE AWAITS
                    </span>

                    <h2>
                        Make Your Evening
                        <span>Special.</span>
                    </h2>

                    <p>
                        Whether it is an intimate dinner, a special
                        celebration or simply a moment worth enjoying,
                        we look forward to welcoming you.
                    </p>

                    <div className="restaurant-reservation-note">

                        <span className="restaurant-reservation-note-icon">
                            ✦
                        </span>

                        <div>
                            <h3>A Thoughtful Experience</h3>
                            <p>
                                Share your preferences and let us
                                help make your visit memorable.
                            </p>
                        </div>

                    </div>

                    <div className="restaurant-reservation-note">

                        <span className="restaurant-reservation-note-icon">
                            ✦
                        </span>

                        <div>
                            <h3>Special Occasions</h3>
                            <p>
                                Let us know if you are celebrating
                                something special.
                            </p>
                        </div>

                    </div>

                </div>

                {/* Reservation form */}

                <div className="restaurant-reservation-form-wrap">

                    {submitted ? (

                        <div className="restaurant-reservation-success">

                            <span>✦</span>

                            <h3>Thank You!</h3>

                            <p>
                                Your reservation enquiry has been
                                completed in this demo.
                            </p>

                            <p>
                                No actual booking has been sent.
                                Please contact the restaurant directly
                                to confirm availability.
                            </p>

                            <button
                                type="button"
                                className="restaurant-btn"
                                onClick={() => {
                                    setSubmitted(false)
                                    setFormData({
                                        name: '',
                                        email: '',
                                        phone: '',
                                        date: '',
                                        time: '',
                                        guests: '2',
                                        requests: '',
                                    })
                                }}
                            >
                                Make Another Enquiry
                            </button>

                        </div>

                    ) : (

                        <form
                            className="restaurant-reservation-form"
                            onSubmit={handleSubmit}
                        >

                            <div className="restaurant-reservation-form-heading">
                                <span>RESERVATION ENQUIRY</span>
                                <h3>Book Your Table</h3>
                            </div>

                            <div className="restaurant-form-grid">

                                <div className="restaurant-form-field">
                                    <label htmlFor="reservation-name">
                                        Full Name *
                                    </label>

                                    <input
                                        id="reservation-name"
                                        type="text"
                                        name="name"
                                        placeholder="Your full name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        autoComplete="name"
                                        required
                                    />
                                </div>

                                <div className="restaurant-form-field">
                                    <label htmlFor="reservation-email">
                                        Email Address *
                                    </label>

                                    <input
                                        id="reservation-email"
                                        type="email"
                                        name="email"
                                        placeholder="you@example.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        autoComplete="email"
                                        required
                                    />
                                </div>

                                <div className="restaurant-form-field">
                                    <label htmlFor="reservation-phone">
                                        Phone Number *
                                    </label>

                                    <input
                                        id="reservation-phone"
                                        type="tel"
                                        name="phone"
                                        placeholder="Your phone number"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        autoComplete="tel"
                                        pattern="[0-9+() -]{7,20}"
                                        title="Enter a valid phone number"
                                        required
                                    />
                                </div>

                                <div className="restaurant-form-field">
                                    <label htmlFor="reservation-guests">
                                        Number of Guests *
                                    </label>

                                    <select
                                        id="reservation-guests"
                                        name="guests"
                                        value={formData.guests}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="1">1 Guest</option>
                                        <option value="2">2 Guests</option>
                                        <option value="3">3 Guests</option>
                                        <option value="4">4 Guests</option>
                                        <option value="5">5 Guests</option>
                                        <option value="6">6 Guests</option>
                                        <option value="7">7 Guests</option>
                                        <option value="8">8 Guests</option>
                                    </select>
                                </div>

                                <div className="restaurant-form-field">
                                    <label htmlFor="reservation-date">
                                        Preferred Date *
                                    </label>

                                    <input
                                        id="reservation-date"
                                        type="date"
                                        name="date"
                                        min={new Date().toLocaleDateString('en-CA')}
                                        value={formData.date}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="restaurant-form-field">
                                    <label htmlFor="reservation-time">
                                        Preferred Time *
                                    </label>

                                    <select
                                        id="reservation-time"
                                        name="time"
                                        value={formData.time}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select time</option>
                                        <option value="12:00 PM">12:00 PM</option>
                                        <option value="01:00 PM">01:00 PM</option>
                                        <option value="02:00 PM">02:00 PM</option>
                                        <option value="07:00 PM">07:00 PM</option>
                                        <option value="08:00 PM">08:00 PM</option>
                                        <option value="09:00 PM">09:00 PM</option>
                                        <option value="10:00 PM">10:00 PM</option>
                                    </select>
                                </div>

                            </div>

                            <div className="restaurant-form-field restaurant-form-full">
                                <label htmlFor="reservation-requests">
                                    Special Requests
                                </label>

                                <textarea
                                    id="reservation-requests"
                                    name="requests"
                                    placeholder="Any special occasion or preferences?"
                                    rows="3"
                                    value={formData.requests}
                                    onChange={handleChange}
                                />
                            </div>

                            <button
                                type="submit"
                                className="restaurant-btn restaurant-reservation-submit"
                            >
                                Submit Enquiry
                                <span>→</span>
                            </button>

                            <p className="restaurant-reservation-disclaimer">
                                Demo form only. Submission does not create
                                a confirmed reservation.
                            </p>

                        </form>

                    )}

                </div>

            </div>

        </section>
    )
}

export default RestaurantReservation
