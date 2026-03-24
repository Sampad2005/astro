import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const contactMethods = [
  {
    title: 'Call Support',
    value: '+91 97326 97585',
    detail: 'Best for urgent booking or time-sensitive guidance.',
  },
  {
    title: 'Email Us',
    value: 'support@astroaura.in',
    detail: 'Share detailed concerns and receive documented responses.',
  },
  {
    title: 'Office Location',
    value: 'Kolkata, India',
    detail: 'Online consultation available across India and abroad.',
  },
]

const supportTopics = [
  'Booking assistance and slot confirmation',
  'Service selection guidance',
  'Payment and consultation support',
  'Post-consultation follow-up questions',
]

function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  })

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
            CONTACT ASTRO AURA
          </p>
          <h1 className="mt-4 bg-gradient-to-r from-[#6a1200] via-[#832600] to-[#a85a00] bg-clip-text text-4xl font-extrabold leading-tight text-transparent sm:text-5xl lg:text-6xl">
            Reach Us for Booking, Support, and Consultation Help
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#5c3908] sm:text-base">
            Have questions about services, reports, or availability? Share your details and our
            team will get back quickly with the right guidance.
          </p>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {supportTopics.map((topic) => (
              <p
                key={topic}
                className="rounded-lg border border-[#7e4f00]/15 bg-white/55 px-3 py-2 text-sm text-[#5c3908]"
              >
                {topic}
              </p>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border border-[#7e4f00]/20 bg-white/60 p-6 shadow-2xl backdrop-blur lg:col-span-5"
        >
          <h2 className="text-xl font-bold text-[#541f00]">Direct Contact Channels</h2>
          <div className="mt-4 space-y-3">
            {contactMethods.map((method) => (
              <div key={method.title} className="rounded-xl border border-[#7e4f00]/15 bg-[#fff3cd] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#8d5b1d]">{method.title}</p>
                <p className="mt-1 text-base font-bold text-[#4f2d00]">{method.value}</p>
                <p className="mt-1 text-sm text-[#6d4305]">{method.detail}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#7a5a2a]">Support hours: Daily, 8:00 AM - 10:00 PM (IST)</p>
        </motion.div>
      </section>

      <section className="mx-auto max-w-[1400px] px-4 pb-16 sm:px-6 lg:px-10">
        <div className="grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-[#7e4f00]/20 bg-white/60 p-6 shadow-lg backdrop-blur lg:col-span-7"
          >
            <h2 className="text-2xl font-bold text-[#4f2d00]">Send Us a Message</h2>
            <p className="mt-1 text-sm text-[#6d4305]">We usually respond within a few hours during support timings.</p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 text-sm font-semibold text-[#5b3909]">
                Full Name
                <input
                  className="rounded-xl border border-[#7e4f00]/30 bg-white/80 px-4 py-2.5 text-sm font-normal outline-none transition focus:ring-2 focus:ring-[#a85a00]"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </label>

              <label className="flex flex-col gap-1.5 text-sm font-semibold text-[#5b3909]">
                Mobile Number
                <input
                  className="rounded-xl border border-[#7e4f00]/30 bg-white/80 px-4 py-2.5 text-sm font-normal outline-none transition focus:ring-2 focus:ring-[#a85a00]"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91"
                  required
                />
              </label>

              <label className="flex flex-col gap-1.5 text-sm font-semibold text-[#5b3909] sm:col-span-2">
                Email Address
                <input
                  className="rounded-xl border border-[#7e4f00]/30 bg-white/80 px-4 py-2.5 text-sm font-normal outline-none transition focus:ring-2 focus:ring-[#a85a00]"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                />
              </label>

              <label className="flex flex-col gap-1.5 text-sm font-semibold text-[#5b3909] sm:col-span-2">
                Subject
                <select
                  className="rounded-xl border border-[#7e4f00]/30 bg-white/80 px-4 py-2.5 text-sm font-normal outline-none transition focus:ring-2 focus:ring-[#a85a00]"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select topic</option>
                  <option value="booking">Booking Query</option>
                  <option value="service">Service Guidance</option>
                  <option value="payment">Payment Support</option>
                  <option value="other">Other</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5 text-sm font-semibold text-[#5b3909] sm:col-span-2">
                Message
                <textarea
                  className="rounded-xl border border-[#7e4f00]/30 bg-white/80 px-4 py-2.5 text-sm font-normal outline-none transition focus:ring-2 focus:ring-[#a85a00]"
                  name="message"
                  rows="4"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here"
                  required
                />
              </label>
            </div>

            <button
              type="submit"
              className="mt-5 w-full rounded-xl bg-gradient-to-r from-[#7e1400] to-[#a02000] px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-[1.01]"
            >
              Send Message
            </button>

            {submitted && (
              <p className="mt-3 rounded-lg border border-[#7e4f00]/25 bg-[#fff0c7] px-3 py-2 text-xs text-[#6d4305]">
                Message sent successfully. Our team will reach out shortly.
              </p>
            )}
          </form>

          <div className="rounded-3xl bg-gradient-to-br from-[#6f1200] to-[#8d2207] p-6 text-[#ffe8b8] shadow-xl lg:col-span-5">
            <h2 className="text-2xl font-bold">Need to Book Directly?</h2>
            <p className="mt-2 text-sm text-[#ffe7b1]">
              Skip the wait and secure your astrology consultation slot right away.
            </p>
            <div className="mt-5 flex flex-col gap-3">
              <Link
                to="/booking"
                className="rounded-xl bg-[#ffd767] px-5 py-3 text-center text-sm font-bold text-[#5a3200] transition hover:bg-[#ffe08a]"
              >
                Book Consultation
              </Link>
              <Link
                to="/services"
                className="rounded-xl border border-[#ffd767] px-5 py-3 text-center text-sm font-semibold transition hover:bg-[#9a2007]"
              >
                Explore Services
              </Link>
            </div>
            <div className="mt-5 rounded-xl border border-[#ffd767]/35 bg-[#ffffff12] p-4 text-sm text-[#ffe4b3]">
              Prefer phone support? Call +91 97326 97585
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
