
import { getRestaurantWhatsAppLink } from '../restaurantWhatsApp'
import '../styles/restaurant-whatsapp.css'

function RestaurantWhatsAppButton() {
    const message = "Hello The Grand Table! I'm interested in your dining experience. Please share more details."

    const whatsappLink = getRestaurantWhatsAppLink(message)

    return (
        <a
            href={whatsappLink}
            className="restaurant-whatsapp-button"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with The Grand Table on WhatsApp"
            title="Chat with us on WhatsApp"
        >
            <svg
                viewBox="0 0 32 32"
                aria-hidden="true"
                focusable="false"
            >
                <path
                    fill="currentColor"
                    d="M16.04 3C8.86 3 3.02 8.83 3.02 16c0 2.3.61 4.55 1.77 6.52L3 29l6.68-1.75A13 13 0 0 0 16.04 29C23.2 29 29.04 23.17 29.04 16S23.2 3 16.04 3Zm0 23.83c-2.03 0-4.02-.55-5.75-1.6l-.41-.24-3.97 1.04 1.06-3.87-.27-.42A10.8 10.8 0 1 1 16.04 26.83Zm5.94-8.1c-.33-.16-1.94-.96-2.24-1.07-.3-.11-.52-.16-.74.16-.22.33-.85 1.07-1.04 1.3-.19.22-.38.24-.71.08-.33-.16-1.39-.51-2.65-1.63-.98-.87-1.64-1.94-1.83-2.27-.19-.33-.02-.5.14-.66.15-.14.33-.38.49-.57.16-.19.22-.33.33-.55.11-.22.05-.41-.03-.57-.08-.16-.74-1.78-1.01-2.44-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.41-.3.33-1.14 1.11-1.14 2.71s1.17 3.15 1.33 3.37c.16.22 2.3 3.51 5.58 4.92.78.34 1.39.54 1.86.69.78.25 1.49.21 2.05.13.63-.09 1.94-.8 2.22-1.57.27-.77.27-1.43.19-1.57-.08-.14-.3-.22-.63-.38Z"
                />
            </svg>
        </a>
    )
}

export default RestaurantWhatsAppButton
