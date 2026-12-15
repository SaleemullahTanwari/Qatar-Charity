import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import AOS from 'aos'
import 'aos/dist/aos.css'

// 1) AOS (scroll animations) ek hi baar start hoti hai
// 2) Har naye page par scroll upar chala jata hai aur AOS naye elements ko dobara scan karta hai
export default function RouteEffects() {
  const { pathname, hash } = useLocation()
  const { t, i18n } = useTranslation()

  useEffect(() => {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      // jin logon ne device mein "reduce motion" on kiya hai unke liye animation band
      disable: () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    })
  }, [])

  useEffect(() => {
    const pageKey = pathname.startsWith('/dashboard')
      ? 'dashboard'
      : ({
          '/': 'home',
          '/campaigns': 'campaigns',
          '/about': 'about',
          '/donor': 'donor',
          '/contact': 'contact',
          '/login': 'login',
          '/signup': 'signup',
        }[pathname] || 'notFound')
    document.title = `${t(`pageTitles.${pageKey}`)} | ${t('brand')}`
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', t('siteDescription'))
  }, [pathname, t, i18n.resolvedLanguage])

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }

    const id = setTimeout(() => {
      if (hash) {
        document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 'auto'
            : 'smooth',
          block: 'start',
        })
      }
      AOS.refreshHard()
    }, 80)
    return () => clearTimeout(id)
  }, [pathname, hash])

  return null
}
