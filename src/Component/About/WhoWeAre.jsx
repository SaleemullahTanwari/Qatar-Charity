import { Shield, Users, HeartHandshake } from "lucide-react";

// Images: apni photos bhi laga sakte hain, e.g. "/images/security.jpg" (public folder mein rakhein)
const cards = [
  {
    icon: Shield,
    title: "Security",
    text: "Every donation is encrypted, monitored, and protected under Qatar’s compliance laws.",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: Users,
    title: "Transparency",
    text: "Track your donations with complete visibility from donor to beneficiary.",
    image:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: HeartHandshake,
    title: "Trust",
    text: "Backed by RACA & integrated with Sandi for fairness and accountability.",
    image:
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=900&q=80",
  },
];

export default function WhoWeAre() {
  return (
    <section className="section w-full bg-white">
      <div className="wrap">
        {/* Heading */}
        <div data-aos="fade-up" className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-extrabold tracking-tight text-[#5a3a2a] sm:text-5xl md:text-6xl">
            Who <span className="text-[#8b1538]">We Are</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-gray-600 sm:mt-6 sm:text-lg">
            We are Qatar’s trusted national donation platform, dedicated to
            building secure, transparent, and impactful giving experiences.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid gap-8 md:grid-cols-3 lg:gap-10">
          {cards.map(({ icon: Icon, title, text, image }, i) => (
            <div key={title} data-aos="fade-up" data-aos-delay={i * 120}>
            <div
              className="group relative flex min-h-[340px] flex-col items-center justify-center overflow-hidden rounded-2xl bg-[#7a2d3f] px-6 py-10 text-center sm:h-[390px] sm:px-8 text-white shadow-lg transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
            >
              {/* Background image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url('${image}')` }}
              />

              {/* Maroon overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#8d3347]/65 via-[#7a2d3f]/70 to-[#6a2335]/80" />

              {/* Content */}
              <div className="relative z-10 flex flex-col items-center">
                <Icon size={56} strokeWidth={1.5} className="mb-4 text-white/95 sm:h-16 sm:w-16" />
                <h3 className="text-2xl font-bold leading-tight sm:text-[28px]">{title}</h3>
                <p className="mt-4 max-w-sm text-base leading-relaxed text-white/90 sm:text-[17px]">
                  {text}
                </p>
              </div>
            </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}