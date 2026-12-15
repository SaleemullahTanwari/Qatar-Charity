import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function CallToAction() {
  const { t } = useTranslation('campaigns')

  return (
    <section className="section bg-[#722f37]">
      <div data-aos="fade-up" className="wrap text-center">
        <h2 className="text-3xl font-bold text-[#f5ede6] sm:text-4xl">
          {t('cta.title')}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#f5ede6]/90 sm:text-lg">
          {t('cta.description')}
        </p>
        <Link
          to="/contact"
          className="mt-8 inline-block rounded-full bg-[#f3ece6] px-9 py-3.5 text-[15px] font-bold text-[#722f37] shadow-lg transition hover:-translate-y-0.5 hover:bg-white"
        >
          {t('cta.contact')}
        </Link>
      </div>
    </section>
  )
}