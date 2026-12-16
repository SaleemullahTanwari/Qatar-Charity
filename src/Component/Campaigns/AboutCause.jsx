import { useTranslation } from 'react-i18next'

export default function AboutCause() {
  const { t } = useTranslation('campaigns')

  return (
    <section className="section overflow-x-clip bg-[#f8f9fb]">
      <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Image */}
        <div data-aos="fade-right" className="h-[240px] overflow-hidden rounded-2xl bg-gradient-to-br from-[#c9a9a6] to-[#8b5e57] shadow-xl sm:h-[340px] lg:h-[420px]">
          <img
            src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80"
            alt={t('cause.imageAlt')}
            loading="lazy"
            onError={(e) => (e.currentTarget.style.display = 'none')}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Text */}
        <div data-aos="fade-left">
          <h2 className="text-3xl font-bold text-[#1f2937] sm:text-4xl">{t('cause.title')}</h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            {t('cause.paragraphOne')}
          </p>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            {t('cause.paragraphTwo')}
          </p>
        </div>
      </div>
    </section>
  )
}