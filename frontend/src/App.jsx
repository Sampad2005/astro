import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Services from './pages/Services.jsx'
import Kundli from './pages/Kundli.jsx'
import Stones from './pages/Stones.jsx'
import Booking from './pages/Booking.jsx'
import Contact from './pages/Contact.jsx'

function App() {
  const { pathname } = useLocation()
  const isFullBleedPage = pathname === '/' || pathname === '/kundli' || pathname === '/stones' || pathname === '/services' || pathname === '/about' || pathname === '/booking' || pathname === '/contact'

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#fdf4e7_0%,_#fffdf8_38%,_#f2f7ff_100%)] text-slate-800">
      <Navbar />
      <main
        className={
          isFullBleedPage
            ? 'w-full'
            : 'mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8'
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/kundli" element={<Kundli />} />
          <Route path="/stones" element={<Stones />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
