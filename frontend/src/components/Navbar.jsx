import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/kundli', label: 'Kundli' },
  { to: '/stones', label: 'Stones' },
  { to: '/booking', label: 'Booking' },
  { to: '/contact', label: 'Contact' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { pathname } = useLocation()

  const closeMenu = () => setIsOpen(false)

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  return (
    <header className="sticky top-0 z-50 border-b border-[#e8c87a]/70 bg-[#fff8e7]/95 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-2 px-3 py-2.5 sm:px-4 sm:py-3 lg:px-10">
        <div className="min-w-0 max-w-[72vw] sm:max-w-none">
          <h1 className="truncate text-xs font-extrabold tracking-wide text-[#7a1300] sm:text-sm md:text-base lg:text-xl">
            মা দুর্গা জ্যোতিষ বিভাগ
          </h1>
          <p className="hidden text-[10px] font-semibold tracking-[0.16em] text-[#8a5d00] lg:block">
            TRUSTED VEDIC ASTROLOGY
          </p>
        </div>

        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className="shrink-0 rounded-lg border border-[#d9b157] bg-[#fff0c7] p-2 text-[#7a1300] shadow-sm lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div className="hidden items-center gap-3 lg:flex">
          <ul className="flex items-center gap-1 rounded-full border border-[#e5c67a] bg-white/70 p-1 shadow-sm">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `rounded-full px-3 py-1.5 text-sm font-semibold transition ${
                      isActive
                        ? 'bg-gradient-to-r from-[#7a1300] to-[#a33a06] text-[#ffe9b3] shadow'
                        : 'text-[#5f4d2f] hover:bg-[#fff1ca] hover:text-[#8a2b00]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <NavLink
            to="/booking"
            className="rounded-full bg-gradient-to-r from-[#7a1300] to-[#a33a06] px-4 py-2 text-sm font-semibold text-[#ffe9b3] shadow-md transition hover:brightness-110"
          >
            Book Now
          </NavLink>
        </div>
      </nav>

      {isOpen && (
        <div className="max-h-[calc(100vh-74px)] overflow-y-auto border-t border-[#e8c87a] bg-[#fff9ec] px-3 py-3 shadow-sm lg:hidden sm:px-4">
          <ul className="flex flex-col gap-2 text-sm font-semibold">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-2 transition ${
                    isActive
                      ? 'bg-gradient-to-r from-[#c95f00] to-[#ec9f15] text-white'
                      : 'text-[#6a4b1f] hover:bg-[#ffefc7]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </ul>

          <NavLink
            to="/booking"
            onClick={closeMenu}
            className="mt-2 block rounded-lg bg-gradient-to-r from-[#7a1300] to-[#a33a06] px-4 py-2 text-center text-sm font-semibold text-[#ffe9b3]"
          >
            Book Consultation
          </NavLink>
        </div>
      )}
    </header>
  )
}

export default Navbar
