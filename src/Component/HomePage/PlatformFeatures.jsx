import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiBarChart2, FiRepeat, FiSmartphone, FiFileText, FiCreditCard } from 'react-icons/fi'
import { LuShieldCheck } from 'react-icons/lu'

const stats = [
  ['2.5M+', 'Donations Processed', '+15% this month'],
  ['150+', 'Charities Registered', 'Across Qatar'],
  ['98%', 'Donor Satisfaction', 'Based on 500+ reviews'],
  ['100%', 'Regulatory Compliance', 'Zero violations'],
]

const tabs = ['All Features', 'Transparency', 'Security & Compliance', 'Sandi Integration', 'Management', 'Accessibility']

const features = [
  [FiBarChart2, 'Real-time Tracking', 'Follow your donation from start to finish with complete transparency.', 'Transparency'],
  [FiRepeat, 'Sandi Integration', "Seamless coordination with Qatar's national assistance platform to prevent duplication.", 'Sandi Integration'],
  [LuShieldCheck, 'Blockchain Security', 'Tamper-proof records of all transactions ensuring complete transparency.', 'Security & Compliance'],
  [FiSmartphone, 'Multi-platform Access', 'Web and mobile apps available in both Arabic and English.', 'Accessibility'],
  [LuShieldCheck, 'AML & Fraud Detection', 'Advanced algorithms to detect and prevent suspicious activities.', 'Security & Compliance'],
  [FiFileText, 'Automated Reporting', 'Generate compliance and financial reports with a single click.', 'Management'],
  [FiBarChart2, 'KPI Dashboards', 'Monitor performance metrics for charities and campaigns.', 'Management'],
  [FiCreditCard, 'Multi-payment Options', 'Credit cards, bank transfers, QR codes, and digital wallets.', 'Accessibility'],
]

const users = [
  ['Ahmed Al-Thani', 'Regular Donor', 'As a donor, I can now see exactly where my contribution goes, which makes me more confident in giving.'],
  ['Fatima Al-Attiyah', 'Charity Administrator', 'The Sandi integration has eliminated duplicate aid distribution, making our operations much more efficient.'],
  ['Khalid Al-Suleiti', 'RACA Official', 'The compliance tools give us complete oversight while reducing our administrative workload significantly.'],
]

export default function PlatformFeatures() {
  const [tab, setTab] = useState('All Features')
  const shown = features.filter((f) => tab === 'All Features' || f[3] === tab)

  return (
    <section className="section bg-gradient-to-br from-[#eddcdc] via-[#f4eded] to-[#fbf7f7]">
      <div className="wrap">
        {/* Heading */}
        <div data-aos="fade-up" className="text-center">
          <span className="inline-block rounded-full bg-[#e3c9d0] px-5 py-2 text-sm font-medium text-brand">
            Qatar's Premier Charity Platform
          </span>
          <h2 className="mt-5 text-3xl font-bold text-[#1e293b] sm:text-4xl lg:text-5xl">
            Transforming Charitable Giving in Qatar
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            A comprehensive digital platform integrating with Sandi to bring transparency,
            efficiency, and trust to charitable donations across Qatar.
          </p>
        </div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {stats.map(([value, label, sub], i) => (
            <div key={label} data-aos="zoom-in" data-aos-delay={i * 100} className="rounded-xl bg-white p-5 text-center shadow-sm ring-1 ring-black/5">
              <p className="text-3xl font-bold text-brand">{value}</p>
              <p className="mt-1 text-sm font-semibold text-[#1e293b]">{label}</p>
              <p className="mt-1 text-xs text-slate-500">{sub}</p>
            </div>
          ))}
        </div>

        {/* Features */}
        <div data-aos="fade-up" className="mt-16 text-center sm:mt-20">
          <h3 className="text-2xl font-bold text-[#1e293b] sm:text-3xl">Platform Features</h3>
          <p className="mt-2 text-base text-slate-600">
            Advanced capabilities designed for all stakeholders in the charitable ecosystem
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {tabs.map((t) => (
            <button
              type="button"
              key={t}
              aria-pressed={tab === t}
              onClick={() => setTab(t)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                tab === t
                  ? 'border-brand bg-brand text-white'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-brand hover:text-brand'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div data-aos="fade-up" className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map(([Icon, title, desc]) => (
            <div
              key={title}
              className="rounded-xl bg-white p-6 text-center shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <Icon size={22} />
              </span>
              <h4 className="mt-4 text-base font-bold text-[#1e293b]">{title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div data-aos="fade-up" className="mt-16 text-center sm:mt-20">
          <h3 className="text-2xl font-bold text-[#1e293b] sm:text-3xl">What Our Users Say</h3>
          <p className="mt-2 text-base text-slate-600">
            Hear from stakeholders across the charitable ecosystem
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {users.map(([name, role, quote], i) => (
            <div key={name} data-aos="fade-up" data-aos-delay={i * 120} className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#c4295d] to-brand text-lg font-bold text-white">
                  {name[0]}
                </span>
                <div>
                  <p className="text-sm font-bold text-[#1e293b]">{name}</p>
                  <p className="text-xs text-slate-500">{role}</p>
                </div>
              </div>
              <p className="mt-4 text-sm italic leading-relaxed text-slate-600">"{quote}"</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div data-aos="fade-up" className="mt-16 text-center sm:mt-20">
          <h3 className="text-xl font-bold text-[#1e293b] sm:text-2xl">
            Join Qatar's Trusted Charity Platform
          </h3>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="rounded-lg bg-brand px-6 py-3 text-base font-semibold text-white transition hover:bg-[#a01848]"
            >
              Register Your Charity
            </Link>
            <Link
              to="/donate"
              className="rounded-lg border-2 border-brand bg-white px-6 py-3 text-base font-semibold text-brand transition hover:bg-brand-soft"
            >
              Make a Donation
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}