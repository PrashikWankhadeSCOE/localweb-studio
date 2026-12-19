import Navbar from './components/common/Navbar'
import Hero from './components/home/Hero'
import TrustSection from "./components/home/TrustSection.jsx";
import Services from "./components/home/Services.jsx";
import Projects from "./components/home/Projects.jsx";
import WhyChooseUs from './components/home/WhyChooseUs'
import Process from './components/home/Process'
import Pricing from './components/home/Pricing'
import FAQ from './components/home/FAQ'
import ContactCTA from './components/home/ContactCTA'
import Footer from './components/common/Footer'

import './styles/navbar.css'
import './styles/hero.css'
import './styles/trust.css'
import './styles/services.css'
import './styles/projects.css'
import './styles/why.css'
import './styles/process.css'
import './styles/pricing.css'
import './styles/faq.css'
import './styles/contact-cta.css'
import './styles/footer.css'

function App() {
  return (
      <>
        <Navbar />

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
          <Footer />
      </>
  )
}

export default App