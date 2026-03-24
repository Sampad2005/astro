import { Link } from 'react-router-dom'

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/booking', label: 'Book Consultation' },
]

const serviceLinks = [
  { to: '/kundli', label: 'Kundli Reading' },
  { to: '/services', label: 'Career Astrology' },
  { to: '/services', label: 'Marriage Guidance' },
  { to: '/stones', label: 'Gemstone Advice' },
]

function Footer() {
  return (
    <footer className="mt-8 border-t border-[#e5c67a] bg-gradient-to-b from-[#fff4d6] to-[#ffe6b0] text-[#543204]">
      <div className="mx-auto grid w-full max-w-[1400px] gap-10 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-4">
          <h2 className="text-2xl font-extrabold tracking-wide text-[#7a1e00]">
            Astro Aura
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#6a4b1f]">
            Trusted Vedic astrology guidance for career, relationship, health, and
            life decisions. Private consultations with practical remedies.
          </p>
          <Link
            to="/contact"
            className="mt-5 inline-flex rounded-full bg-gradient-to-r from-[#7a1300] to-[#a33a06] px-5 py-2.5 text-sm font-semibold text-[#ffe9b3] shadow transition hover:brightness-110"
          >
            Talk to an Astrologer
          </Link>
        </div>

        <div className="sm:grid sm:grid-cols-2 sm:gap-8 lg:col-span-8 lg:grid-cols-3">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[#8a4e00]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {quickLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-[#5f4d2f] transition hover:text-[#8a2b00]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 sm:mt-0">
            <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[#8a4e00]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {serviceLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-[#5f4d2f] transition hover:text-[#8a2b00]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 sm:mt-0">
            <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[#8a4e00]">
              Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#5f4d2f]">
              <li>Phone: +91 97326 97585</li>
              <li>Email: support@astroaura.in</li>
              <li>Hours: 8:00 AM - 10:00 PM (IST)</li>
              <li>
                <Link to="/contact" className="font-semibold text-[#7a1300] hover:underline">
                  Send a message
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-[#dfb457] bg-[#fff2cf]">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-2 px-4 py-4 text-xs text-[#7a5a2a] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
          <p>© {new Date().getFullYear()} Astro Aura. All rights reserved.</p>
          <p>Guidance. Balance. Clarity.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer