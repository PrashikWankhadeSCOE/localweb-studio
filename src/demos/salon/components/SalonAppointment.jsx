
import { useState } from 'react'

function SalonAppointment() {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        service: '',
        date: '',
        time: '',
        message: '',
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

        const whatsappMessage = `
Hello Aura Studio!

I would like to enquire about an appointment.

Name: ${formData.name}
Phone: ${formData.phone}
Service: ${formData.service}
Preferred Date: ${formData.date}
Preferred Time: ${formData.time}
Message: ${formData.message || 'No additional message'}

Please share the availability and details.
    `.trim()

        const whatsappNumber = '918626045643'

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

        // Show thank-you screen immediately.
        setSubmitted(true)

        // Open WhatsApp without checking the return value.
        window.open(whatsappURL, '_blank')
    }


    const handleNewEnquiry = () => {
        setFormData({
            name: '',
            phone: '',
            service: '',
            date: '',
            time: '',
            message: '',
        })

        setSubmitted(false)
    }

    return (
        <section className="salon-appointment salon-section" id="contact">
            <div className="salon-container">

                {submitted ? (

                    <div className="salon-thankyou">
                        <div className="salon-thankyou-icon">
                            <span>✓</span>
                        </div>

                        <span className="salon-eyebrow">
                            A LITTLE NOTE FROM AURA
                        </span>

                        <h2>
                            Thank You!
                            <br />
                            <span>For Choosing Aura Studio.</span>
                        </h2>

                        <p className="salon-thankyou-description">
                            Your appointment enquiry is ready in WhatsApp.
                            We're excited to be part of your beauty journey.
                        </p>

                        <div className="salon-thankyou-reminder">
                            <strong>One last step!</strong>

                            <p>
                                Please send your pre-filled WhatsApp message
                                to complete your enquiry. Our team will get
                                back to you regarding availability.
                            </p>
                        </div>

                        <div className="salon-thankyou-actions">
                            <a href="#home" className="salon-thankyou-home">
                                Back to Home
                            </a>

                            <button
                                type="button"
                                className="salon-thankyou-again"
                                onClick={handleNewEnquiry}
                            >
                                Make Another Enquiry
                            </button>
                        </div>

                    </div>

                ) : (

                    <div className="salon-appointment-layout">

                        <div className="salon-appointment-content">
                            <span className="salon-eyebrow">
                                YOUR BEAUTY JOURNEY STARTS HERE
                            </span>

                            <h2>
                                Let's Create
                                <br />
                                <span>Something Beautiful.</span>
                            </h2>

                            <p>
                                Whether it's a fresh new look, a relaxing
                                beauty session or your dream bridal makeover,
                                we're here to make you feel your best.
                            </p>

                            <div className="salon-appointment-info">
                                <div>
                                    <span>VISIT US</span>
                                    <p>Aura Studio, Pune, Maharashtra</p>
                                </div>

                                <div>
                                    <span>GET IN TOUCH</span>
                                    <p>
                                        Connect with our beauty team on WhatsApp.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="salon-appointment-form-wrapper">

                            <form
                                className="salon-appointment-form"
                                onSubmit={handleSubmit}
                            >
                                <h3>Request an Appointment</h3>

                                <p className="salon-form-subtitle">
                                    Share your details and we'll get in touch.
                                </p>

                                <div className="salon-form-group">
                                    <label htmlFor="salon-name">
                                        Full Name
                                    </label>

                                    <input
                                        id="salon-name"
                                        type="text"
                                        name="name"
                                        placeholder="Enter your full name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="salon-form-group">
                                    <label htmlFor="salon-phone">
                                        Phone Number
                                    </label>

                                    <input
                                        id="salon-phone"
                                        type="tel"
                                        name="phone"
                                        placeholder="Enter your phone number"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        pattern="[0-9+\s-]{10,15}"
                                        title="Enter a valid phone number"
                                        required
                                    />
                                </div>

                                <div className="salon-form-group">
                                    <label htmlFor="salon-service">
                                        Select Service
                                    </label>

                                    <select
                                        id="salon-service"
                                        name="service"
                                        value={formData.service}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Choose a service</option>
                                        <option value="Hair Styling">Hair Styling</option>
                                        <option value="Hair Colour">Hair Colour</option>
                                        <option value="Men's Grooming">Men's Grooming</option>
                                        <option value="Skin & Facial">Skin & Facial</option>
                                        <option value="Party Makeup">Party Makeup</option>
                                        <option value="Bridal Makeup">Bridal Makeup</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <div className="salon-form-row">
                                    <div className="salon-form-group">
                                        <label htmlFor="salon-date">
                                            Preferred Date
                                        </label>

                                        <input
                                            id="salon-date"
                                            type="date"
                                            name="date"
                                            min={new Date().toISOString().split('T')[0]}
                                            value={formData.date}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="salon-form-group">
                                        <label htmlFor="salon-time">
                                            Preferred Time
                                        </label>

                                        <select
                                            id="salon-time"
                                            name="time"
                                            value={formData.time}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">Select time</option>
                                            <option value="10:00 AM">10:00 AM</option>
                                            <option value="12:00 PM">12:00 PM</option>
                                            <option value="02:00 PM">02:00 PM</option>
                                            <option value="04:00 PM">04:00 PM</option>
                                            <option value="06:00 PM">06:00 PM</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="salon-form-group">
                                    <label htmlFor="salon-message">
                                        Additional Message
                                    </label>

                                    <textarea
                                        id="salon-message"
                                        name="message"
                                        placeholder="Tell us about your requirements..."
                                        rows="4"
                                        value={formData.message}
                                        onChange={handleChange}
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="salon-form-submit"
                                >
                                    Send Appointment Enquiry
                                    <span>→</span>
                                </button>

                            </form>

                        </div>

                    </div>

                )}

            </div>
        </section>
    )
}

export default SalonAppointment
