import { Target, Eye, Lightbulb } from "lucide-react";

const values = [
  { icon: Target, title: "Compliance", text: "Strictly aligned with RACA regulations to ensure all donations are legitimate and ethical.", bg: "from-[#8b1538] to-[#d36f8a]" },
  { icon: Eye, title: "Transparency", text: "Donors, charities, and regulators enjoy complete visibility into donation flows.", bg: "from-[#7a1030] via-[#6b0f28] to-[#c24a63]" },
  { icon: Lightbulb, title: "Innovation", text: "Integrating Blockchain, AI, and AR/VR to redefine digital giving in Qatar.", bg: "from-[#7a1030] via-[#5e0f27] to-[#8b1f3d]" },
];

export default function MissionVisionValues() {
  return (
    <section className="section w-full bg-slate-50">
      <div className="wrap">
        <div data-aos="fade-up" className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-[#8b1538] sm:text-4xl md:text-5xl">Mission, Vision & Values</h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Guided by integrity, innovation, and compliance, we’re building Qatar’s most trusted and impactful digital donation ecosystem.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-4xl gap-6 md:grid-cols-2">
          {[
            ["Mission", "To provide a secure, transparent, and efficient digital donation system that ensures fairness and accountability across Qatar."],
            ["Vision", "To create a future where every donation is traceable, impactful, and trusted — driving social progress in Qatar and beyond."],
          ].map(([title, text], i) => (
            <div key={title} data-aos="fade-up" data-aos-delay={i * 120} className="rounded-2xl bg-white p-6 shadow-md sm:p-8">
              <h3 className="text-2xl font-semibold text-[#8b1538]">{title}</h3>
              <p className="mt-4 leading-relaxed text-slate-600">{text}</p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
          {values.map(({ icon: Icon, title, text, bg }, i) => (
            <div key={title} data-aos="fade-up" data-aos-delay={i * 120}>
            <div className={`flex h-full min-h-[260px] flex-col items-center justify-center rounded-2xl bg-gradient-to-br ${bg} p-6 text-center sm:min-h-[300px] sm:p-8 text-white shadow-lg transition hover:-translate-y-1 hover:shadow-2xl`}>
              <Icon size={56} strokeWidth={1.5} />
              <h3 className="mt-4 text-2xl font-bold">{title}</h3>
              <p className="mt-3 text-white/90">{text}</p>
            </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}