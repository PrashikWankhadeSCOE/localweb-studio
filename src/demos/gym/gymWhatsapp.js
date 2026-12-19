
const GYM_WHATSAPP_NUMBER = '918626045643'

export function getGymWhatsAppLink(message = "Hello IronCore Fitness! I'm interested in your gym membership. Please share more details.") {
    return `https://wa.me/${GYM_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export default GYM_WHATSAPP_NUMBER
