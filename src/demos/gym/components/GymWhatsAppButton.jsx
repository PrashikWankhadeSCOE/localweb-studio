
import { getGymWhatsAppLink } from '../gymWhatsApp'

function GymWhatsAppButton() {
    return (
        <a
            href={getGymWhatsAppLink(
                "Hello IronCore Fitness! I'm interested in your gym. Please share more details."
            )}
            className="gym-whatsapp-float"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with IronCore Fitness on WhatsApp"
            title="Chat with us on WhatsApp"
        >
            <svg
                viewBox="0 0 32 32"
                aria-hidden="true"
                className="gym-whatsapp-icon"
            >
                <path
                    fill="currentColor"
                    d="M16 3C8.8 3 3 8.7 3 15.8c0 2.3.6 4.5 1.8 6.5L3 29l7-1.8c1.8 1 3.9 1.5 6 1.5 7.2 0 13-5.8 13-12.9S23.2 3 16 3Zm0 23.5c-1.8 0-3.5-.5-5-1.4l-.4-.2-4.1 1.1 1.1-4-.3-.4a10.7 10.7 0 0 1-1.7-5.8C5.6 9.9 10.3 5.3 16 5.3s10.4 4.6 10.4 10.3S21.7 26.5 16 26.5Zm5.7-7.7c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.5-.6c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.6-.9-2.1-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.3.2-.6.2-1.1.1-1.3-.1-.1-.3-.2-.6-.3Z"
                />
            </svg>
        </a>
    )
}

export default GymWhatsAppButton
