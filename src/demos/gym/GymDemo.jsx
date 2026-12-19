
import GymNavbar from './components/GymNavbar'
import GymHero from './components/GymHero'
import GymAbout from './components/GymAbout'
import GymPrograms from './components/GymPrograms'
import GymMembership from './components/GymMembership'
import GymGallery from './components/GymGallery'
import GymTestimonials from './components/GymTestimonials'
import GymCTA from './components/GymCTA'
import GymFooter from './components/GymFooter'
import GymWhatsAppButton from './components/GymWhatsAppButton'

import './styles/gym-whatsapp.css'
import './styles/gym-footer.css'
import './styles/gym-cta.css'
import './styles/gym-testimonials.css'
import './styles/gym-gallery.css'
import './styles/gym-membership.css'
import './styles/gym-programs.css'
import './styles/gym-about.css'
import './styles/gym.css'
import './styles/gym-navbar.css'
import './styles/gym-hero.css'

function GymDemo() {
    return (
        <div className="gym-demo">
            <GymNavbar />
            <main>
                <GymHero />
                <GymAbout/>
                <GymPrograms />
                <GymMembership />
                <GymGallery />
                <GymTestimonials />
                <GymCTA />
            </main>
            <GymFooter />
            <GymWhatsAppButton />
        </div>
    )
}

export default GymDemo
