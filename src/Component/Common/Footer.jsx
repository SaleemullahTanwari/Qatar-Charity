import { Link } from 'react-router-dom'
import { LuUsers } from 'react-icons/lu'
import { useTranslation } from 'react-i18next'

const quick = [
  ['home', '/'],
  ['aboutUs', '/about'],
  ['campaigns', '/campaigns'],
  ['donor', '/donor'],
  ['contact', '/contact'],
]
const resources = [
  { key: 'faq', path: '/#faq' },
  { key: 'blog' },
  { key: 'documentation' },
  { key: 'support', path: '/contact' },
  { key: 'community' },
]

const heading = 'text-base font-semibold text-white'
const list = 'mt-5 space-y-3 text-sm'
const linkCls = 'text-slate-400 transition hover:text-white'

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="bg-gradient-to-b from-[#0f1729] to-[#1a2438] text-slate-400">
      {/* ===== Upar ke 4 columns ===== */}
      <div className="wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {/* Logo + about */}
        <div>
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#c4295d] to-[#8b1538] text-white">
              <LuUsers size={20} />
            </span>
            <span className="text-xl font-bold text-white">{t('brand')}</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            {t('footer.description')}
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className={heading}>{t('footer.quickLinks')}</h4>
          <ul className={list}>
            {quick.map(([key, path]) => (
              <li key={key}>
                <Link to={path} className={linkCls}>
                  {t(`footer.links.${key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className={heading}>{t('footer.resources')}</h4>
          <ul className={list}>
            {resources.map(({ key, path }) => (
              <li key={key}>
                {path ? (
                  <Link to={path} className={linkCls}>
                    {t(`footer.resourcesList.${key}`)}
                  </Link>
                ) : (
                  <span>{t(`footer.resourcesList.${key}`)}</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className={heading}>{t('footer.contactUs')}</h4>
          <div className="mt-5 space-y-3 text-sm leading-relaxed">
            <p>
              {t('footer.doha')}
              <br />
              {t('footer.address')}
            </p>
            <p><a href="tel:+97444944444" dir="ltr" className={linkCls}>+974 4494 4444</a></p>
            <p><a href="mailto:info@qcharity.org" dir="ltr" className={linkCls}>info@qcharity.org</a></p>
          </div>
        </div>
      </div>

      {/* ===== Newsletter ===== */}
      <div className="border-t border-white/10">
        <div className="wrap grid items-center gap-6 py-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <h4 className="text-lg font-semibold text-white">
              {t('footer.newsletterTitle')}
            </h4>
            <p className="mt-2 max-w-md text-sm leading-relaxed">
              {t('footer.newsletterDescription')}
            </p>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              placeholder={t('footer.emailPlaceholder')}
              aria-label={t('footer.emailLabel')}
              required
              className="h-12 w-full rounded-lg border border-white/10 bg-[#2d3a52] px-4 text-base text-white placeholder-slate-400 outline-none transition focus:border-pink-400 sm:text-sm"
            />
            <button type="submit" className="h-12 shrink-0 rounded-lg bg-gradient-to-r from-[#8b1538] to-[#b02a5a] px-7 text-sm font-semibold text-white transition hover:brightness-110">
              {t('footer.subscribe')}
            </button>
          </form>
        </div>
      </div>

      {/* ===== Bottom bar ===== */}
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-3 py-6 text-sm md:flex-row md:items-center md:justify-between">
          <p>{t('footer.copyright')}</p>
          <div className="flex flex-wrap gap-6">
            <span>{t('footer.privacy')}</span>
            <span>{t('footer.terms')}</span>
            <span>{t('footer.cookies')}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}