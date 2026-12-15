import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FiCheck, FiUsers, FiZap } from 'react-icons/fi'
import { FaRegBuilding } from 'react-icons/fa'
import { LuShieldCheck } from 'react-icons/lu'

const cards = [
  { icon: FiUsers, key: 'donors', to: '/donate' },
  { icon: FaRegBuilding, key: 'charities', to: '/contact' },
  { icon: LuShieldCheck, key: 'authority', to: '/about' },
]

export default function Stakeholders() {
  const { t } = useTranslation('home')
  const cardContent = t('stakeholders.cards', { returnObjects: true })
  const sandi = t('stakeholders.sandiPoints', { returnObjects: true })

  return (
    <section className="section bg-[#fafbfd] mt-[-50px]">
      <div className="wrap">
        {/* Heading */}
        <div data-aos="fade-up" className="text-center">
          <div className="mx-auto mb-4 h-[3px] w-15 bg-brand" />
          <h2 className="text-3xl font-bold text-[#111827] sm:text-4xl lg:text-5xl">
            {t('stakeholders.title')}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {t('stakeholders.description')}
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-6 sm:mt-14 md:grid-cols-2 md:[&>*:last-child]:col-span-2 lg:grid-cols-3 lg:[&>*:last-child]:col-span-1">
          {cards.map(({ icon: Icon, key, to }, i) => {
            const card = cardContent[i]
            return <div key={key} data-aos="fade-up" data-aos-delay={i * 120}>
            <div
              className="flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl sm:p-8"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                <Icon size={28} />
              </span>
              <h3 className="mt-5 text-xl font-bold text-[#111827] sm:text-2xl">{card.title}</h3>
              <p className="mt-2 text-[15px] text-slate-600">{card.description}</p>

              <ul className="mt-6 flex-1 space-y-3">
                {card.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-slate-700">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                      <FiCheck size={12} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                to={to}
                className="mt-8 block rounded-xl bg-brand py-3 text-center text-[15px] font-semibold text-white transition hover:bg-[#a01848]"
              >
                {card.button}
              </Link>
            </div>
            </div>
          })}
        </div>

        {/* Sandi banner */}
        <div
          data-aos="fade-up"
          className="mt-14 grid items-center gap-8 rounded-3xl p-6 text-white sm:mt-16 sm:p-10 lg:grid-cols-[1fr_280px] lg:p-12"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(to right, #8b1538, #6b0f2e)',
            backgroundSize: '24px 24px, 24px 24px, 100% 100%',
          }}
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold">
              <FiZap /> {t('stakeholders.solutionBadge')}
            </span>
            <h3 className="mt-4 text-2xl font-bold sm:text-3xl">{t('stakeholders.sandiTitle')}</h3>
            <p className="mt-3 text-base leading-relaxed text-white/90 sm:text-lg">
              {t('stakeholders.sandiDescription')}
            </p>
            <ul className="mt-6 space-y-3">
              {sandi.map((point) => (
                <li key={point} className="flex items-center gap-3 text-base">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20">
                    <FiCheck size={13} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/20 bg-white/10 p-6 text-center">
            <p className="text-5xl font-bold leading-none">100%</p>
            <p className="mt-3 text-lg font-semibold">{t('stakeholders.efficiency')}</p>
            <p className="mt-1 text-sm text-white/80">{t('stakeholders.noDuplicates')}</p>
            <div className="mt-5 h-2 rounded-full bg-white" />
          </div>
        </div>
      </div>
    </section>
  )
}