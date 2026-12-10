import { Link } from 'react-router-dom'

export default function CallToAction() {
  return (
    <section className="section bg-[#722f37]">
      <div data-aos="fade-up" className="wrap text-center">
        <h2 className="text-3xl font-bold text-[#f5ede6] sm:text-4xl">
          Be Part of the Change Today
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#f5ede6]/90 sm:text-lg">
          Your contribution can bring hope to communities in need. Start supporting a
          campaign now and help us create a better tomorrow.
        </p>
        <Link
          to="/contact"
          className="mt-8 inline-block rounded-full bg-[#f3ece6] px-9 py-3.5 text-[15px] font-bold text-[#722f37] shadow-lg transition hover:-translate-y-0.5 hover:bg-white"
        >
          Contact Us to Donate
        </Link>
      </div>
    </section>
  )
}