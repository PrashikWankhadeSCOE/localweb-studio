import './styles/salon.css'
import './styles/salon-appointment.css'
import './styles/salon-footer.css'

import SalonFooter from './components/SalonFooter'
import SalonAppointment from './components/SalonAppointment'
import SalonNavbar from "./components/SalonNavbar";
import SalonHero from "./components/SalonHero";
import SalonAbout from './components/SalonAbout'
import SalonServices from './components/SalonServices'
import SalonBridal from './components/SalonBridal'
import SalonStylists from './components/SalonStylists'
import SalonPricing from './components/SalonPricing'
import SalonGallery from './components/SalonGallery'

function SalonDemo() {
    return (
        <div className="salon-demo" id="home">
            <SalonNavbar />

            <main>
                <SalonHero />
                <SalonAbout />
                <SalonServices />
                <SalonBridal />
                <SalonStylists />
                <SalonPricing />
                <SalonGallery />
                <SalonAppointment />
            </main>
            <SalonFooter />
        </div>
    )
}

export default SalonDemo