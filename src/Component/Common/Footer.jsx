import { Link } from 'react-router-dom'
import { LuUsers } from 'react-icons/lu'

const quick = [
  ['Home', '/'],
  ['About Us', '/about'],
  ['Our Campaigns', '/campaigns'],
  ['Donor', '/donor'],
  ['Contact', '/contact'],
]
const resources = [
  { name: 'FAQ', path: '/#faq' },
  { name: 'Blog & News' },
  { name: 'Documentation' },
  { name: 'Support Center', path: '/contact' },
  { name: 'Community' },
]

const heading = 'text-base font-semibold text-white'
const list = 'mt-5 space-y-3 text-sm'
const linkCls = 'text-slate-400 transition hover:text-white'

export default function Footer() {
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
            <span className="text-xl font-bold text-white">Qatar Charity</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Connecting generosity with need through transparency and technology. Making
            charitable giving more impactful in Qatar and beyond.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className={heading}>Quick Links</h4>
          <ul className={list}>
            {quick.map(([name, path]) => (
              <li key={name}>
                <Link to={path} className={linkCls}>
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className={heading}>Resources</h4>
          <ul className={list}>
            {resources.map(({ name, path }) => (
              <li key={name}>
                {path ? (
                  <Link to={path} className={linkCls}>
                    {name}
                  </Link>
                ) : (
                  <span>{name}</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className={heading}>Contact Us</h4>
          <div className="mt-5 space-y-3 text-sm leading-relaxed">
            <p>
              Doha, Qatar
              <br />
              West Bay, Diplomatic Area
            </p>
            <p><a href="tel:+97444944444" className={linkCls}>+974 4494 4444</a></p>
            <p><a href="mailto:info@qcharity.org" className={linkCls}>info@qcharity.org</a></p>
          </div>
        </div>
      </div>

      {/* ===== Newsletter ===== */}
      <div className="border-t border-white/10">
        <div className="wrap grid items-center gap-6 py-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <h4 className="text-lg font-semibold text-white">
              Stay Updated with Our Initiatives
            </h4>
            <p className="mt-2 max-w-md text-sm leading-relaxed">
              Subscribe to our newsletter to receive updates on our campaigns, impact stories,
              and ways to help.
            </p>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              placeholder="Your email address"
              aria-label="Email address"
              required
              className="h-12 w-full rounded-lg border border-white/10 bg-[#2d3a52] px-4 text-sm text-white placeholder-slate-400 outline-none transition focus:border-pink-400"
            />
            <button type="submit" className="h-12 shrink-0 rounded-lg bg-gradient-to-r from-[#8b1538] to-[#b02a5a] px-7 text-sm font-semibold text-white transition hover:brightness-110">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* ===== Bottom bar ===== */}
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-3 py-6 text-sm md:flex-row md:items-center md:justify-between">
          <p>© 2026 Qatar Charity Platform. All rights reserved.</p>
          <div className="flex flex-wrap gap-6">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Cookie Policy</span>
          </div>
        </div>
      </div>
    </footer>
  )
}