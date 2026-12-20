
const RESTAURANT_WHATSAPP_NUMBER = '918626045643'

export function getRestaurantWhatsAppLink(message) {
    return `https://wa.me/${RESTAURANT_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function getReservationMessage(formData) {
    return `Hello The Grand Table!

I would like to enquire about a table reservation.

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Guests: ${formData.guests}
Date: ${formData.date}
Time: ${formData.time}
Special Requests: ${formData.requests || 'None'}

Please let me know if a table is available.

Thank you!`
}

export default RESTAURANT_WHATSAPP_NUMBER
