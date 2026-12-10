import { Users, HeartHandshake, ShieldCheck, Eye } from "lucide-react";

const steps = [
  { icon: Users, title: "Donor", text: "Chooses a campaign and makes a secure donation." },
  { icon: HeartHandshake, title: "Charity", text: "Receives funds and manages aid distribution." },
  { icon: ShieldCheck, title: "Sandi Sync", text: "Ensures no duplicate beneficiaries." },
  { icon: Eye, title: "Authority (RACA)", text: "Monitors donations in real-time." },
];

export default function HowItWorks() {
  return (
    <section className="section w-full bg-slate-50 pt-0">
      <div className="wrap">
        <h2 data-aos="fade-up" className="text-center text-3xl font-bold text-[#8b1538] sm:text-4xl md:text-5xl">How It Works</h2>

        <div className="mt-12 grid gap-10 sm:mt-16 sm:gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <div key={title} data-aos="fade-up" data-aos-delay={i * 120} className="flex flex-col items-center text-center">
              <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-[#8b1538] bg-[#f1e3e8] text-[#8b1538] shadow-lg">
                <Icon size={42} strokeWidth={1.5} />
              </div>
              <h3 className="mt-6 text-xl font-medium text-slate-900">{title}</h3>
              <p className="mt-3 max-w-[260px] text-slate-600">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}