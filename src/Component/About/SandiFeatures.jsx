import { Shield, Database, Users } from "lucide-react";
import { useTranslation } from "react-i18next";

const cards = [
  { icon: Shield, key: "fairness", image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80" },
  { icon: Database, key: "records", image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=900&q=80" },
  { icon: Users, key: "collaboration", image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=80" },
];

export default function SandiFeatures() {
  const { t } = useTranslation("about");

  return (
    <section className="section w-full bg-[#f3eeea] pt-0">
      <div className="wrap grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {cards.map(({ icon: Icon, key, image }, i) => (
          <div key={key} data-aos="fade-up" data-aos-delay={i * 120}>
          <div className="group relative flex min-h-[320px] flex-col items-center justify-center overflow-hidden rounded-2xl bg-[#5a2a30] px-6 py-10 text-center sm:min-h-[390px] sm:px-8 text-white shadow-lg transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl lg:h-[390px]">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: `url('${image}')` }} />
            <div className="absolute inset-0 bg-gradient-to-b from-[#6a3038]/60 to-[#4a1f26]/85" />
            <div className="relative z-10 flex flex-col items-center">
              <Icon size={56} strokeWidth={1.5} className="sm:h-16 sm:w-16" />
              <h3 className="mt-3 text-2xl font-bold sm:text-[28px]">{t(`sandiFeatures.${key}.title`)}</h3>
              <p className="mt-2 max-w-sm text-base text-white/90">{t(`sandiFeatures.${key}.description`)}</p>
            </div>
          </div>
          </div>
        ))}
      </div>
    </section>
  );
}