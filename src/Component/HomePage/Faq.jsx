

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { FiChevronDown, FiHelpCircle } from 'react-icons/fi'

const tabs = ['general', 'donors', 'charities', 'tech']

export default function Faq() {
  const { t } = useTranslation('home')
  const [tab, setTab] = useState('general')
  const [open, setOpen] = useState(null)
  const questions = t(`faq.groups.${tab}`, { returnObjects: true })

  return (
    <section id="faq" className="bg-white py-16 md:py-10">
      {/* Width ko barha kar 'max-w-[1100px]' kar diya hai */}
      <div className="mx-auto w-full max-w-[1100px] px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div data-aos="fade-up" className="text-center flex flex-col items-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#8B1C3F] text-white shadow-lg">
            <FiHelpCircle size={32} />
          </span>
          <h2 className="mt-6 text-3xl font-bold text-[#111827] sm:text-4xl lg:text-5xl">
            {t('faq.title')}
          </h2>
          <p className="mt-4 text-base text-slate-500 sm:text-lg max-w-2xl">
            {t('faq.description')}
          </p>
        </div>

        {/* Tabs */}
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {tabs.map((key) => (
            <button
              type="button"
              key={key}
              aria-pressed={tab === key}
              onClick={() => {
                setTab(key)
                setOpen(null)
              }}
              className={`rounded-xl px-6 py-3 text-sm md:text-base font-semibold shadow-sm ring-1 ring-black/5 transition-all duration-300 ${
                tab === key
                  ? 'bg-[#8B1C3F] text-white shadow-md scale-105'
                  : 'bg-white text-slate-700 hover:bg-slate-50 border border-gray-200'
              }`}
            >
              {t(`faq.tabs.${key}.emoji`)} {t(`faq.tabs.${key}.label`)}
            </button>
          ))}
        </div>

        {/* Questions (Accordion) */}
        <div data-aos="fade-up" className="mt-10 overflow-hidden rounded-2xl bg-white shadow-[0_4px_25px_-5px_rgba(0,0,0,0.05)] border border-gray-100">
          {questions.map(({ question, answer }, i) => (
            <div key={question} className="border-b border-gray-100 last:border-0">
              <button
                type="button"
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 md:px-8 py-6 text-left text-base md:text-lg font-semibold text-[#111827] transition hover:bg-slate-50/50"
              >
                {question}
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                  open === i ? 'bg-[#8B1C3F] text-white' : 'bg-slate-100 text-slate-500'
                }`}>
                  <FiChevronDown
                    size={18}
                    className={`transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`}
                  />
                </span>
              </button>
              
              {/* Smooth opening animation */}
              <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
                open === i ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
              }`}>
                <p className="px-6 md:px-8 pb-6 text-base leading-relaxed text-slate-600">{answer}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Support card */}
        <div data-aos="fade-up" className="relative mt-12 overflow-hidden rounded-3xl bg-gradient-to-br from-[#8B1C3F] to-[#a01848] px-6 py-14 md:py-16 text-center text-white shadow-xl">
          {/* Decorative circles */}
          <span className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/5 pointer-events-none" />
          <span className="absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-white/5 pointer-events-none" />
          
          <h3 className="relative text-2xl md:text-4xl font-bold">{t('faq.supportTitle')}</h3>
          <p className="relative mx-auto mt-4 max-w-xl text-base md:text-lg leading-relaxed text-white/90">
            {t('faq.supportDescription')}
          </p>
          <Link
            to="/contact"
            className="relative mt-8 inline-block rounded-xl bg-white px-10 py-4 text-base font-bold text-[#8B1C3F] transition hover:bg-gray-100 shadow-md"
          >
            {t('faq.contactSupport')}
          </Link>
        </div>

      </div>
    </section>
  )
}