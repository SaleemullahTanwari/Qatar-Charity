import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ShieldCheck, Activity, BadgeCheck } from "lucide-react";
import { useTranslation } from "react-i18next";

const slides = [
  { icon: ShieldCheck, key: "transparency", image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1000&q=80" },
  { icon: Activity, key: "monitoring", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80" },
  { icon: BadgeCheck, key: "compliance", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=80" },
];

// Arrow button component bahar rakha hai taake har render par dobara na bane
function Arrow({ side, onClick, label, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`absolute ${side} top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#8b1538] text-white shadow-lg transition hover:scale-105 hover:bg-[#6d102d] sm:h-14 sm:w-14`}
    >
      {children}
    </button>
  );
}

export default function OversightCompliance() {
  const { t } = useTranslation("about");
  const [i, setI] = useState(0);
  const touchX = useRef(null);
  const n = slides.length;
  const go = (d) => setI((x) => (x + d + n) % n);

  // Mobile par swipe se slide badalna
  const onTouchStart = (e) => (touchX.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(diff) > 50) go(diff < 0 ? 1 : -1);
    touchX.current = null;
  };

  return (
    <section className="section w-full bg-gradient-to-b from-white to-slate-50">
      <div className="wrap">
        <h2
          data-aos="fade-up"
          className="text-center text-3xl font-bold text-[#8b1538] sm:text-4xl md:text-5xl"
        >
          {t("oversight.title")}
        </h2>

        <div
          data-aos="fade-up"
          data-aos-delay="100"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="relative mx-auto mt-8 h-[420px] max-w-6xl overflow-hidden sm:mt-10 sm:h-[460px]"
        >
          <Arrow side="left-0 sm:left-2 rtl:left-auto rtl:right-0 sm:rtl:right-2" onClick={() => go(-1)} label={t("oversight.previousSlide")}>
            <ChevronLeft size={24} className="rtl:rotate-180" />
          </Arrow>
          <Arrow side="right-0 sm:right-2 rtl:right-auto rtl:left-0 sm:rtl:left-2" onClick={() => go(1)} label={t("oversight.nextSlide")}>
            <ChevronRight size={24} className="rtl:rotate-180" />
          </Arrow>

          {[-1, 0, 1].map((off) => {
            const idx = (i + off + n) % n;
            const s = slides[idx];
            const Icon = s.icon;
            const active = off === 0;
            return (
              <div
                key={idx}
                aria-hidden={!active}
                className="absolute left-1/2 top-1/2 h-[380px] w-[min(84vw,520px)] overflow-hidden rounded-3xl bg-cover bg-center shadow-2xl transition-all duration-500 sm:h-[420px] sm:w-[min(78vw,520px)]"
                style={{
                  backgroundImage: `url('${s.image}')`,
                  transform: `translate(calc(-50% + ${off * 19.6}%), -50%) scale(${active ? 1 : 0.8})`,
                  zIndex: active ? 10 : 0,
                }}
              >
                <div
                  className={`absolute inset-0 ${
                    active
                      ? "bg-gradient-to-b from-[#3a1a35]/85 via-[#4a2a50]/75 to-[#2a1a3a]/90"
                      : "bg-slate-500/50"
                  }`}
                />
                {active && (
                  <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white sm:px-8">
                    <Icon size={56} strokeWidth={1.5} className="sm:h-16 sm:w-16" />
                    <h3 className="mt-3 text-2xl font-bold sm:text-3xl">{t(`oversight.slides.${s.key}.title`)}</h3>
                    <p className="mt-3 max-w-sm text-base text-white/90 sm:text-lg">{t(`oversight.slides.${s.key}.description`)}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex justify-center gap-2" role="tablist" aria-label={t("oversight.slidesLabel")}>
          {slides.map((s, idx) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setI(idx)}
              aria-label={t("oversight.showSlide", { title: t(`oversight.slides.${s.key}.title`) })}
              aria-selected={i === idx}
              role="tab"
              className="flex h-10 w-10 items-center justify-center sm:h-2.5 sm:w-auto"
            >
              <span
                className={`block h-2.5 rounded-full transition-all ${
                  i === idx ? "w-7 bg-[#8b1538]" : "w-2.5 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            </button>
          ))}
        </div>

        <p data-aos="fade-up" className="mt-5 text-center text-base text-slate-500 sm:text-lg">
          {t("oversight.description")}
        </p>
      </div>
    </section>
  );
}
