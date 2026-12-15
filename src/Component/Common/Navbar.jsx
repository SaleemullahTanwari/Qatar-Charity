// import { useState, useEffect } from 'react'
// import { Link, NavLink } from 'react-router-dom'
// import { LuUsers, LuMenu, LuX } from 'react-icons/lu'

// const links = [
//   { name: 'Home', path: '/' },
//   { name: 'Campaigns', path: '/campaigns' },
//   { name: 'About', path: '/about' },
//   { name: 'Donor', path: '/donor' },
//   { name: 'Contact', path: '/contact' },
// ]

// export default function Navbar() {
//   const [open, setOpen] = useState(false)
//   const [isScrolled, setIsScrolled] = useState(false)

//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > 20) {
//         setIsScrolled(true)
//       } else {
//         setIsScrolled(false)
//       }
//     }
//     window.addEventListener('scroll', handleScroll)
//     return () => window.removeEventListener('scroll', handleScroll)
//   }, [])

//   const linkClass = ({ isActive }) =>
//     `transition-colors duration-300 font-semibold ${
//       isActive
//         ? 'text-pink-400'
//         : isScrolled ? 'text-slate-700 hover:text-[#8B1C3F]' : 'text-white hover:text-pink-200'
//     }`

//   return (
//     <header
//       className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
//         isScrolled
//           ? 'bg-white shadow-md py-3'
//           : 'bg-transparent py-5'
//       }`}
//     >
//       <nav id="primary-navigation" className="max-w-[1400px] mx-auto px-2 md:px-8 flex items-center justify-between">

//         <Link to="/" onClick={() => setOpen(false)} className="flex shrink-0 items-center gap-3">
//           <span className="flex h-11 w-11 items-center justify-center rounded bg-gradient-to-br from-[#c4295d] to-[#a01848] ">
//             <LuUsers size={22} className="text-white" />
//           </span>
//           <span className={`text-xl font-bold tracking-tight transition-colors duration-300 ${
//             isScrolled ? 'text-[#0F172A]' : 'text-white'
//           }`}>
//             Qatar Charity
//           </span>
//         </Link>

//         <ul className="hidden items-center gap-8 text-[15px] xl:flex">
//           {links.map((item) => (
//             <li key={item.name}>
//               <NavLink to={item.path} end={item.path === '/'} className={linkClass}>
//                 {item.name}
//               </NavLink>
//             </li>
//           ))}
//         </ul>

//         <div className="flex shrink-0 items-center gap-3">
//           <div className="hidden shrink-0 items-center gap-3 text-[15px] font-semibold xl:flex">
//             <Link to="/login" className={`mr-3 transition-colors duration-300 ${isScrolled ? 'text-slate-700 hover:text-[#8B1C3F]' : 'text-white hover:text-pink-200'}`}>
//               Log in
//             </Link>
//             <Link to="/donate" className="rounded bg-gradient-to-b from-[#c42a5c] to-[#b0224f] px-4 py-2.5 text-white shadow-none transition hover:brightness-110">
//               Donate Now
//             </Link>
//             <Link to="/dashboard" className="rounded bg-gradient-to-r from-[#6EBE51] to-[#013702] px-4 py-2.5 text-white shadow-none transition hover:brightness-105">
//               Dashboard
//             </Link>
//           </div>
//           <button type="button" className={`rounded shadow-none border px-3 py-2 text-sm transition-colors duration-300 ${isScrolled ? 'border-[#0F172A] text-[#0F172A] hover:bg-slate-100' : 'border-white/80 text-white hover:bg-white/10'}`}>
//             AR
//           </button>

//           <button
//             type="button"
//             aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
//             aria-expanded={open}
//             aria-controls="primary-navigation"
//             className={`shrink-0 xl:hidden transition-colors duration-300 ${isScrolled ? 'text-[#0F172A]' : 'text-white'}`}
//             onClick={() => setOpen((isOpen) => !isOpen)}
//           >
//             {open ? <LuX size={28} /> : <LuMenu size={28} />}
//           </button>
//         </div>
//       </nav>

//       {open && (
//         <div className={`max-w-[1400px] mx-auto px-4 mt-2 flex flex-col gap-4 overflow-y-auto pb-6 text-base font-semibold xl:hidden rounded-xl p-4 ${isScrolled ? 'bg-white shadow-xl' : 'bg-[#6b0f2e]/95 backdrop-blur-md shadow-lg'}`}>
//           {links.map((item) => (
//             <NavLink key={item.name} to={item.path} end={item.path === '/'} className={linkClass} onClick={() => setOpen(false)}>
//               {item.name}
//             </NavLink>
//           ))}
//           <Link to="/login" onClick={() => setOpen(false)} className="text-white hover:text-pink-200">Log in</Link>
//           <div className="flex flex-wrap items-center gap-3 mt-2">
//             <Link to="/donate" onClick={() => setOpen(false)} className="rounded-lg bg-[#c42a5c] px-5 py-2.5 text-white">Donate Now</Link>
//             <Link to="/dashboard" onClick={() => setOpen(false)} className="rounded-lg bg-[#6EBE51] px-5 py-2.5 text-white">Dashboard</Link>
//           </div>
//         </div>
//       )}
//     </header>
//   )
// }







import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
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
  const [open, setOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  const { t, i18n } = useTranslation()

  const currentLanguage = i18n.resolvedLanguage || i18n.language
  const isUrdu = currentLanguage.startsWith('ur')

  const changeLanguage = () => {
    i18n.changeLanguage(isUrdu ? 'en' : 'ur')
    setOpen(false)
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const linkClass = ({ isActive }) =>
    `transition-colors duration-300 font-semibold ${
      isActive
        ? 'text-pink-400'
        : isScrolled
          ? 'text-slate-700 hover:text-[#8B1C3F]'
          : 'text-white hover:text-pink-200'
    }`

  const languageButtonClass = `rounded shadow-none border px-3 py-2 text-sm font-semibold transition-colors duration-300 ${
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
          onClick={() => setOpen(false)}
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
              {t('nav.login', 'Log in')}
            </Link>

            <Link
              to="/donate"
              className="rounded bg-gradient-to-b from-[#c42a5c] to-[#b0224f] px-4 py-2.5 text-white shadow-none transition hover:brightness-110"
            >
              {t('nav.donate', 'Donate Now')}
            </Link>

            <Link
              to="/dashboard"
              className="rounded bg-gradient-to-r from-[#6EBE51] to-[#013702] px-4 py-2.5 text-white shadow-none transition hover:brightness-105"
            >
              {t('nav.dashboard', 'Dashboard')}
            </Link>
          </div>

          <button
            type="button"
            onClick={changeLanguage}
            className={languageButtonClass}
            aria-label={t('language.change')}
            title={t('language.change')}
          >
            {isUrdu ? t('language.englishShort') : t('language.urduShort')}
          </button>

          <button
            type="button"
            aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
            aria-expanded={open}
            aria-controls="primary-navigation"
            className={`shrink-0 xl:hidden transition-colors duration-300 ${
              isScrolled ? 'text-[#0F172A]' : 'text-white'
            }`}
            onClick={() => setOpen((isOpen) => !isOpen)}
          >
            {open ? <LuX size={28} /> : <LuMenu size={28} />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          className={`max-w-[1400px] mx-auto px-4 mt-2 flex flex-col gap-4 overflow-y-auto pb-6 text-base font-semibold xl:hidden rounded-xl p-4 ${
            isScrolled
              ? 'bg-white shadow-xl'
              : 'bg-[#6b0f2e]/95 backdrop-blur-md shadow-lg'
          }`}
        >
          {links.map((item) => (
            <NavLink
              key={item.key}
              to={item.path}
              end={item.path === '/'}
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              {t(`nav.${item.key}`)}
            </NavLink>
          ))}

          <Link
            to="/login"
            onClick={() => setOpen(false)}
            className="text-white hover:text-pink-200"
          >
            {t('nav.login', 'Log in')}
          </Link>

          <div className="flex flex-wrap items-center gap-3 mt-2">
            <Link
              to="/donate"
              onClick={() => setOpen(false)}
              className="rounded-lg bg-[#c42a5c] px-5 py-2.5 text-white"
            >
              {t('nav.donate', 'Donate Now')}
            </Link>

            <Link
              to="/dashboard"
              onClick={() => setOpen(false)}
              className="rounded-lg bg-[#6EBE51] px-5 py-2.5 text-white"
            >
              {t('nav.dashboard', 'Dashboard')}
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
