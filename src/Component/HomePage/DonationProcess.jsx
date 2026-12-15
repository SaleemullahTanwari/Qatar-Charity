
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FiSearch, FiCreditCard, FiZap, FiCheck } from 'react-icons/fi'
import { LuShieldCheck } from 'react-icons/lu'

const steps = [
  [FiSearch, 'steps.0', 'from-[#8B1C3F] to-[#6b0f2e]'],
  [FiCreditCard, 'steps.1', 'from-[#5a4030] to-[#3d2a1e]'],
  [LuShieldCheck, 'steps.2', 'from-[#8B1C3F] to-[#6b0f2e]'],
]

const points = [
  'points.0',
  'points.1',
  'points.2',
  'points.3',
]

export default function DonationProcess() {
  const { t } = useTranslation('home')

  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-[#fdfbfa] to-[#f7f3ef]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ================= HEADING SECTION ================= */}
        <div data-aos="fade-up" className="text-center mb-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#FCE7F0] px-3 py-1.5 text-xs font-semibold text-[#8B1C3F]">
            <FiZap size={14} /> {t('process.badge')}
          </span>
          <h2 className="mt-4 text-2xl font-bold text-[#4A3A31] sm:text-3xl lg:text-4xl">
            {t('process.title')}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {t('process.description')}
          </p>
        </div>

        {/* ================= STEPS SECTION ================= */}
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 text-center mb-16">
          {steps.map(([Icon, key, color], i) => {
            const step = t(`process.${key}`, { returnObjects: true })
            return <div key={key} data-aos="fade-up" data-aos-delay={i * 150} className="flex flex-col items-center">
              <div className="relative">
                {/* Icon Box (Size reduced) */}
                <span className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${color} text-white shadow-md`}>
                  <Icon size={28} />
                </span>
                {/* Number Badge (Size reduced) */}
                <span className="absolute -left-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#8B1C3F] bg-white text-xs font-bold text-[#8B1C3F]">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-[#4A3A31]">{step.title}</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-500">{step.description}</p>
            </div>
          })}
        </div>

        {/* ================= TRANSPARENCY CARD ================= */}
        <div data-aos="fade-up" className="grid items-center gap-8 rounded-2xl bg-white p-6 shadow-sm border border-gray-100 sm:p-8 lg:grid-cols-[1fr_280px] lg:gap-10">
          
          {/* Left Side Text */}
          <div>
            <h3 className="text-xl font-bold text-[#4A3A31] sm:text-2xl">
              {t('process.transparencyTitle')}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              {t('process.transparencyDescription')}
            </p>
            <ul className="mt-5 space-y-3">
              {points.map((key) => (
                <li key={key} className="flex items-start gap-3 text-sm text-[#4A3A31] sm:text-base">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FCE7F0] text-[#8B1C3F]">
                    <FiCheck size={12} strokeWidth={3} />
                  </span>
                  <span className="leading-relaxed">{t(`process.${key}`)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Side Highlight Box (Size reduced) */}
          <div className="flex min-h-[220px] flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#8B1C3F] to-[#5a3d2e] p-6 text-center text-white shadow-lg">
            <p className="text-5xl font-bold leading-none">100%</p>
            <p className="mt-3 text-lg font-semibold leading-snug">{t('process.tracking')}</p>
            <p className="mt-2 text-sm text-white/80">{t('process.trackingPath')}</p>
          </div>
        </div>

        {/* ================= CTA BUTTON ================= */}
        <div data-aos="fade-up" className="mt-12 text-center">
          <Link
            to="/donate"
            className="inline-block rounded-lg bg-[#8B1C3F] px-8 py-3.5 text-base font-semibold text-white shadow-md transition hover:bg-[#721632] hover:-translate-y-0.5"
          >
            {t('process.startDonation')}
          </Link>
          <p className="mt-4 text-xs text-slate-500 sm:text-sm">
            {t('process.taxNote')}
          </p>
        </div>

      </div>
    </section>
  )
}