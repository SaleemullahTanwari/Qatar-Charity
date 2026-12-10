import { Shield, Database, Users } from "lucide-react";

const cards = [
  { icon: Shield, title: "Fairness & Security", text: "Prevents duplicate beneficiaries, ensuring aid reaches those who truly need it.", image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80" },
  { icon: Database, title: "Unified Records", text: "Maintains a centralized national database of all charitable transactions.", image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=900&q=80" },
  { icon: Users, title: "Collaboration", text: "Connects charities, government, and donors for more impactful giving.", image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=80" },
];

export default function SandiFeatures() {
  return (
    <section className="section w-full bg-[#f3eeea] pt-0">
      <div className="wrap grid gap-6 md:grid-cols-3 lg:gap-8">
        {cards.map(({ icon: Icon, title, text, image }, i) => (
          <div key={title} data-aos="fade-up" data-aos-delay={i * 120}>
          <div className="group relative flex min-h-[320px] flex-col items-center justify-center overflow-hidden rounded-2xl bg-[#5a2a30] px-6 py-10 text-center sm:h-[390px] sm:px-8 text-white shadow-lg transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl">
            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: `url('${image}')` }} />
            <div className="absolute inset-0 bg-gradient-to-b from-[#6a3038]/60 to-[#4a1f26]/85" />
            <div className="relative z-10 flex flex-col items-center">
              <Icon size={56} strokeWidth={1.5} className="sm:h-16 sm:w-16" />
              <h3 className="mt-3 text-2xl font-bold sm:text-[28px]">{title}</h3>
              <p className="mt-2 max-w-sm text-base text-white/90">{text}</p>
            </div>
          </div>
          </div>
        ))}
      </div>
    </section>
  );
}