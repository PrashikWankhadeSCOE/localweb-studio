
import Hero from '../components/home/Hero'
import TrustSection from '../components/home/TrustSection'
import Services from '../components/home/Services'
import Projects from '../components/home/Projects'
import WhyChooseUs from '../components/home/WhyChooseUs'
import Process from '../components/home/Process'
import Pricing from '../components/home/Pricing'
import FAQ from '../components/home/FAQ'
import ContactCTA from '../components/home/ContactCTA'

import '../styles/hero.css'
import '../styles/trust.css'
import '../styles/services.css'
import '../styles/projects.css'
import '../styles/why.css'
import '../styles/process.css'
import '../styles/pricing.css'
import '../styles/faq.css'
import '../styles/contact-cta.css'

function Home() {
    return (
        <main className="site-main">
            <Hero />
            <TrustSection />
            <Services />
            <Projects />
            <WhyChooseUs />
            <Process />
            <Pricing />
            <FAQ />
            <ContactCTA />
        </main>
    )
}

export default Home
