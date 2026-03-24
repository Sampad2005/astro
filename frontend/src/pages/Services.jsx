import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const serviceCatalog = [
  {
    title: 'Detailed Birth Chart Reading',
    duration: '45 mins',
    price: 'Rs. 999',
    description:
      'In-depth chart interpretation covering strengths, weak houses, and actionable life guidance.',
    points: ['Career direction', 'Relationship patterns', 'Health and mindset alerts'],
  },
  {
    title: 'Career & Business Astrology',
    duration: '40 mins',
    price: 'Rs. 1,299',
    description:
      'Timing-focused consultation for job change, promotion windows, and business decision clarity.',
    points: ['Best timing periods', 'Role-fit analysis', 'Growth and risk indicators'],
  },
  {
    title: 'Marriage Compatibility Matching',
    duration: '50 mins',
    price: 'Rs. 1,499',
    description:
      'Kundli matching with guna score interpretation, dosha impact, and practical compatibility advice.',
    points: ['Guna and dosha check', 'Family harmony factors', 'Long-term stability outlook'],
  },
  {
    title: 'Gemstone Recommendation',
    duration: '30 mins',
    price: 'Rs. 799',
    description:
      'Chart-based gemstone selection with stone weight, metal, and wearing method guidance.',
    points: ['Suitable gemstone choice', 'Day and finger guidance', 'Remedy suitability check'],
  },
  {
    title: 'Dasha and Transit Analysis',
    duration: '35 mins',
    price: 'Rs. 1,099',
    description:
      'Current planetary period and transit review to align your next decisions with better timing.',
    points: ['Current dasha reading', 'Upcoming opportunities', 'Caution period planning'],
  },
  {
    title: 'Remedy and Mantra Plan',
    duration: '30 mins',
    price: 'Rs. 699',
    description:
      'Simple personalized remedy routine designed for practical daily implementation.',
    points: ['Mantra suggestions', 'Puja/remedy roadmap', 'Weekly follow plan'],
  },
]

const process = [
  {
    title: 'Share Birth Details',
    detail: 'Submit date, time, and place of birth along with your main concern.',
  },
  {
    title: 'Expert Analysis',
    detail: 'Our astrologer studies chart structure, dasha, and relevant transit movement.',
  },
  {
    title: 'Guidance Session',
    detail: 'Receive direct, clear recommendations and practical next-step actions.',
  },
]

const trustPoints = [
  'Private and confidential consultation',
  'No technical jargon, clear explanation',
  'Focused on actionable guidance',
  'Video, audio, and chat options available',
]

function Services() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fff3ca] via-[#f8ca3f] to-[#ffe9b6] text-[#3b2406]">
      <section className="mx-auto grid w-full max-w-[1400px] gap-8 px-4 pb-10 pt-10 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-10 lg:pt-14">
        <div className="lg:col-span-7">
          <p className="inline-block rounded-full border border-[#7e4f00]/35 bg-[#ffd767] px-4 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#7e4f00]">
            PROFESSIONAL ASTROLOGY SERVICES
          </p>
          <h1 className="mt-4 bg-gradient-to-r from-[#6a1200] via-[#832600] to-[#a85a00] bg-clip-text text-4xl font-extrabold leading-tight text-transparent sm:text-5xl lg:text-6xl">
            Services Designed for Real Life Decisions
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#5c3908] sm:text-base">
            Choose a consultation service based on your current life priority. Every session is
            focused on clarity, timing, and practical remedies.
          </p>

          <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
            {trustPoints.map((point) => (
              <p
                key={point}
                className="rounded-lg border border-[#7e4f00]/15 bg-white/55 px-3 py-2 text-sm text-[#5c3908]"
              >
                {point}
              </p>
            ))}
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/booking"
              className="rounded-xl bg-gradient-to-r from-[#7e1400] to-[#a02000] px-6 py-3 text-center text-sm font-semibold text-white shadow-lg transition hover:scale-[1.01]"
            >
              Book a Consultation
            </Link>
            <Link
              to="/contact"
              className="rounded-xl border border-[#7e4f00]/50 bg-white/50 px-6 py-3 text-center text-sm font-semibold text-[#4d2c00] transition hover:bg-[#ffe298]"
            >
              Talk to Support
            </Link>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border border-[#7e4f00]/20 bg-white/55 p-6 shadow-2xl backdrop-blur lg:col-span-5"
        >
          <h2 className="text-xl font-bold text-[#541f00]">Consultation Promise</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#5c3908]">
            <li className="rounded-lg border border-[#7e4f00]/15 bg-[#fff3cd] px-3 py-2">
              Dedicated 1:1 astrologer guidance
            </li>
            <li className="rounded-lg border border-[#7e4f00]/15 bg-[#fff3cd] px-3 py-2">
              Timing-first recommendations for important decisions
            </li>
            <li className="rounded-lg border border-[#7e4f00]/15 bg-[#fff3cd] px-3 py-2">
              Practical remedy plan you can follow daily
            </li>
          </ul>
          <p className="mt-4 text-xs text-[#7a5a2a]">Average response time: within 2 hours during working hours.</p>
        </motion.div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 pb-10 sm:px-6 lg:px-10">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-2xl font-bold text-[#4f2d00] sm:text-3xl">Service Catalog</h2>
          <p className="text-sm text-[#6d4305]">Transparent pricing with clear session coverage.</p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {serviceCatalog.map((service) => (
            <article
              key={service.title}
              className="rounded-2xl border border-[#7e4f00]/15 bg-white/55 p-5 shadow-lg backdrop-blur"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8d5b1d]">
                  {service.duration}
                </p>
                <p className="text-lg font-extrabold text-[#7a1300]">{service.price}</p>
              </div>

              <h3 className="mt-2 text-xl font-bold text-[#4f2d00]">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6d4305]">{service.description}</p>

              <ul className="mt-3 space-y-1.5 text-sm text-[#5f3a08]">
                {service.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <Link
                to="/booking"
                className="mt-4 inline-block rounded-lg bg-gradient-to-r from-[#7a1300] to-[#a33a06] px-4 py-2 text-sm font-semibold text-[#ffe9b3] transition hover:brightness-110"
              >
                Book This Service
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 pb-16 sm:px-6 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#7e4f00]/15 bg-white/50 p-6 shadow backdrop-blur lg:col-span-7">
            <h2 className="text-2xl font-bold text-[#4f2d00]">How It Works</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {process.map((step, index) => (
                <div key={step.title} className="rounded-xl border border-[#7e4f00]/15 bg-[#fff1c6] p-4">
                  <p className="text-xs font-semibold tracking-[0.14em] text-[#8d2c00]">STEP {index + 1}</p>
                  <h3 className="mt-2 text-base font-bold text-[#4f2d00]">{step.title}</h3>
                  <p className="mt-1.5 text-sm text-[#6d4305]">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-[#6f1200] to-[#8d2207] p-6 text-[#ffe8b8] shadow-xl lg:col-span-5">
            <h2 className="text-2xl font-bold">Need Urgent Guidance Today?</h2>
            <p className="mt-2 text-sm text-[#ffe7b1]">
              Book a priority slot and get focused consultation for immediate concerns.
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <Link
                to="/booking"
                className="rounded-xl bg-[#ffd767] px-5 py-3 text-center text-sm font-bold text-[#5a3200] transition hover:bg-[#ffe08a]"
              >
                Book Priority Slot
              </Link>
              <Link
                to="/contact"
                className="rounded-xl border border-[#ffd767] px-5 py-3 text-center text-sm font-semibold transition hover:bg-[#9a2007]"
              >
                Contact Team
              </Link>
            </div>
            <p className="mt-4 text-xs text-[#ffdca6]">Available daily: 8:00 AM - 10:00 PM (IST)</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services
