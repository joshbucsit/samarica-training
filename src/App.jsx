import './style.css'
import NavBar from './components/NavBar.jsx'
import Hero from './components/Hero.jsx'
import Partners from './components/Partners.jsx'
import Speakers from './components/Speakers.jsx'
import Participants from './components/Participants.jsx'
import Video from './components/Video.jsx'
import Gallery from './components/Gallery.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <div className="bg-surface text-on-surface selection:bg-primary-fixed selection:text-on-primary-fixed">
      <NavBar />
      <Hero />
      <Partners />
      <Speakers />
      <Participants />
      <Video />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
