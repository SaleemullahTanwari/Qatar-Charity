import { FiAward, FiDollarSign, FiHeart, FiTarget, FiTruck } from 'react-icons/fi'
import SectionHeading from './SectionHeading'
import { useTranslation } from 'react-i18next'

const steps = [
  { icon: FiDollarSign, key: 'donate' },
  { icon: FiTarget, key: 'allocation' },
  { icon: FiTruck, key: 'distribution' },
  { icon: FiAward, key: 'impact' },
]

export default function DonationJourney() {
  const { t } = useTranslation()

  return (
    <section className="section bg-gradient-to-b from-white to-[#fdf4f7]">
      <div className="wrap">
        <SectionHeading
          icon={FiHeart}
          badge={t('donor.journey.badge')}
          title={t('donor.journey.title')}
          highlight={t('donor.journey.highlight')}
          subtitle={t('donor.journey.description')}
        />

        <div className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map(({ icon: Icon, key }, i) => (
            <div key={key} data-aos="fade-up" data-aos-delay={i * 120}>
              <div className="flex h-full flex-col items-center rounded-2xl bg-white p-6 text-center shadow-md ring-1 ring-black/5 transition duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-8">
                <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-brand text-white shadow-lg shadow-brand/25">
                  <Icon size={34} />
                </span>
                <span className="mt-5 flex h-9 w-9 items-center justify-center rounded-full bg-brand-soft text-sm font-bold text-brand">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-xl font-bold text-[#111827]">{t(`donor.journey.steps.${key}.title`)}</h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600">{t(`donor.journey.steps.${key}.description`)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}