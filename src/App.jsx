import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'

import Navbar from './components/common/Navbar'
import Footer from './components/common/Footer'

import Home from './pages/Home'
import ServicesPage from './pages/ServicesPage'
import ProjectsPage from './pages/ProjectsPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import PrivacyPolicyPage from './pages/PrivacyPolicyPage'
import ScrollToTop from './components/common/ScrollToTop'
import GymDemo from './demos/gym/GymDemo'

import './styles/navbar.css'
import './styles/footer.css'
import './styles/inner-page.css'

function AppLayout() {
    const { pathname } = useLocation()

    const isGymDemo = pathname.startsWith('/demos/gym')

    return (
        <>
            <ScrollToTop />

            {!isGymDemo && <Navbar />}

            <Routes>
                {/* Keep ALL your existing routes here */}

                <Route path="/" element={<Home />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />

                <Route path="/demos/gym" element={<GymDemo />} />
            </Routes>

            {!isGymDemo && <Footer />}
        </>
    )
}

function App() {
    return (
        <BrowserRouter>
            <AppLayout />
        </BrowserRouter>
    )
}

export default App