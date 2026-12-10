import { Link } from "react-router-dom";

export default function JoinCta() {
  return (
    <section className="relative isolate flex section min-h-[480px] w-full items-center justify-center overflow-hidden px-5 text-center text-white sm:min-h-[560px]">
      {/* Fixed background image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat bg-scroll md:bg-fixed motion-reduce:bg-scroll"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=2000&q=85')" }}
      />
      <div className="absolute inset-0 -z-10 bg-brand/80 mix-blend-multiply" />
      <div className="absolute inset-0 -z-10 bg-brand-dark/40" />

      <div className="wrap max-w-4xl">
        <h2 data-aos="fade-up" className="text-3xl font-extrabold leading-tight drop-shadow-lg min-[400px]:text-4xl sm:text-5xl lg:text-6xl">
          Join us in making donations
          <br />
          transparent and impactful
        </h2>
        <p data-aos="fade-up" data-aos-delay="100" className="mt-6 text-base sm:text-xl">
          Be part of a trusted system backed by <b>RACA</b> & integrated with <b>Sandi</b>
        </p>
        <div data-aos="fade-up" data-aos-delay="200" className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link to="/donate" className="w-full min-w-[210px] sm:w-auto rounded-lg bg-white px-8 py-3.5 font-semibold text-[#8b1538] shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl">
            Donate Now
          </Link>
          <Link to="/contact" className="w-full min-w-[210px] sm:w-auto rounded-lg border border-white px-8 py-3.5 font-semibold transition hover:bg-white hover:text-[#8b1538]">
            Register as Charity
          </Link>
        </div>
      </div>
    </section>
  );
}