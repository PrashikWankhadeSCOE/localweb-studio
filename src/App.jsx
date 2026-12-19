import Navbar from './components/common/Navbar'
import Hero from './components/home/Hero'

import './styles/navbar.css'
import './styles/hero.css'

function App() {
  return (
      <>
        <Navbar />

        <main className="site-main">
          <Hero />
        </main>
      </>
  )
}

export default App