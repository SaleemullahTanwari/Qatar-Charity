import { Shield, Users, HeartHandshake } from "lucide-react";
import { useTranslation } from "react-i18next";

// Images: apni photos bhi laga sakte hain, e.g. "/images/security.jpg" (public folder mein rakhein)
const cards = [
  {
    icon: Shield,
    key: "security",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: Users,
    key: "transparency",
    image:
      "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=900&q=80",
  },
  {
    icon: HeartHandshake,
    key: "trust",
    image:
      "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=900&q=80",
  },
];

export default function WhoWeAre() {
  const { t } = useTranslation("about");

  return (
    <section className="section w-full bg-white">
      <div className="wrap">
        {/* Heading */}
        <div data-aos="fade-up" className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#5a3a2a] sm:text-4xl md:text-5xl lg:text-6xl">
            {t("whoWeAre.title")}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-gray-600 sm:mt-6 sm:text-lg">
            {t("whoWeAre.description")}
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {cards.map(({ icon: Icon, key, image }, i) => (
            <div key={key} data-aos="fade-up" data-aos-delay={i * 120}>
            <div
              className="group relative flex min-h-[340px] flex-col items-center justify-center overflow-hidden rounded-2xl bg-[#7a2d3f] px-6 py-10 text-center sm:min-h-[390px] sm:px-8 text-white shadow-lg transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl lg:h-[390px]"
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
                <h3 className="text-2xl font-bold leading-tight sm:text-[28px]">{t(`whoWeAre.cards.${key}.title`)}</h3>
                <p className="mt-4 max-w-sm text-base leading-relaxed text-white/90 sm:text-[17px]">
                  {t(`whoWeAre.cards.${key}.description`)}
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