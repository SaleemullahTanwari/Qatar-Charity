
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiHeart } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'

// Slides yahan se badlein: image, badge, title, text
const slides = [
  {
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=2000&q=85',
  },
  {
    image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=2000&q=85',
  },
  {
    image: 'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=2000&q=85',
  },
]

const AUTOPLAY_MS = 6000

export default function DonorHero() {
  const { t } = useTranslation()
  const [active, setActive] = useState(0)
  const touchX = useRef(null)
  const n = slides.length
  const slide = slides[active]

  // Khud slide badalti hai (manual change par timer dobara shuru hota hai)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setActive((p) => (p + 1) % n), AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [active, n])

  // Mobile par swipe se slide badalna (arrows hidden hain)
  const onTouchStart = (e) => (touchX.current = e.touches[0].clientX)
  const onTouchEnd = (e) => {
    if (touchX.current === null) return
    const diff = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(diff) > 50) setActive((p) => (p + (diff < 0 ? 1 : -1) + n) % n)
    touchX.current = null
  }

  return (
    <section
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="relative isolate flex min-h-[560px] items-center justify-center overflow-hidden bg-[#5a1232] py-20 text-white sm:min-h-[620px] lg:min-h-[700px]"
    >
      {/* Background images (crossfade) */}
      {slides.map((s, i) => (
        <div
          key={s.image}
          aria-hidden="true"
          className={`absolute inset-0 -z-20 bg-cover bg-center transition-opacity duration-1000 ${
            i === active ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundImage: `url('${s.image}')` }}
        />
      ))}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#8b1538]/75 via-[#a82552]/70 to-[#c4295d]/75" />

      {/* Content: slide badalne par naya text fade hota hai */}
      <div key={active} className="wrap qc-fade flex flex-col items-center pb-8 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur-md">
          <FiHeart size={16} /> {t(`donor.hero.slides.${active}.badge`)}
        </span>

        <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-[1.1] tracking-tight drop-shadow-lg sm:text-5xl lg:text-7xl">
          {t(`donor.hero.slides.${active}.title`)}
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg lg:text-xl">
          {t(`donor.hero.slides.${active}.description`)}
        </p>

        <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4">
          <Link
            to="/donate"
            className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-brand px-8 text-base font-semibold shadow-lg shadow-black/25 transition hover:-translate-y-0.5 hover:bg-brand-dark sm:w-auto"
          >
            {t('nav.donate')}
            <FiArrowRight className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </Link>
          <Link
            to="/about"
            className="inline-flex min-h-[52px] w-full items-center justify-center rounded-xl border-2 border-white/70 bg-white/5 px-8 text-base font-semibold backdrop-blur-sm transition hover:bg-white hover:text-brand sm:w-auto"
          >
            {t('footer.links.aboutUs')}
          </Link>
        </div>
      </div>

      {/* Sirf dots (side arrows hata diye) */}
      <div className="absolute inset-x-0 bottom-6 flex justify-center gap-2.5">
        {slides.map((s, i) => (
          <button
            key={s.image}
            type="button"
            onClick={() => setActive(i)}
            aria-label={t('donor.hero.slideLabel', { number: i + 1 })}
            aria-current={i === active}
            className="flex h-10 w-10 items-center justify-center sm:h-3 sm:w-auto"
          >
            <span className={`h-3 rounded-full transition-all duration-300 ${
              i === active ? 'w-8 bg-white' : 'w-3 bg-white/50 hover:bg-white/80'
            }`} />
          </button>
        ))}
      </div>
    </section>
  )
}