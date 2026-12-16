import { useTranslation } from 'react-i18next'

const people = [
  {
    name: 'Sarah Johnson',
    photo: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
  {
    name: 'David Martinez',
    photo: 'https://randomuser.me/api/portraits/men/32.jpg',
  },
  {
    name: 'Aisha Khan',
    photo: 'https://randomuser.me/api/portraits/women/68.jpg',
  },
]

export default function Testimonials() {
  const { t } = useTranslation('campaigns')
  const content = t('testimonials.people', { returnObjects: true })

  return (
    <section className="section bg-[#f3f4f6]">
      <div className="wrap">
        <h2 data-aos="fade-up" className="text-center text-3xl font-bold text-[#1f2937] sm:text-4xl">
          {t('testimonials.title')}
        </h2>

        <div className="mt-12 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {people.map((p, i) => (
            <div key={p.name} data-aos="fade-up" data-aos-delay={i * 120}>
            <div
              className="group h-full rounded-2xl bg-white p-6 sm:p-8 text-center shadow-sm ring-1 ring-black/5 transition-all duration-300 ease-out hover:scale-[1.04] hover:shadow-[0_20px_40px_-12px_rgba(139,21,56,0.28)] motion-reduce:transition-none motion-reduce:hover:scale-100"
            >
              <img
                src={p.photo}
                alt={p.name}
                loading="lazy"
                width={80}
                height={80}
                className="mx-auto h-20 w-20 rounded-full object-cover ring-4 ring-transparent transition-all duration-300 group-hover:ring-[#8b1538]/20"
              />
              <p className="mt-5 text-[15px] italic leading-relaxed text-slate-600">
                "{content[i].quote}"
              </p>
              <p className="mt-5 text-base font-semibold text-[#1f2937]">{p.name}</p>
              <p className="text-sm text-slate-500">{content[i].role}</p>
            </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}