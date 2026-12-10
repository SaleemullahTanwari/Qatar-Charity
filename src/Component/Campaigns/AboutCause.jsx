export default function AboutCause() {
  return (
    <section className="section bg-[#f8f9fb]">
      <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Image */}
        <div data-aos="fade-right" className="h-[240px] overflow-hidden rounded-2xl bg-gradient-to-br from-[#c9a9a6] to-[#8b5e57] shadow-xl sm:h-[340px] lg:h-[420px]">
          <img
            src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80"
            alt="Children smiling"
            loading="lazy"
            onError={(e) => (e.currentTarget.style.display = 'none')}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Text */}
        <div data-aos="fade-left">
          <h2 className="text-3xl font-bold text-[#1f2937] sm:text-4xl">About Our Cause</h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            We are committed to making a difference by supporting vulnerable communities
            through education, healthcare, and emergency relief. Every campaign is designed
            to bring real change to those who need it most.
          </p>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            With your support, we've impacted thousands of lives, built schools, provided
            medical aid, and delivered relief during natural disasters. Together, we can
            continue to spread hope and kindness.
          </p>
        </div>
      </div>
    </section>
  )
}