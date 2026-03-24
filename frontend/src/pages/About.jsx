import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const values = [
  {
    title: 'Authentic Vedic Foundation',
    detail: 'Every recommendation is based on classical principles adapted to practical modern life decisions.',
  },
  {
    title: 'Clarity Over Complexity',
    detail: 'We explain predictions in simple language so you can take action without confusion.',
  },
  {
    title: 'Practical Remedy Focus',
    detail: 'Our remedy plans are designed to be realistic, sustainable, and easy to follow daily.',
  },
]

const milestones = [
  { value: '15+', label: 'Years of Practice' },
  { value: '20K+', label: 'Consultations Completed' },
  { value: '4.9/5', label: 'Client Satisfaction' },
]

const process = [
  {
    title: 'Understand Your Concern',
    detail: 'We first listen carefully to your current life priority and background context.',
  },
  {
    title: 'Analyze the Right Factors',
    detail: 'Our astrologer evaluates chart strength, dasha timing, and key transits.',
  },
  {
    title: 'Guide You with Next Steps',
    detail: 'You receive practical actions, remedies, and timing suggestions to move confidently.',
  },
]

function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fff3ca] via-[#f8ca3f] to-[#ffe9b6] text-[#3b2406]">
      <section className="mx-auto grid w-full max-w-[1400px] gap-8 px-4 pb-10 pt-10 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-10 lg:pt-14">
        <div className="lg:col-span-7">
          <p className="inline-block rounded-full border border-[#7e4f00]/35 bg-[#ffd767] px-4 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#7e4f00]">
            ABOUT ASTRO AURA
          </p>
          <h1 className="mt-4 bg-gradient-to-r from-[#6a1200] via-[#832600] to-[#a85a00] bg-clip-text text-4xl font-extrabold leading-tight text-transparent sm:text-5xl lg:text-6xl">
            Trusted Astrology Guidance with Practical Direction
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#5c3908] sm:text-base">
            Astro Aura was built to make Vedic astrology useful for real life choices. We help clients
            understand timing, opportunities, and challenges with a balanced approach that combines
            spiritual depth and practical action.
          </p>

          <div className="mt-7 grid gap-2.5 sm:grid-cols-3">
            {milestones.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#7e4f00]/20 bg-white/55 px-3 py-3 text-center"
              >
                <p className="text-xl font-extrabold text-[#7a1300]">{item.value}</p>
                <p className="text-xs font-semibold text-[#6d4305]">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border border-[#7e4f00]/20 bg-white/55 p-6 shadow-2xl backdrop-blur lg:col-span-5"
        >
          <h2 className="text-xl font-bold text-[#541f00]">Why People Trust Us</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#5c3908]">
            <li className="rounded-lg border border-[#7e4f00]/15 bg-[#fff3cd] px-3 py-2">
              Personalized chart reading for each client
            </li>
            <li className="rounded-lg border border-[#7e4f00]/15 bg-[#fff3cd] px-3 py-2">
              Confidential and respectful consultation process
            </li>
            <li className="rounded-lg border border-[#7e4f00]/15 bg-[#fff3cd] px-3 py-2">
              Clear communication without unnecessary jargon
            </li>
            <li className="rounded-lg border border-[#7e4f00]/15 bg-[#fff3cd] px-3 py-2">
              Action-focused recommendations and remedies
            </li>
          </ul>
        </motion.div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 pb-10 sm:px-6 lg:px-10">
        <div className="rounded-3xl border border-[#7e4f00]/15 bg-white/55 p-6 shadow-lg backdrop-blur sm:p-8">
          <h2 className="text-2xl font-bold text-[#4f2d00] sm:text-3xl">Our Core Values</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {values.map((value) => (
              <article key={value.title} className="rounded-2xl border border-[#7e4f00]/15 bg-[#fff1c6] p-5">
                <h3 className="text-lg font-bold text-[#4f2d00]">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6d4305]">{value.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 pb-16 sm:px-6 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#7e4f00]/15 bg-white/55 p-6 shadow backdrop-blur lg:col-span-7">
            <h2 className="text-2xl font-bold text-[#4f2d00]">How We Work with You</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {process.map((step, index) => (
                <div key={step.title} className="rounded-xl border border-[#7e4f00]/15 bg-[#fff4d7] p-4">
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#8d2c00]">STEP {index + 1}</p>
                  <h3 className="mt-2 text-base font-bold text-[#4f2d00]">{step.title}</h3>
                  <p className="mt-1.5 text-sm text-[#6d4305]">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-[#6f1200] to-[#8d2207] p-6 text-[#ffe8b8] shadow-xl lg:col-span-5">
            <h2 className="text-2xl font-bold">Ready for a Personalized Session?</h2>
            <p className="mt-2 text-sm text-[#ffe7b1]">
              Book a consultation and get structured guidance for career, relationship, health, and life decisions.
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <Link
                to="/booking"
                className="rounded-xl bg-[#ffd767] px-5 py-3 text-center text-sm font-bold text-[#5a3200] transition hover:bg-[#ffe08a]"
              >
                Book Consultation
              </Link>
              <Link
                to="/contact"
                className="rounded-xl border border-[#ffd767] px-5 py-3 text-center text-sm font-semibold transition hover:bg-[#9a2007]"
              >
                Contact Our Team
              </Link>
            </div>
            <p className="mt-4 text-xs text-[#ffdca6]">Support hours: 8:00 AM - 10:00 PM (IST)</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
