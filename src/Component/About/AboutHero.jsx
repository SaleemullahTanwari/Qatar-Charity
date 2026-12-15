
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ArrowRight,
  Heart,
  HandHeart,
  ShieldCheck,
  Clock,
} from "lucide-react";

const stats = [
  {
    key: "livesImpacted",
    icon: Heart,
    end: 50000,
    suffix: "+",
    fallback: "Lives Impacted",
  },
  {
    key: "campaigns",
    icon: HandHeart,
    end: 120,
    suffix: "+",
    fallback: "Active Campaigns",
  },
  {
    key: "transparency",
    icon: ShieldCheck,
    end: 100,
    suffix: "%",
    fallback: "Transparency",
  },
  {
    key: "support",
    icon: Clock,
    end: 24,
    suffix: "/7",
    fallback: "Support Hours",
  },
];

// Count Up Animation
function CountUp({ end, suffix = "", duration = 1600 }) {
  const [number, setNumber] = useState(0);

  useEffect(() => {
    let animationFrame;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      const easeOut = 1 - Math.pow(1 - progress, 3);

      setNumber(Math.round(end * easeOut));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return (
    <>
      {number.toLocaleString()}
      {suffix}
    </>
  );
}

export default function AboutHero() {
  const { t } = useTranslation("about");

  return (
    <section className="relative isolate flex min-h-[580px] w-full items-center justify-center overflow-hidden pt-28 pb-14 text-white sm:min-h-[620px] sm:pt-32 sm:pb-16 lg:min-h-[720px] lg:py-32">

      {/* Background Image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=2000&q=85')",
        }}
      />

      {/* Background Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#5a1230]/80 via-[#7d1d3f]/70 to-[#3d0b22]/90" />

      {/* Radial Overlay */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.35)_100%)]" />

      {/* Main Container */}
      <div className="wrap flex w-full flex-col items-center text-center">

        {/* Badge */}
        <span data-aos="fade-down" className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-medium tracking-wide backdrop-blur-md sm:text-sm">
          <ShieldCheck size={16} className="text-rose-200" />
          {t(
            "hero.badge",
            "Backed by RACA · Integrated with Sandi"
          )}
        </span>

        {/* Heading */}
        <h1 data-aos="fade-up" className="max-w-4xl px-1 text-balance text-3xl font-extrabold leading-[1.15] tracking-tight drop-shadow-lg min-[400px]:text-4xl sm:px-0 sm:text-5xl lg:text-6xl">
          <span className="block">
            {t("hero.titleLine1", "Join us in making donations")}
          </span>

          <span className="block bg-gradient-to-r from-white to-rose-200 bg-clip-text text-transparent">
            {t("hero.titleLine2", "transparent and impactful")}
          </span>
        </h1>

        {/* Subtitle */}
        <p data-aos="fade-up" data-aos-delay="100" className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg lg:text-xl">
          {t(
            "hero.subtitle",
            "Be part of a trusted system that ensures every donation reaches those who need it most."
          )}
        </p>

        {/* Buttons */}
        <div data-aos="fade-up" data-aos-delay="200" className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">

          <Link
            to="/donate"
            className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#c42a63] to-[#8d1749] px-8 text-base font-semibold shadow-lg shadow-black/30 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto"
          >
            {t("hero.donateButton", "Donate Now")}

            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
            />
          </Link>

          <Link
            to="/campaigns"
            className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl border border-white/70 bg-white/5 px-8 text-base font-semibold backdrop-blur-sm transition duration-300 hover:bg-white hover:text-[#8d1749] focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto"
          >
            {t("hero.campaignsButton", "View Campaigns")}

            <ArrowRight
              size={18}
              className="rtl:rotate-180"
            />
          </Link>

        </div>

        {/* Statistics */}
        <div className="mt-10 grid w-full max-w-5xl grid-cols-2 gap-3 sm:mt-14 sm:gap-4 lg:mt-16 lg:grid-cols-4">

          {stats.map(({ key, icon: Icon, end, suffix, fallback }, i) => (
            <div key={key} data-aos="zoom-in" data-aos-delay={i * 100} className="min-w-0">
            <div
              className="flex h-full min-w-0 flex-col items-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-2.5 py-4 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white/15 sm:px-4 sm:py-5"
            >
              <span className="mb-1 flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
                <Icon size={20} />
              </span>

              <span className="text-xl font-bold leading-none tabular-nums min-[400px]:text-2xl sm:text-3xl">
                <CountUp end={end} suffix={suffix} />
              </span>

              <span className="text-center text-xs leading-tight text-white/75 sm:text-sm">
                {t(`hero.stats.${key}`, fallback)}
              </span>
            </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
