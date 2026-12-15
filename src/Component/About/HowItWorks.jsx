import { Users, HeartHandshake, ShieldCheck, Eye } from "lucide-react";
import { useTranslation } from "react-i18next";

const steps = [
  { icon: Users, key: "donor" },
  { icon: HeartHandshake, key: "charity" },
  { icon: ShieldCheck, key: "sandi" },
  { icon: Eye, key: "authority" },
];

export default function HowItWorks() {
  const { t } = useTranslation("about");

  return (
    <section className="section w-full bg-slate-50 pt-0">
      <div className="wrap">
        <h2 data-aos="fade-up" className="text-center text-3xl font-bold text-[#8b1538] sm:text-4xl md:text-5xl">{t("howItWorks.title")}</h2>

        <div className="mt-12 grid gap-10 sm:mt-16 sm:gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map(({ icon: Icon, key }, i) => (
            <div key={key} data-aos="fade-up" data-aos-delay={i * 120} className="flex flex-col items-center text-center">
              <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-[#8b1538] bg-[#f1e3e8] text-[#8b1538] shadow-lg">
                <Icon size={42} strokeWidth={1.5} />
              </div>
              <h3 className="mt-6 text-xl font-medium text-slate-900">{t(`howItWorks.steps.${key}.title`)}</h3>
              <p className="mt-3 max-w-[260px] text-slate-600">{t(`howItWorks.steps.${key}.description`)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}