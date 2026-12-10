import { Link } from "react-router-dom";

export default function OurMission() {
  return (
    <section className="section w-full bg-white pt-0">
      <div className="wrap">
      <div data-aos="zoom-in-up" className="mx-auto max-w-6xl rounded-[28px] border border-gray-200/70 bg-gradient-to-r from-[#f1ece8] via-white to-[#f1ece8] px-5 py-12 text-center shadow-[0_20px_40px_-12px_rgba(0,0,0,0.18)] sm:rounded-[40px] sm:px-12 sm:py-14">
        <h2 className="text-3xl font-black tracking-tight text-[#8b1538] sm:text-4xl md:text-5xl">
          Our Mission
        </h2>

        <p className="mx-auto mt-6 max-w-4xl text-base leading-relaxed text-slate-700 sm:text-lg md:text-xl">
          To revolutionize charitable giving in Qatar by combining innovation,
          compliance, and compassion and ensuring every contribution reaches
          those in need with maximum impact.
        </p>

        <Link
          to="/about"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-[#861538] px-10 py-4 text-base font-semibold text-white shadow-lg shadow-[#861538]/30 transition duration-300 hover:-translate-y-0.5 hover:bg-[#6d102d] hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#861538] focus-visible:ring-offset-2"
        >
          Learn More
        </Link>
      </div>
      </div>
    </section>
  );
}