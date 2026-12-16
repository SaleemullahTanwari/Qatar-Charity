import { FaHandshake, FaHandHoldingDollar, FaFaceSmile } from 'react-icons/fa6'
import { useTranslation } from 'react-i18next'

const steps = [
  { icon: FaHandshake, color: 'text-indigo-600', key: 'choose' },
  { icon: FaHandHoldingDollar, color: 'text-green-600', key: 'donate' },
  { icon: FaFaceSmile, color: 'text-amber-500', key: 'impact' },
]

export default function DonationSteps() {
  const { t } = useTranslation('campaigns')

  return (
    <section className="section bg-white">
      <div className="wrap">
        <h2 data-aos="fade-up" className="text-center text-3xl font-bold text-[#1f2937] sm:text-4xl">
          {t('steps.title')}
        </h2>

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {steps.map(({ icon: Icon, color, key }, i) => (
            <div key={key} data-aos="fade-up" data-aos-delay={i * 120}>
            <div className="flex h-full flex-col items-center rounded-2xl bg-[#f8f9fb] px-6 py-10 text-center shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-lg">
              <Icon className={`text-6xl ${color}`} />
              <h3 className="mt-7 text-xl font-semibold text-[#1f2937]">{t(`steps.${key}.title`)}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-600">{t(`steps.${key}.description`)}</p>
            </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}