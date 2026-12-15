// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// import {
//   BadgeCheck,
//   CircleCheck,
//   HandHeart,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";

// const slides = [
//   {
//     image:
//       "https://images.unsplash.com/photo-1562709902-31c9a3b1ad5c?w=1200&auto=format&fit=crop&q=80",
//   },
//   {
//     image:
//       "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85",
//   },
//   {
//     image:
//       "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=1200&q=85",
//   },
// ];

// export default function HeroSlider() {
//   const { t } = useTranslation("home");
//   const [active, setActive] = useState(0);

//   const nextSlide = () => setActive((p) => (p + 1) % slides.length);
//   const prevSlide = () =>
//     setActive((p) => (p - 1 + slides.length) % slides.length);

//   const slide = slides[active];

//   useEffect(() => {
//     if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
//     const id = setInterval(
//       () => setActive((p) => (p + 1) % slides.length),
//       6000,
//     );
//     return () => clearInterval(id);
//   }, [active]);

//   return (
//     // Yahan 'pt-24 lg:pt-32' add kiya hai taake content navbar ke neeche se shuru ho
//     <section className="relative overflow-hidden bg-gradient-to-br from-[#7c2a3a] via-[#8c1a40] to-[#6e3d36] text-white pt-24 lg:pt-18">
//       {/* Background grid */}
//       <div
//         className="absolute inset-0 opacity-[0.07] pointer-events-none"
//         style={{
//           backgroundImage:
//             "linear-gradient(rgba(255,255,255,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.35) 1px, transparent 1px)",
//           backgroundSize: "64px 64px",
//         }}
//       />

//       {/* Background circles */}
//       <div className="absolute bottom-14 left-[24%] hidden h-32 w-32 rounded-full bg-white/10 md:block pointer-events-none" />
//       <div className="absolute -bottom-8 -right-4 hidden h-48 w-48 rounded-full bg-white/10 md:block lg:right-[2%] pointer-events-none" />

//       {/* Yahan min-h ko adjust kiya hai taake pt-32 ke baad bhi height theek rahe */}
//       <div className="wrap relative flex min-h-[600px] flex-col justify-center py-12 lg:min-h-[700px]">
//         <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
//           {/* ===== Left content ===== */}
//           <div key={`text-${active}`} className="qc-fade z-10">
//             <div className="inline-flex items-center gap-2.5 rounded-2xl border border-white/20 bg-white/10 py-2 pl-2 pr-5 backdrop-blur-md">
//               <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
//                 <BadgeCheck size={18} />
//               </span>
//               <span className="text-sm font-semibold">
//                 {t(`hero.slides.${active}.badge`)}
//               </span>
//             </div>

//             <h1 className="mt-6 max-w-xl text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-[56px]">
//               {t(`hero.slides.${active}.title`)}
//             </h1>

//             <p className="mt-5 max-w-lg text-base leading-relaxed text-white/90 sm:text-lg">
//               {t(`hero.slides.${active}.description`)}
//             </p>

//             <div className="mt-8 flex flex-wrap gap-4">
//               <Link
//                 to="/campaigns"
//                 className="rounded bg-white px-7 py-3.5 text-[15px] font-semibold text-[#762638] transition duration-300 hover:-translate-y-0.5 hover:bg-gray-100"
//               >
//                 {t("hero.viewCampaigns")}
//               </Link>
//               <Link
//                 to="/contact"
//                 className="rounded border-2 border-white px-7 py-[12px] text-[15px] font-semibold text-white transition duration-300 hover:bg-white hover:text-[#762638]"
//               >
//                 {t("hero.consultation")}
//               </Link>
//             </div>

//             <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
//               {t("hero.features", { returnObjects: true }).map((item) => (
//                 <div key={item} className="flex items-center gap-2">
//                   <CircleCheck size={18} />
//                   <span className="text-sm font-medium">{item}</span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* ===== Right image ===== */}
//           <div className="relative">
//             <div className="relative h-[300px] overflow-hidden rounded-2xl border border-white/10 bg-black/30  sm:h-[380px] lg:h-[430px]">
//               <img
//                 key={`img-${active}`}
//                 src={slide.image}
//                 alt={t("hero.imageAlt")}
//                 className="qc-fade h-full w-full object-cover"
//               />
//               <div className="absolute inset-0 bg-black/25" />

//               <div className="absolute inset-0 flex items-center justify-center">
//                 <div className="relative flex h-52 w-52 items-center justify-center sm:h-60 sm:w-60 lg:h-[270px] lg:w-[270px]">
//                   <span className="qc-ring absolute inset-0 rounded-full border border-white/40" />
//                   <span
//                     className="qc-ring absolute inset-0 rounded-full border border-white/30"
//                     style={{ animationDelay: "1.6s" }}
//                   />
//                   <span className="absolute inset-0 rounded-full border-2 border-white/35" />
//                   <span className="absolute inset-[9%] rounded-full border border-white/35" />
//                   <span className="qc-spin absolute inset-[18%] rounded-full border border-dashed border-white/40" />
//                   <span className="qc-beat relative flex h-20 w-20 items-center justify-center rounded-full bg-[#b23a45] shadow-xl lg:h-[92px] lg:w-[92px]">
//                     <HandHeart size={38} strokeWidth={1.8} />
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ===== Slider controls ===== */}
//         <div className="mt-10 flex items-center justify-center gap-4">
//           <button
//             type="button"
//             onClick={prevSlide}
//             aria-label={t("hero.previousSlide")}
//             className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 transition hover:bg-white/30"
//           >
//             <ChevronLeft size={22} className="rtl:rotate-180" />
//           </button>

//           <div className="flex items-center gap-2.5">
//             {slides.map((_, index) => (
//               <button
//                 type="button"
//                 key={index}
//                 onClick={() => setActive(index)}
//                 aria-label={t("hero.goToSlide", { number: index + 1 })}
//                 className={`rounded-full transition-all duration-300 ${active === index ? "h-3.5 w-3.5 bg-white" : "h-3 w-3 bg-white/50 hover:bg-white/80"}`}
//               />
//             ))}
//           </div>

//           <button
//             type="button"
//             onClick={nextSlide}
//             aria-label={t("hero.nextSlide")}
//             className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 transition hover:bg-white/30"
//           >
//             <ChevronRight size={22} className="rtl:rotate-180" />
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }






import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  BadgeCheck,
  CircleCheck,
  HandHeart,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import ConsultationModal from "../Common/ConsultationModal";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1562709902-31c9a3b1ad5c?w=1200&auto=format&fit=crop&q=80",
  },
  {
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    image:
      "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=1200&q=85",
  },
];

export default function HeroSlider() {
  const { t, i18n } = useTranslation("home");
  const [active, setActive] = useState(0);
  const [consultOpen, setConsultOpen] = useState(false);

  const nextSlide = () => setActive((p) => (p + 1) % slides.length);
  const prevSlide = () =>
    setActive((p) => (p - 1 + slides.length) % slides.length);

  const slide = slides[active];
  const rtl = i18n.resolvedLanguage?.startsWith("ur") || document.documentElement.dir === "rtl";
  const leftAos = rtl ? "fade-right" : "fade-left";
  const rightAos = rtl ? "fade-left" : "fade-right";

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(
      () => setActive((p) => (p + 1) % slides.length),
      6000,
    );
    return () => clearInterval(id);
  }, [active]);

  return (
    // Yahan 'pt-24 lg:pt-32' add kiya hai taake content navbar ke neeche se shuru ho
    <section className="relative overflow-hidden bg-gradient-to-br from-[#7c2a3a] via-[#8c1a40] to-[#6e3d36] text-white pt-24 lg:pt-18">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.35) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Background circles */}
      <div className="absolute bottom-14 left-[24%] hidden h-32 w-32 rounded-full bg-white/10 md:block pointer-events-none" />
      <div className="absolute -bottom-8 -right-4 hidden h-48 w-48 rounded-full bg-white/10 md:block lg:right-[2%] pointer-events-none" />

      {/* Yahan min-h ko adjust kiya hai taake pt-32 ke baad bhi height theek rahe */}
      <div className="wrap relative flex min-h-[600px] flex-col justify-center py-12 lg:min-h-[700px]">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          {/* ===== Left content ===== */}
          <div key={`text-${active}`} data-aos={leftAos} data-aos-delay="100" className="qc-fade z-10">
            <div className="inline-flex items-center gap-2.5 rounded-2xl border border-white/20 bg-white/10 py-2 pl-2 pr-5 backdrop-blur-md">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                <BadgeCheck size={18} />
              </span>
              <span className="text-sm font-semibold">
                {t(`hero.slides.${active}.badge`)}
              </span>
            </div>

            <h1 className="mt-6 max-w-xl text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-[56px]">
              {t(`hero.slides.${active}.title`)}
            </h1>

            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/90 sm:text-lg">
              {t(`hero.slides.${active}.description`)}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/campaigns"
                className="rounded bg-white px-7 py-3.5 text-[15px] font-semibold text-[#762638] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-gray-100 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#762638]"
              >
                {t("hero.viewCampaigns")}
              </Link>

              {/* Consultation: ab form modal kholta hai */}
              <button
                type="button"
                onClick={() => setConsultOpen(true)}
                className="rounded border-2 border-white px-7 py-[12px] text-[15px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-white hover:text-[#762638] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#762638]"
              >
                {t("hero.consultation")}
              </button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              {t("hero.features", { returnObjects: true }).map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CircleCheck size={18} />
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ===== Right image ===== */}
          <div data-aos={rightAos} data-aos-delay="200" className="relative">
            <div className="relative h-[300px] overflow-hidden rounded-2xl border border-white/10 bg-black/30  sm:h-[380px] lg:h-[430px]">
              <img
                key={`img-${active}`}
                src={slide.image}
                alt={t("hero.imageAlt")}
                className="qc-fade h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-black/25" />

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative flex h-52 w-52 items-center justify-center sm:h-60 sm:w-60 lg:h-[270px] lg:w-[270px]">
                  <span className="qc-ring absolute inset-0 rounded-full border border-white/40" />
                  <span
                    className="qc-ring absolute inset-0 rounded-full border border-white/30"
                    style={{ animationDelay: "1.6s" }}
                  />
                  <span className="absolute inset-0 rounded-full border-2 border-white/35" />
                  <span className="absolute inset-[9%] rounded-full border border-white/35" />
                  <span className="qc-spin absolute inset-[18%] rounded-full border border-dashed border-white/40" />
                  <span className="qc-beat relative flex h-20 w-20 items-center justify-center rounded-full bg-[#b23a45] shadow-xl lg:h-[92px] lg:w-[92px]">
                    <HandHeart size={38} strokeWidth={1.8} />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ===== Slider controls ===== */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prevSlide}
            aria-label={t("hero.previousSlide")}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 transition hover:bg-white/30"
          >
            <ChevronLeft size={22} className="rtl:rotate-180" />
          </button>

          <div className="flex items-center gap-2.5">
            {slides.map((_, index) => (
              <button
                type="button"
                key={index}
                onClick={() => setActive(index)}
                aria-label={t("hero.goToSlide", { number: index + 1 })}
                className={`rounded-full transition-all duration-300 ${active === index ? "h-3.5 w-3.5 bg-white" : "h-3 w-3 bg-white/50 hover:bg-white/80"}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={nextSlide}
            aria-label={t("hero.nextSlide")}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 transition hover:bg-white/30"
          >
            <ChevronRight size={22} className="rtl:rotate-180" />
          </button>
        </div>
      </div>

      {/* ===== Consultation / Support form modal ===== */}
      <ConsultationModal
        open={consultOpen}
        onClose={() => setConsultOpen(false)}
      />
    </section>
  );
}