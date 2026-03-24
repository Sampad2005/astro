import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'

const serviceOptions = [
  { value: 'kundli', label: 'Detailed Kundli Reading' },
  { value: 'career', label: 'Career and Business Guidance' },
  { value: 'relationship', label: 'Marriage and Relationship Consultation' },
  { value: 'gemstone', label: 'Gemstone Recommendation' },
  { value: 'transit', label: 'Dasha and Transit Analysis' },
]

const consultationSteps = [
  {
    title: 'Submit Request',
    detail: 'Fill your details and choose your consultation service.',
  },
  {
    title: 'Quick Confirmation',
    detail: 'Our team confirms the slot and communication mode.',
  },
  {
    title: 'Guidance Session',
    detail: 'Get clear predictions, timing insights, and remedies.',
  },
]

function Booking() {
  const [searchParams] = useSearchParams()
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    consultationMode: 'call',
    preferredDate: '',
    preferredTime: '',
    message: '',
  })

  useEffect(() => {
    const serviceFromQuery = searchParams.get('service')
    if (serviceFromQuery && serviceOptions.some((item) => item.value === serviceFromQuery)) {
      setForm((prev) => ({ ...prev, service: serviceFromQuery }))
    }
  }, [searchParams])

  const handleChange = (event) => {
    const { name, value } = event.target
    if (submitted) {
      setSubmitted(false)
    }
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    console.log(form)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#fff3ca] via-[#f8ca3f] to-[#ffe9b6] text-[#3b2406]">
      <section className="mx-auto grid w-full max-w-[1400px] gap-8 px-4 pb-10 pt-10 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-10 lg:pt-14">
        <div className="lg:col-span-7">
          <p className="inline-block rounded-full border border-[#7e4f00]/35 bg-[#ffd767] px-4 py-1 text-[11px] font-semibold tracking-[0.16em] text-[#7e4f00]">
            BOOK CONSULTATION
          </p>
          <h1 className="mt-4 bg-gradient-to-r from-[#6a1200] via-[#832600] to-[#a85a00] bg-clip-text text-4xl font-extrabold leading-tight text-transparent sm:text-5xl lg:text-6xl">
            Book Your Personalized Astrology Session
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#5c3908] sm:text-base">
            Select your service, share your concern, and lock a preferred slot. Our team will
            confirm your consultation shortly.
          </p>

          <div className="mt-7 grid gap-3 md:grid-cols-3">
            {consultationSteps.map((step, index) => (
              <div key={step.title} className="rounded-xl border border-[#7e4f00]/15 bg-white/55 p-4">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#8d2c00]">STEP {index + 1}</p>
                <h3 className="mt-2 text-base font-bold text-[#4f2d00]">{step.title}</h3>
                <p className="mt-1.5 text-sm text-[#6d4305]">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          onSubmit={handleSubmit}
          className="rounded-3xl border border-[#7e4f00]/20 bg-white/60 p-5 shadow-2xl backdrop-blur lg:col-span-5 sm:p-6"
        >
          <h2 className="text-xl font-bold text-[#541f00]">Consultation Request Form</h2>
          <p className="mt-1 text-xs text-[#6f4711] sm:text-sm">Fields marked by browser validation are required.</p>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5 text-sm font-semibold text-[#5b3909]">
              Full Name
              <input
                className="rounded-xl border border-[#7e4f00]/30 bg-white/80 px-4 py-2.5 text-sm font-normal outline-none transition focus:ring-2 focus:ring-[#a85a00]"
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
                className="rounded-xl border border-[#7e4f00]/30 bg-white/80 px-4 py-2.5 text-sm font-normal outline-none transition focus:ring-2 focus:ring-[#a85a00]"
                name="phone"
                placeholder="+91"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </label>

            <label className="flex flex-col gap-1.5 text-sm font-semibold text-[#5b3909] sm:col-span-2">
              Email Address
              <input
                className="rounded-xl border border-[#7e4f00]/30 bg-white/80 px-4 py-2.5 text-sm font-normal outline-none transition focus:ring-2 focus:ring-[#a85a00]"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </label>

            <label className="flex flex-col gap-1.5 text-sm font-semibold text-[#5b3909] sm:col-span-2">
              Service
              <select
                className="rounded-xl border border-[#7e4f00]/30 bg-white/80 px-4 py-2.5 text-sm font-normal outline-none transition focus:ring-2 focus:ring-[#a85a00]"
                name="service"
                value={form.service}
                onChange={handleChange}
                required
              >
                <option value="">Select preferred service</option>
                {serviceOptions.map((service) => (
                  <option key={service.value} value={service.value}>
                    {service.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-1.5 text-sm font-semibold text-[#5b3909]">
              Preferred Date
              <input
                type="date"
                name="preferredDate"
                value={form.preferredDate}
                onChange={handleChange}
                className="rounded-xl border border-[#7e4f00]/30 bg-white/80 px-4 py-2.5 text-sm font-normal outline-none transition focus:ring-2 focus:ring-[#a85a00]"
                required
              />
            </label>

            <label className="flex flex-col gap-1.5 text-sm font-semibold text-[#5b3909]">
              Preferred Time
              <input
                type="time"
                name="preferredTime"
                value={form.preferredTime}
                onChange={handleChange}
                className="rounded-xl border border-[#7e4f00]/30 bg-white/80 px-4 py-2.5 text-sm font-normal outline-none transition focus:ring-2 focus:ring-[#a85a00]"
                required
              />
            </label>

            <label className="flex flex-col gap-1.5 text-sm font-semibold text-[#5b3909] sm:col-span-2">
              Consultation Mode
              <select
                className="rounded-xl border border-[#7e4f00]/30 bg-white/80 px-4 py-2.5 text-sm font-normal outline-none transition focus:ring-2 focus:ring-[#a85a00]"
                name="consultationMode"
                value={form.consultationMode}
                onChange={handleChange}
                required
              >
                <option value="call">Phone Call</option>
                <option value="video">Video Consultation</option>
                <option value="chat">Chat Consultation</option>
              </select>
            </label>

            <label className="flex flex-col gap-1.5 text-sm font-semibold text-[#5b3909] sm:col-span-2">
              Main Concern
              <textarea
                className="rounded-xl border border-[#7e4f00]/30 bg-white/80 px-4 py-2.5 text-sm font-normal outline-none transition focus:ring-2 focus:ring-[#a85a00]"
                name="message"
                placeholder="Share your main issue so we can prepare better guidance"
                rows="3"
                value={form.message}
                onChange={handleChange}
              />
            </label>
          </div>

          <button
            className="mt-5 w-full rounded-xl bg-gradient-to-r from-[#7e1400] to-[#a02000] px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.01]"
            type="submit"
          >
            Submit Booking Request
          </button>

          {submitted && (
            <p className="mt-3 rounded-lg border border-[#7e4f00]/25 bg-[#fff0c7] px-3 py-2 text-xs text-[#6d4305]">
              Booking request submitted successfully. Our team will contact you to confirm your slot.
            </p>
          )}
        </motion.form>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 pb-16 sm:px-6 lg:px-10">
        <div className="rounded-2xl bg-gradient-to-r from-[#6f1200] to-[#8d2207] p-6 text-[#ffe8b8] shadow-lg">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">Need Immediate Help?</h2>
              <p className="mt-1 text-sm">Reach our support team for urgent booking assistance.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="rounded-xl bg-[#ffd767] px-5 py-3 text-center text-sm font-bold text-[#5a3200] transition hover:bg-[#ffe08a]"
              >
                Contact Support
              </Link>
              <Link
                to="/services"
                className="rounded-xl border border-[#ffd767] px-5 py-3 text-center text-sm font-semibold transition hover:bg-[#9a2007]"
              >
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Booking
