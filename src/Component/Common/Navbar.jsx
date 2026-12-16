
import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { LuUsers, LuMenu, LuX } from 'react-icons/lu'

const links = [
  { key: 'home', path: '/' },
  { key: 'campaigns', path: '/campaigns' },
  { key: 'about', path: '/about' },
  { key: 'donor', path: '/donor' },
  { key: 'contact', path: '/contact' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()
  const locationKey = `${location.pathname}${location.search}`
  const [openLocation, setOpenLocation] = useState(null)
  const isOpen = openLocation === locationKey

  const { t, i18n } = useTranslation()

  const currentLanguage = i18n.resolvedLanguage || i18n.language
  const activeLanguage = currentLanguage.split('-')[0]
  const nextLanguage = activeLanguage === 'ur' ? 'en' : 'ur'
  const nextLanguageLabel = nextLanguage === 'en' ? 'englishShort' : 'urduShort'

  const changeLanguage = () => {
    i18n.changeLanguage(nextLanguage)
    setOpenLocation(null)
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpenLocation(null)
    }
    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const linkClass = ({ isActive }) =>
    `transition-colors duration-300 font-semibold ${
      isActive
        ? 'text-pink-400'
        : isScrolled
          ? 'text-slate-700 hover:text-[#8B1C3F]'
          : 'text-white hover:text-pink-200'
    }`

  const languageButtonClass = `lang-btn inline-flex h-10 min-w-[64px] items-center justify-center rounded border px-4 py-0 leading-none shadow-none font-semibold transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-[#8B1538] focus-visible:ring-offset-2 lg:h-9 ${
    isScrolled
      ? 'border-[#0F172A] text-[#0F172A] hover:bg-slate-100'
      : 'border-white/80 text-white hover:bg-white/10'
  }`

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-md py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <nav
        id="primary-navigation"
        className="max-w-[1400px] mx-auto px-2 md:px-8 flex items-center justify-between"
      >
        <Link
          to="/"
          onClick={() => setOpenLocation(null)}
          className="flex shrink-0 items-center gap-3"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded bg-gradient-to-br from-[#c4295d] to-[#a01848]">
            <LuUsers size={22} className="text-white" />
          </span>

          <span
            className={`text-xl font-bold tracking-tight transition-colors duration-300 ${
              isScrolled ? 'text-[#0F172A]' : 'text-white'
            }`}
          >
            Qatar Charity
          </span>
        </Link>

        <ul className="hidden items-center gap-8 text-[15px] xl:flex">
          {links.map((item) => (
            <li key={item.key}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={linkClass}
              >
                {t(`nav.${item.key}`)}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-3">
          <div className="hidden shrink-0 items-center gap-3 text-[15px] font-semibold xl:flex">
            <Link
              to="/login"
              className={`mr-3 transition-colors duration-300 ${
                isScrolled
                  ? 'text-slate-700 hover:text-[#8B1C3F]'
                  : 'text-white hover:text-pink-200'
              }`}
            >
              {t('nav.login')}
            </Link>

            <Link
              to="/donate"
              className="rounded bg-gradient-to-b from-[#c42a5c] to-[#b0224f] px-4 py-2.5 text-white shadow-none transition hover:brightness-110"
            >
              {t('nav.donate')}
            </Link>

            <Link
              to="/dashboard"
              className="rounded bg-gradient-to-r from-[#6EBE51] to-[#013702] px-4 py-2.5 text-white shadow-none transition hover:brightness-105"
            >
              {t('nav.dashboard')}
            </Link>
          </div>

          <button
            type="button"
            onClick={changeLanguage}
            className={languageButtonClass}
            aria-label={nextLanguage === 'ur' ? 'Switch to Urdu' : 'Switch to English'}
            title={t('language.change')}
          >
            <span
              lang={nextLanguage}
              className={`lang-btn-label block leading-none ${
                nextLanguage === 'ur' ? 'lang-btn-label-ur' : 'lang-btn-label-en'
              }`}
            >
              {t(`language.${nextLanguageLabel}`)}
            </span>
          </button>

          <button
            type="button"
            aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className={`flex h-10 w-10 shrink-0 items-center justify-center transition-colors duration-300 xl:hidden lg:inline-block lg:h-auto lg:w-auto ${
              isScrolled ? 'text-[#0F172A]' : 'text-white'
            }`}
            onClick={() => setOpenLocation(isOpen ? null : locationKey)}
          >
            {isOpen ? <LuX size={28} /> : <LuMenu size={28} />}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div
          id="mobile-navigation"
          className={`absolute inset-x-0 top-full mx-auto flex max-h-[calc(100dvh-5rem)] w-full max-w-[1400px] flex-col gap-2 overflow-y-auto rounded-xl p-4 pb-6 text-base font-semibold shadow-xl xl:hidden ${
            isScrolled
              ? 'bg-white'
              : 'bg-[#6b0f2e]/95 backdrop-blur-md shadow-lg'
          }`}
        >
          {links.map((item) => (
            <NavLink
              key={item.key}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) => `${linkClass({ isActive })} flex min-h-10 items-center`}
              onClick={() => setOpenLocation(null)}
            >
              {t(`nav.${item.key}`)}
            </NavLink>
          ))}

          <Link
            to="/login"
            onClick={() => setOpenLocation(null)}
            className="flex min-h-10 items-center text-white hover:text-pink-200"
          >
            {t('nav.login')}
          </Link>

          <div className="mt-2 flex flex-wrap items-center gap-3">
            <Link
              to="/donate"
              onClick={() => setOpenLocation(null)}
              className="inline-flex min-h-10 items-center rounded-lg bg-[#c42a5c] px-5 py-2.5 text-white"
            >
              {t('nav.donate')}
            </Link>

            <Link
              to="/dashboard"
              onClick={() => setOpenLocation(null)}
              className="inline-flex min-h-10 items-center rounded-lg bg-[#6EBE51] px-5 py-2.5 text-white"
            >
              {t('nav.dashboard')}
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
