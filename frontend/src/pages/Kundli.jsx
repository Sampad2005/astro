import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const reportHighlights = [
  'Detailed birth chart and planetary strengths',
  'Career, marriage, and finance timing insights',
  'Dasha and transit analysis with clear action points',
  'Personalized remedies, mantras, and gemstone guidance',
]

const processSteps = [
  {
    title: 'Submit Accurate Birth Details',
    description: 'Share date, time, and place of birth for precise chart calculation.',
  },
  {
    title: 'Expert Chart Interpretation',
    description: 'Our astrologer studies lagna, houses, yogas, dasha, and current transits.',
  },
  {
    title: 'Receive Practical Guidance',
    description: 'Get predictions with practical remedies and a priority action plan.',
  },
]

const faqItems = [
  {
    question: 'How long does the Kundli report take?',
    answer: 'Most reports are shared within 24 to 48 hours after details are verified.',
  },
  {
    question: 'What if my birth time is not exact?',
    answer: 'You can still submit details. We provide guidance and suggest best-next steps.',
  },
  {
    question: 'Will my personal details stay private?',
    answer: 'Yes. Your information is kept confidential and used only for consultation.',
  },
]

function Kundli() {
  const [form, setForm] = useState({
    name: '',
    dob: '',
    tob: '',
    pob: '',
    phone: '',
    concern: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    if (submitted) {
      setSubmitted(false)
    }
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    console.log(form)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fff4cb] via-[#f9c616] to-[#ffe9a3] text-[#3b2406]">

      <section className="mx-auto grid w-full max-w-[1400px] gap-8 px-4 pb-10 pt-10 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:pt-14">
        <div className="lg:col-span-7">
          <p className="inline-block rounded-full border border-[#7e4f00]/35 bg-[#ffd767] px-4 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#7e4f00]">
            PRECISE KUNDLI ANALYSIS
          </p>
          <h1 className="mt-4 bg-gradient-to-r from-[#6a1200] via-[#832600] to-[#a85a00] bg-clip-text text-4xl font-extrabold leading-tight text-transparent sm:text-5xl lg:text-6xl">
            Professional Kundli Report for Clear Life Decisions
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#5c3908] sm:text-base">
            Receive a structured report covering strengths, challenges, and timing for career,
            marriage, finance, and personal growth with practical Vedic remedies.
          </p>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {reportHighlights.map((item) => (
              <div
                key={item}
                className="rounded-xl border border-[#7e4f00]/15 bg-white/55 px-4 py-3 text-sm text-[#4f3209] shadow-sm backdrop-blur"
              >
                {item}
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3 text-xs font-semibold text-[#6b4204]">
            <span className="rounded-full border border-[#7e4f00]/20 bg-[#ffe8aa] px-3 py-1.5">Private Consultation</span>
            <span className="rounded-full border border-[#7e4f00]/20 bg-[#ffe8aa] px-3 py-1.5">24-48 Hour Delivery</span>
            <span className="rounded-full border border-[#7e4f00]/20 bg-[#ffe8aa] px-3 py-1.5">Practical Remedies</span>
          </div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          onSubmit={handleSubmit}
          className="rounded-3xl border border-[#7e4f00]/25 bg-white/55 p-5 shadow-2xl backdrop-blur lg:col-span-5 sm:p-6"
        >
          <h2 className="text-xl font-bold text-[#541f00]">Request Your Kundli Report</h2>
          <p className="mt-1 text-xs text-[#6f4711] sm:text-sm">
            Fill accurate details for better prediction quality.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5 text-sm font-semibold text-[#5b3909]">
              Full Name
              <input
                className="rounded-xl border border-[#7e4f00]/30 bg-white/70 px-4 py-2.5 text-sm font-normal outline-none transition focus:ring-2 focus:ring-[#a85a00]"
                name="name"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </label>

            <label className="flex flex-col gap-1.5 text-sm font-semibold text-[#5b3909]">
              Mobile Number
              <input
                className="rounded-xl border border-[#7e4f00]/30 bg-white/70 px-4 py-2.5 text-sm font-normal outline-none transition focus:ring-2 focus:ring-[#a85a00]"
                name="phone"
                placeholder="+91"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </label>

            <label className="flex flex-col gap-1.5 text-sm font-semibold text-[#5b3909]">
              Date of Birth
              <input
                type="date"
                className="rounded-xl border border-[#7e4f00]/30 bg-white/70 px-4 py-2.5 text-sm font-normal outline-none transition focus:ring-2 focus:ring-[#a85a00]"
                name="dob"
                value={form.dob}
                onChange={handleChange}
                required
              />
            </label>

            <label className="flex flex-col gap-1.5 text-sm font-semibold text-[#5b3909]">
              Time of Birth
              <input
                type="time"
                className="rounded-xl border border-[#7e4f00]/30 bg-white/70 px-4 py-2.5 text-sm font-normal outline-none transition focus:ring-2 focus:ring-[#a85a00]"
                name="tob"
                value={form.tob}
                onChange={handleChange}
                required
              />
            </label>

            <label className="flex flex-col gap-1.5 text-sm font-semibold text-[#5b3909] sm:col-span-2">
              Place of Birth
              <input
                className="rounded-xl border border-[#7e4f00]/30 bg-white/70 px-4 py-2.5 text-sm font-normal outline-none transition focus:ring-2 focus:ring-[#a85a00]"
                name="pob"
                placeholder="City, State, Country"
                value={form.pob}
                onChange={handleChange}
                required
              />
            </label>

            <label className="flex flex-col gap-1.5 text-sm font-semibold text-[#5b3909] sm:col-span-2">
              Main Concern (Optional)
              <textarea
                className="rounded-xl border border-[#7e4f00]/30 bg-white/70 px-4 py-2.5 text-sm font-normal outline-none transition focus:ring-2 focus:ring-[#a85a00]"
                name="concern"
                rows="3"
                placeholder="Career, marriage, finance, health, or other concern"
                value={form.concern}
                onChange={handleChange}
              />
            </label>
          </div>

          <button
            type="submit"
            className="mt-5 w-full rounded-xl bg-gradient-to-r from-[#7e1400] to-[#a02000] px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.01]"
          >
            Generate My Kundli Request
          </button>

          {submitted && (
            <p className="mt-3 rounded-lg border border-[#7e4f00]/25 bg-[#fff0c7] px-3 py-2 text-xs text-[#6d4305]">
              Your details have been captured. Our team will contact you shortly.
            </p>
          )}
        </motion.form>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 pb-10 sm:px-6 lg:px-10">
        <div className="rounded-3xl border border-[#7e4f00]/15 bg-white/45 p-6 shadow backdrop-blur sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-2xl font-bold text-[#4f2d00] sm:text-3xl">How It Works</h2>
            <p className="text-sm text-[#6d4305]">A transparent process with expert interpretation.</p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {processSteps.map((step, idx) => (
              <div key={step.title} className="rounded-2xl border border-[#7e4f00]/15 bg-[#fff1c6] p-5">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#8d2c00]">STEP {idx + 1}</p>
                <h3 className="mt-2 text-lg font-bold text-[#4f2d00]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6d4305]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 pb-16 sm:px-6 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#7e4f00]/15 bg-white/45 p-6 shadow backdrop-blur lg:col-span-7">
            <h2 className="text-2xl font-bold text-[#4f2d00]">Frequently Asked Questions</h2>
            <div className="mt-4 space-y-3">
              {faqItems.map((item) => (
                <div key={item.question} className="rounded-xl border border-[#7e4f00]/15 bg-[#fff4d7] p-4">
                  <h3 className="text-sm font-bold text-[#5b3303] sm:text-base">{item.question}</h3>
                  <p className="mt-1.5 text-sm text-[#6d4305]">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-[#6f1200] to-[#8d2207] p-6 text-[#ffe8b8] shadow-xl lg:col-span-5">
            <h2 className="text-2xl font-bold">Need Priority Consultation?</h2>
            <p className="mt-2 text-sm text-[#ffe7b1]">
              If you need urgent guidance, connect directly and schedule your consultation slot.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row lg:flex-col">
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
                Contact Support
              </Link>
            </div>
            <p className="mt-4 text-xs text-[#ffdca6]">Available daily: 8:00 AM - 10:00 PM (IST)</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Kundli