import { FaHandshake, FaHandHoldingDollar, FaFaceSmile } from 'react-icons/fa6'

const steps = [
  {
    icon: FaHandshake,
    color: 'text-indigo-600',
    title: 'Choose a Campaign',
    desc: "Browse through various causes and select the campaign you'd like to support. Every campaign is transparent with clear goals.",
  },
  {
    icon: FaHandHoldingDollar,
    color: 'text-green-600',
    title: 'Make a Donation',
    desc: 'Contribute securely through our platform. Even the smallest amount can bring life-changing impact to someone in need.',
  },
  {
    icon: FaFaceSmile,
    color: 'text-amber-500',
    title: 'See the Impact',
    desc: 'Track the progress of campaigns you supported and witness the real change your contribution has created.',
  },
]

export default function DonationSteps() {
  return (
    <section className="section bg-white">
      <div className="wrap">
        <h2 data-aos="fade-up" className="text-center text-3xl font-bold text-[#1f2937] sm:text-4xl">
          How It Works
        </h2>

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3 lg:gap-8">
          {steps.map(({ icon: Icon, color, title, desc }, i) => (
            <div key={title} data-aos="fade-up" data-aos-delay={i * 120}>
            <div className="flex h-full flex-col items-center rounded-2xl bg-[#f8f9fb] px-6 py-10 text-center shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-lg">
              <Icon className={`text-6xl ${color}`} />
              <h3 className="mt-7 text-xl font-semibold text-[#1f2937]">{title}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-600">{desc}</p>
            </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}