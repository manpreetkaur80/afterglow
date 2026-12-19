import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import ReleaseStory from './components/ReleaseStory.jsx'
import ListenPlayer from './components/ListenPlayer.jsx'
import VisualGallery from './components/VisualGallery.jsx'
import Credits from './components/Credits.jsx'
import Footer from './components/Footer.jsx'
import ScrollFX from './components/ScrollFX.jsx'
import Cursor from './components/Cursor.jsx'
import BackToTop from './components/BackToTop.jsx'

export default function App() {
  return (
    <>
      <a className="skip" href="#release">Skip to content</a>
      <Navbar />
      <main>
        <Hero />
        <ReleaseStory />
        <ListenPlayer />
        <VisualGallery />
        <Credits />
      </main>
      <Footer />
      <BackToTop />
      <ScrollFX />
      <Cursor />
      <div className="grain" aria-hidden="true" />
    </>
  )
}
