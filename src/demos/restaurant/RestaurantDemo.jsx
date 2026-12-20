
import './styles/restaurant.css'
import './styles/restaurant-navbar.css'
import './styles/restaurant-hero.css'
import './styles/restaurant-story.css'
import './styles/restaurant-dishes.css'
import './styles/restaurant-experience.css'
import './styles/restaurant-digital-menu.css'
import './styles/restaurant-gallery.css'
import './styles/restaurant-testimonials.css'
import './styles/restaurant-reservation.css'

import RestaurantWhatsAppButton from './components/RestaurantWhatsAppButton'
import RestaurantFooter from './components/RestaurantFooter'
import RestaurantReservation from './components/RestaurantReservation'
import RestaurantTestimonials from './components/RestaurantTestimonials'
import RestaurantGallery from './components/RestaurantGallery'
import RestaurantDigitalMenu from './components/RestaurantDigitalMenu'
import RestaurantExperience from './components/RestaurantExperience'
import RestaurantDishes from './components/RestaurantDishes'
import RestaurantStory from './components/RestaurantStory'
import RestaurantNavbar from './components/RestaurantNavbar'
import RestaurantHero from './components/RestaurantHero'

function RestaurantDemo() {
    return (
        <div className="restaurant-demo" id ="home">
            <RestaurantNavbar />

            <main>
                <RestaurantHero />
                <RestaurantStory />
                <RestaurantDishes />
                <RestaurantExperience />
                <RestaurantDigitalMenu />
                <RestaurantGallery />
                <RestaurantTestimonials />
                <RestaurantReservation />
            </main>
            <RestaurantFooter />
            <RestaurantWhatsAppButton />
        </div>
    )
}

export default RestaurantDemo
