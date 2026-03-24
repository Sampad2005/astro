function PageHero({ title, subtitle }) {
  return (
    <section className="mb-6 rounded-2xl border border-amber-200/70 bg-gradient-to-r from-amber-100 via-orange-50 to-sky-100 p-4 shadow-sm sm:mb-8 sm:p-8">
      <h2 className="text-2xl font-bold leading-tight text-slate-800 sm:text-4xl">{title}</h2>
      <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">{subtitle}</p>
    </section>
  )
}

export default PageHero
