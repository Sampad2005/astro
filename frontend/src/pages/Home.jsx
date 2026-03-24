import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const services = [
  {
    title: 'Kundli Matching',
    description: 'Compatibility analysis with detailed guna score and practical advice.',
  },
  {
    title: 'Career Astrology',
    description: 'Career timing, opportunity windows, and job/business direction planning.',
  },
  {
    title: 'Marriage Consultation',
    description: 'Personalized relationship guidance with long-term stability insights.',
  },
  {
    title: 'Gemstone Recommendation',
    description: 'Planet-specific gemstone suggestions with wearing method and timing.',
  },
  {
    title: 'Palm Reading Guidance',
    description: 'Life path interpretation with focus on growth, health, and wealth trends.',
  },
  {
    title: 'Dasha and Transit Analysis',
    description: 'Current planetary period analysis with actionable remedy suggestions.',
  },
]

const steps = [
  {
    title: 'Share Birth Details',
    description: 'Date, time, and place of birth with your primary concern.',
  },
  {
    title: 'Chart Study',
    description: 'Our astrologer studies graha strength, dasha, and transits.',
  },
  {
    title: 'Guidance and Remedies',
    description: 'You receive clear predictions and practical remedies.',
  },
]

const trustPoints = [
  'Private and confidential consultation',
  'Clear language without technical confusion',
  'Video, audio, and chat consultation options',
]

const zodiac = [
  'Aries','Taurus','Gemini','Cancer','Leo','Virgo',
  'Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces',
]

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fff4cb] via-[#f9c616] to-[#ffe9a3] text-[#3b2406]">

      {/* HERO SECTION */}
      <section className="w-full border-y border-[#a868001f] bg-[radial-gradient(circle_at_78%_16%,_#ffe8a0_0%,_transparent_45%),linear-gradient(120deg,_#eeb100_0%,_#f9c616_48%,_#ffdb75_100%)]">
        <div className="mx-auto grid w-full max-w-[1480px] items-center gap-8 px-4 py-8 sm:px-8 sm:py-10 lg:min-h-[calc(100vh-72px)] lg:grid-cols-2 lg:gap-16 lg:px-16 lg:py-14">

          {/* LEFT TEXT */}
          <div>
            <p className="inline-block rounded-full border border-[#7e4f00]/40 bg-[#ffd767] px-3 py-1 text-[10px] font-semibold tracking-[0.12em] text-[#7e4f00] sm:px-4 sm:text-xs sm:tracking-[0.2em]">
              PROFESSIONAL VEDIC ASTROLOGY SERVICE
            </p>

            <h1 className="mt-4 bg-gradient-to-r from-[#6a1200] via-[#832600] to-[#a85a00] bg-clip-text text-3xl font-extrabold leading-[1.05] text-transparent sm:text-5xl lg:text-7xl">
              Professional Astrology Guidance for Every Major Decision
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#5c3908] sm:text-lg">
              Accurate kundli reading, marriage compatibility, career forecast, gemstone
              recommendation, and practical Vedic remedies from experienced jyotishi experts.
            </p>

            <ul className="mt-5 space-y-2 text-sm text-[#623c08] sm:text-base">
              {trustPoints.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-[#8d2c00]"></span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* BUTTONS */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/kundli"
                className="rounded-xl bg-gradient-to-r from-[#7e1400] to-[#a02000] px-7 py-3 text-center text-sm font-semibold text-white shadow-lg transition hover:scale-[1.02]"
              >
                Get Detailed Kundli Report
              </Link>

              <Link
                to="/booking"
                className="rounded-xl border border-[#7e4f00]/50 bg-white/45 backdrop-blur px-7 py-3 text-center text-sm font-semibold text-[#4d2c00] transition hover:bg-[#ffe298]"
              >
                Book Consultation Call
              </Link>
            </div>

            {/* STATS */}
            <div className="mt-8 grid grid-cols-1 gap-3 text-center sm:grid-cols-3 sm:gap-4">
              {[
                { num: '15+', label: 'Years Experience' },
                { num: '20k+', label: 'Consultations' },
                { num: '4.9', label: 'Client Rating' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-[#7e4f00]/20 bg-white/45 p-3 shadow-sm backdrop-blur"
                >
                  <p className="text-lg font-bold sm:text-xl">{item.num}</p>
                  <p className="text-[11px] sm:text-xs">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative mx-auto w-full max-w-[520px] lg:max-w-none"
          >
            {/* Glow */}
            <div className="absolute -inset-6 rounded-[40px] bg-gradient-to-br from-[#7e1400]/35 via-[#f9c616]/40 to-[#7e1400]/25 blur-3xl"></div>

            {/* Card */}
            <div className="relative z-10 rounded-[30px] border border-[#7e4f00]/30 bg-white/25 p-3 shadow-2xl backdrop-blur-xl">

              <img
                src="/image.jpeg"
                alt="Astrologer"
                loading="eager"
                className="h-[380px] w-full rounded-2xl object-cover object-top transition duration-500 hover:scale-[1.01] sm:h-[600px]"
              />

              {/* Badge */}
              <div className="absolute left-3 top-3 rounded-full bg-[#7e1400] px-3 py-1 text-[10px] text-white shadow sm:left-4 sm:top-4 sm:px-4 sm:text-xs">
                Verified Astrologer
              </div>

              {/* Bottom Card */}
              <div className="mt-3 rounded-xl border bg-[#fff3cc] px-4 py-2 text-xs text-[#5a3200] shadow sm:absolute sm:-bottom-6 sm:right-4 sm:mt-0">
                Contact in +91-9732697585
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-6xl px-4 pb-10 pt-10">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-2xl font-bold sm:text-3xl">Popular Astrology Services</h2>
          <Link to="/services" className="text-sm font-semibold text-[#7e1400] underline-offset-4 hover:underline">
            View full service list
          </Link>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-2xl border border-[#7e4f00]/15 bg-white/50 p-5 shadow transition hover:-translate-y-1 hover:shadow-xl backdrop-blur"
            >
              <h3 className="text-lg font-bold">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6d4305]">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="mx-auto max-w-6xl px-4 pb-10">
        <div className="rounded-2xl border border-[#7e4f00]/15 bg-white/50 p-6 shadow backdrop-blur">
          <h2 className="text-2xl font-bold sm:text-3xl">How Consultation Works</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.title} className="rounded-xl border border-[#7e4f00]/15 bg-[#fff2c3] p-4">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#8d2c00]">STEP {index + 1}</p>
                <h3 className="mt-2 text-lg font-bold text-[#4f2d00]">{step.title}</h3>
                <p className="mt-2 text-sm text-[#6d4305]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ZODIAC */}
      <section className="mx-auto max-w-6xl px-4 pb-10">
        <div className="rounded-2xl border border-[#7e4f00]/15 bg-white/50 p-6 shadow backdrop-blur">
          <h2 className="text-2xl font-bold sm:text-3xl">Daily Horoscope</h2>
          <p className="text-sm mt-2 text-[#5c3908]">
            Check your rashifal for today.
          </p>

          <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {zodiac.map((sign) => (
              <div
                key={sign}
                className="bg-[#fff2c3] text-center py-2 rounded-lg font-semibold hover:bg-[#ffe082] cursor-pointer transition"
              >
                {sign}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="rounded-2xl bg-gradient-to-r from-[#6f1200] to-[#8d2207] p-6 text-[#ffe8b8] shadow-lg">
          <h2 className="text-2xl font-bold sm:text-3xl">Need Urgent Guidance?</h2>
          <p className="mt-2 text-sm">
            Talk to expert astrologers for career, marriage, health, or life issues.
          </p>

          <div className="mt-5 flex flex-col sm:flex-row gap-3">
            <Link
              to="/contact"
              className="bg-[#ffd767] text-[#5a3200] px-5 py-3 rounded-xl font-bold text-center hover:bg-[#ffe08a]"
            >
              Contact Now
            </Link>

            <Link
              to="/services"
              className="border border-[#ffd767] px-5 py-3 rounded-xl text-center hover:bg-[#9a2007]"
            >
              View Services
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}

export default Home