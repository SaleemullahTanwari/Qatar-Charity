// import { useState } from 'react'
// import { Link } from 'react-router-dom'
// import { useTranslation } from 'react-i18next'
// import { FiBarChart2, FiRepeat, FiSmartphone, FiFileText, FiCreditCard } from 'react-icons/fi'
// import { LuShieldCheck } from 'react-icons/lu'

// const stats = ['2.5M+', '150+', '98%', '100%']
// const tabs = ['all', 'transparency', 'security', 'sandi', 'management', 'accessibility']

// const features = [
//   [FiBarChart2, 0, 'transparency'],
//   [FiRepeat, 1, 'sandi'],
//   [LuShieldCheck, 2, 'security'],
//   [FiSmartphone, 3, 'accessibility'],
//   [LuShieldCheck, 4, 'security'],
//   [FiFileText, 5, 'management'],
//   [FiBarChart2, 6, 'management'],
//   [FiCreditCard, 7, 'accessibility'],
// ]

// const users = [
//   'Ahmed Al-Thani',
//   'Fatima Al-Attiyah',
//   'Khalid Al-Suleiti',
// ]

// export default function PlatformFeatures() {
//   const { t } = useTranslation('home')
//   const [tab, setTab] = useState('all')
//   const featureContent = t('features.items', { returnObjects: true })
//   const statsContent = t('features.stats', { returnObjects: true })
//   const testimonialContent = t('features.testimonials', { returnObjects: true })
//   const shown = features.map((feature) => feature).filter((feature) => tab === 'all' || feature[2] === tab)

//   return (
//     <section className="section bg-gradient-to-br from-[#eddcdc] via-[#f4eded] to-[#fbf7f7]">
//       <div className="wrap">
//         {/* Heading */}
//         <div data-aos="fade-up" className="text-center">
//           <span className="inline-block rounded-full bg-[#e3c9d0] px-5 py-2 text-sm font-medium text-brand">
//             {t('features.badge')}
//           </span>
//           <h2 className="mt-5 text-3xl font-bold text-[#1e293b] sm:text-4xl lg:text-5xl">
//             {t('features.title')}
//           </h2>
//           <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
//             {t('features.description')}
//           </p>
//         </div>

//         {/* Stats */}
//         <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
//           {stats.map((value, i) => (
//             <div key={value} data-aos="zoom-in" data-aos-delay={i * 100} className="rounded-xl bg-white p-5 text-center shadow-sm ring-1 ring-black/5">
//               <p className="text-3xl font-bold text-brand">{value}</p>
//               <p className="mt-1 text-sm font-semibold text-[#1e293b]">{statsContent[i].label}</p>
//               <p className="mt-1 text-xs text-slate-500">{statsContent[i].description}</p>
//             </div>
//           ))}
//         </div>

//         {/* Features */}
//         <div data-aos="fade-up" className="mt-16 text-center sm:mt-20">
//           <h3 className="text-2xl font-bold text-[#1e293b] sm:text-3xl">{t('features.sectionTitle')}</h3>
//           <p className="mt-2 text-base text-slate-600">
//             {t('features.sectionDescription')}
//           </p>
//         </div>

//         <div className="mt-8 flex flex-wrap justify-center gap-2">
//           {tabs.map((key) => (
//             <button
//               type="button"
//               key={key}
//               aria-pressed={tab === key}
//               onClick={() => setTab(key)}
//               className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
//                 tab === key
//                   ? 'border-brand bg-brand text-white'
//                   : 'border-slate-200 bg-white text-slate-600 hover:border-brand hover:text-brand'
//               }`}
//             >
//               {t(`features.tabs.${key}`)}
//             </button>
//           ))}
//         </div>

//         <div data-aos="fade-up" className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//           {shown.map(([Icon, index]) => (
//             <div
//               key={index}
//               className="rounded-xl bg-white p-6 text-center shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-lg"
//             >
//               <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand">
//                 <Icon size={22} />
//               </span>
//               <h4 className="mt-4 text-base font-bold text-[#1e293b]">{featureContent[index].title}</h4>
//               <p className="mt-2 text-sm leading-relaxed text-slate-600">{featureContent[index].description}</p>
//             </div>
//           ))}
//         </div>

//         {/* Testimonials */}
//         <div data-aos="fade-up" className="mt-16 text-center sm:mt-20">
//           <h3 className="text-2xl font-bold text-[#1e293b] sm:text-3xl">{t('features.testimonialTitle')}</h3>
//           <p className="mt-2 text-base text-slate-600">
//             {t('features.testimonialDescription')}
//           </p>
//         </div>

//         <div className="mt-8 grid gap-6 md:grid-cols-3">
//           {users.map((name, i) => (
//             <div key={name} data-aos="fade-up" data-aos-delay={i * 120} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5">
//               <div className="flex items-center gap-3">
//                 <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#c4295d] to-brand text-lg font-bold text-white">
//                   {name[0]}
//                 </span>
//                 <div>
//                   <p className="text-sm font-bold text-[#1e293b]">{name}</p>
//                   <p className="text-xs text-slate-500">{testimonialContent[i].role}</p>
//                 </div>
//               </div>
//               <p className="mt-4 text-sm italic leading-relaxed text-slate-600">"{testimonialContent[i].quote}"</p>
//             </div>
//           ))}
//         </div>

//         {/* CTA */}
//         <div data-aos="fade-up" className="mt-16 text-center sm:mt-20">
//           <h3 className="text-xl font-bold text-[#1e293b] sm:text-2xl">
//             {t('features.ctaTitle')}
//           </h3>
//           <div className="mt-6 flex flex-wrap justify-center gap-4">
//             <Link
//               to="/contact"
//               className="rounded-lg bg-brand px-6 py-3 text-base font-semibold text-white transition hover:bg-[#a01848]"
//             >
//               {t('features.registerCharity')}
//             </Link>
//             <Link
//               to="/donate"
//               className="rounded-lg border-2 border-brand bg-white px-6 py-3 text-base font-semibold text-brand transition hover:bg-brand-soft"
//             >
//               {t('features.donate')}
//             </Link>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }



import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FiBarChart2, FiRepeat, FiSmartphone, FiFileText, FiCreditCard } from 'react-icons/fi'
import { LuShieldCheck } from 'react-icons/lu'
import ConsultationModal from '../Common/ConsultationModal'
import AOS from 'aos'

const stats = ['2.5M+', '150+', '98%', '100%']
const tabs = ['all', 'transparency', 'security', 'sandi', 'management', 'accessibility']

const features = [
  [FiBarChart2, 0, 'transparency'],
  [FiRepeat, 1, 'sandi'],
  [LuShieldCheck, 2, 'security'],
  [FiSmartphone, 3, 'accessibility'],
  [LuShieldCheck, 4, 'security'],
  [FiFileText, 5, 'management'],
  [FiBarChart2, 6, 'management'],
  [FiCreditCard, 7, 'accessibility'],
]

const users = [
  'Ahmed Al-Thani',
  'Fatima Al-Attiyah',
  'Khalid Al-Suleiti',
]

export default function PlatformFeatures() {
  const { t } = useTranslation('home')
  const [tab, setTab] = useState('all')
  const [donateOpen, setDonateOpen] = useState(false)
  const featureContent = t('features.items', { returnObjects: true })
  const statsContent = t('features.stats', { returnObjects: true })
  const testimonialContent = t('features.testimonials', { returnObjects: true })
  const shown = features.map((feature) => feature).filter((feature) => tab === 'all' || feature[2] === tab)

  useEffect(() => {
    AOS.refresh()
  }, [tab])

  return (
    <section className="section bg-gradient-to-br from-[#eddcdc] via-[#f4eded] to-[#fbf7f7]">
      <div className="wrap">
        {/* Heading */}
        <div data-aos="fade-up" className="text-center">
          <span className="inline-block rounded-full bg-[#e3c9d0] px-5 py-2 text-sm font-medium text-brand">
            {t('features.badge')}
          </span>
          <h2 className="mt-5 text-3xl font-bold text-[#1e293b] sm:text-4xl lg:text-5xl">
            {t('features.title')}
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {t('features.description')}
          </p>
        </div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {stats.map((value, i) => (
            <div key={value} data-aos="zoom-in" data-aos-delay={i * 100} className="rounded-xl bg-white p-5 text-center shadow-sm ring-1 ring-black/5">
              <p className="text-3xl font-bold text-brand">{value}</p>
              <p className="mt-1 text-sm font-semibold text-[#1e293b]">{statsContent[i].label}</p>
              <p className="mt-1 text-xs text-slate-500">{statsContent[i].description}</p>
            </div>
          ))}
        </div>

        {/* Features */}
        <div data-aos="fade-up" className="mt-16 text-center sm:mt-20">
          <h3 className="text-2xl font-bold text-[#1e293b] sm:text-3xl">{t('features.sectionTitle')}</h3>
          <p className="mt-2 text-base text-slate-600">
            {t('features.sectionDescription')}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {tabs.map((key) => (
            <button
              type="button"
              key={key}
              aria-pressed={tab === key}
              onClick={() => setTab(key)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                tab === key
                  ? 'border-brand bg-brand text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-brand hover:text-brand'
              }`}
            >
              {t(`features.tabs.${key}`)}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map(([Icon, index], cardIndex) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={cardIndex * 100}
              className="rounded-xl bg-white p-6 text-center shadow-sm ring-1 ring-black/5 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <Icon size={22} />
              </span>
              <h4 className="mt-4 text-base font-bold text-[#1e293b]">{featureContent[index].title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{featureContent[index].description}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div data-aos="fade-up" className="mt-16 text-center sm:mt-20">
          <h3 className="text-2xl font-bold text-[#1e293b] sm:text-3xl">{t('features.testimonialTitle')}</h3>
          <p className="mt-2 text-base text-slate-600">
            {t('features.testimonialDescription')}
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {users.map((name, i) => (
            <div key={name} data-aos="fade-up" data-aos-delay={i * 120} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#c4295d] to-brand text-lg font-bold text-white">
                  {name[0]}
                </span>
                <div>
                  <p className="text-sm font-bold text-[#1e293b]">{name}</p>
                  <p className="text-xs text-slate-500">{testimonialContent[i].role}</p>
                </div>
              </div>
              <p className="mt-4 text-sm italic leading-relaxed text-slate-600">"{testimonialContent[i].quote}"</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div data-aos="fade-up" className="mt-16 text-center sm:mt-20">
          <h3 className="text-xl font-bold text-[#1e293b] sm:text-2xl">
            {t('features.ctaTitle')}
          </h3>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="rounded-lg bg-brand px-6 py-3 text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-[#a01848] active:scale-95 focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            >
              {t('features.registerCharity')}
            </Link>

            {/* Donate: ab form modal kholta hai */}
            <button
              type="button"
              onClick={() => setDonateOpen(true)}
              className="rounded-lg border-2 border-brand bg-white px-6 py-3 text-base font-semibold text-brand transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:bg-brand-soft active:scale-95 focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            >
              {t('features.donate')}
            </button>
          </div>
        </div>
      </div>

      {/* ===== Support form modal ===== */}
      <ConsultationModal
        open={donateOpen}
        onClose={() => setDonateOpen(false)}
      />
    </section>
  )
}