

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiChevronDown, FiHelpCircle } from 'react-icons/fi'

const tabs = [
  { key: 'general', label: 'General Questions', emoji: '📋' },
  { key: 'donors', label: 'For Donors', emoji: '🤝' },
  { key: 'charities', label: 'For Charities', emoji: '🏛️' },
  { key: 'tech', label: 'Technical Support', emoji: '🛠️' },
]

const faqs = {
  general: [
    ['What is the Qatar Charity Platform?', 'A digital platform connecting donors, charities and the regulator (RACA), integrated with Sandi for transparent and regulated charitable giving.'],
    ['How does the platform ensure transparency?', 'Every donation is recorded on a blockchain-verified ledger and tracked from donor to beneficiary with real-time updates.'],
    ['Is my personal information secure?', 'Yes. We use end-to-end encryption and follow Qatari data protection and compliance regulations.'],
    ['What languages are supported?', 'The platform is available in both Arabic and English on web and mobile.'],
  ],
  donors: [
    ['How can I donate?', 'You can give via card, bank transfer, QR code, or digital wallet.'],
    ['Can I track my donation?', 'Yes, you receive instant confirmations and real-time impact updates.'],
    ['Are donations tax-deductible?', 'All donations are processed securely and are tax-deductible in Qatar.'],
  ],
  charities: [
    ['How do I register my charity?', 'Create an account, upload your legal documents and licenses, and wait for RACA verification.'],
    ['How do I report to RACA?', 'The platform generates automated compliance and financial reports for you.'],
  ],
  tech: [
    ['I forgot my password. What should I do?', 'Use the "Forgot password" link on the login page, or contact our support team.'],
    ['Which devices are supported?', 'The platform works on all modern browsers and on mobile devices.'],
  ],
}

export default function Faq() {
  const [tab, setTab] = useState('general')
  const [open, setOpen] = useState(null)

  return (
    <section id="faq" className="bg-white py-16 md:py-24">
      {/* Width ko barha kar 'max-w-[1100px]' kar diya hai */}
      <div className="mx-auto w-full max-w-[1100px] px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <div data-aos="fade-up" className="text-center flex flex-col items-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#8B1C3F] text-white shadow-lg">
            <FiHelpCircle size={32} />
          </span>
          <h2 className="mt-6 text-3xl font-bold text-[#111827] sm:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-base text-slate-500 sm:text-lg max-w-2xl">
            Find answers to common questions about Qatar's premier charity management platform
          </p>
        </div>

        {/* Tabs */}
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {tabs.map((t) => (
            <button
              type="button"
              key={t.key}
              aria-pressed={tab === t.key}
              onClick={() => {
                setTab(t.key)
                setOpen(null)
              }}
              className={`rounded-xl px-6 py-3 text-sm md:text-base font-semibold shadow-sm ring-1 ring-black/5 transition-all duration-300 ${
                tab === t.key
                  ? 'bg-[#8B1C3F] text-white shadow-md scale-105'
                  : 'bg-white text-slate-700 hover:bg-slate-50 border border-gray-200'
              }`}
            >
              {t.emoji} {t.label}
            </button>
          ))}
        </div>

        {/* Questions (Accordion) */}
        <div data-aos="fade-up" className="mt-10 overflow-hidden rounded-2xl bg-white shadow-[0_4px_25px_-5px_rgba(0,0,0,0.05)] border border-gray-100">
          {faqs[tab].map(([q, a], i) => (
            <div key={q} className="border-b border-gray-100 last:border-0">
              <button
                type="button"
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 md:px-8 py-6 text-left text-base md:text-lg font-semibold text-[#111827] transition hover:bg-slate-50/50"
              >
                {q}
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
                <p className="px-6 md:px-8 pb-6 text-base leading-relaxed text-slate-600">{a}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Support card */}
        <div data-aos="fade-up" className="relative mt-12 overflow-hidden rounded-3xl bg-gradient-to-br from-[#8B1C3F] to-[#a01848] px-6 py-14 md:py-16 text-center text-white shadow-xl">
          {/* Decorative circles */}
          <span className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/5 pointer-events-none" />
          <span className="absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-white/5 pointer-events-none" />
          
          <h3 className="relative text-2xl md:text-4xl font-bold">Still have questions?</h3>
          <p className="relative mx-auto mt-4 max-w-xl text-base md:text-lg leading-relaxed text-white/90">
            Our support team is ready to help you with any additional questions you might have about the platform.
          </p>
          <Link
            to="/contact"
            className="relative mt-8 inline-block rounded-xl bg-white px-10 py-4 text-base font-bold text-[#8B1C3F] transition hover:bg-gray-100 shadow-md"
          >
            Contact Support
          </Link>
        </div>

      </div>
    </section>
  )
}