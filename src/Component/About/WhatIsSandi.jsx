import { Link } from "react-router-dom";

export default function WhatIsSandi() {
  return (
    <section className="section w-full bg-[#f3eeea]">
      <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div data-aos="fade-right">
          <h2 className="text-4xl font-extrabold tracking-tight text-[#5a3a2a] sm:text-5xl md:text-6xl">
            What is <span className="text-[#8b1538]">Sandi?</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-slate-700 sm:mt-8 sm:text-lg sm:leading-loose">
            Sandi is Qatar’s national platform for charitable and social aid management. It ensures fairness, security, and transparency in donations by unifying data across organizations, preventing fraud, and building trust between donors, charities, and beneficiaries.
          </p>
          <Link to="/about" className="mt-8 inline-flex rounded-full bg-[#861538] px-9 py-3.5 font-semibold text-white shadow-lg shadow-[#861538]/30 transition hover:-translate-y-0.5 hover:bg-[#6d102d]">
            Learn More
          </Link>
        </div>

        <div data-aos="fade-left" className="overflow-hidden rounded-3xl border-4 border-[#e8d5d5] shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=1400&q=85"
            alt="Children supported through Sandi"
            loading="lazy"
            className="aspect-[3/2] w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}