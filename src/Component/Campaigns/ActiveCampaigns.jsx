import { useEffect, useRef, useState } from 'react'
import { LuTarget } from 'react-icons/lu'
import { FaCircleCheck, FaCalendarDays } from 'react-icons/fa6'

const campaigns = [
  {
    title: 'Medical Aid for Children',
    tag: 'Health',
    desc: 'Providing medical assistance to underprivileged children in rural areas.',
    goal: 100000,
    raised: 65000,
    start: '4/30/2023',
    end: '12/30/2023',
    image: '	https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Education for All',
    tag: 'Education',
    desc: 'Building schools and providing educational materials for children in need.',
    goal: 100000,
    raised: 42000,
    start: '6/14/2023',
    end: '11/29/2023',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Flood Relief Fund',
    tag: 'Relief',
    desc: 'Helping communities affected by recent floods with essential supplies and rebuilding efforts.',
    goal: 200000,
    raised: 176000,
    start: '6/30/2023',
    end: '10/30/2023',
    image: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Clean Water for Villages',
    tag: 'Water',
    desc: 'Installing clean water wells and filtration systems for villages without safe drinking water.',
    goal: 150000,
    raised: 118500,
    start: '3/15/2023',
    end: '11/15/2023',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Food Aid for Families',
    tag: 'Food',
    desc: 'Delivering monthly food packages to families struggling to meet their basic needs.',
    goal: 80000,
    raised: 31200,
    start: '5/1/2023',
    end: '12/20/2023',
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Orphan Care Program',
    tag: 'Care',
    desc: 'Providing shelter, education and healthcare to orphans so they can build a better future.',
    goal: 120000,
    raised: 108000,
    start: '2/10/2023',
    end: '10/10/2023',
    image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1200&q=80 ',
  },
]

const qar = (n) => `QAR ${n.toLocaleString('en-US')}`

// Scroll karne par line 0 se pct tak bharti hai (sirf ek baar)
function ProgressBar({ pct, delay = 0 }) {
  const ref = useRef(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true)
          observer.disconnect()
        }
      },
      { threshold: 0.4 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="h-2.5 overflow-hidden rounded-full bg-slate-200">
      <div
        className="h-full rounded-full bg-gradient-to-r from-[#762638] to-[#b04a50] transition-[width] duration-[1600ms] ease-out motion-reduce:transition-none"
        style={{ width: show ? `${pct}%` : '0%', transitionDelay: `${delay}ms` }}
      />
    </div>
  )
}

export default function ActiveCampaigns() {
  return (
    <section className="section bg-[#f3eeea]">
      <div className="wrap">
        <h2 data-aos="fade-up" className="text-center text-3xl font-bold text-[#4a3328] sm:text-4xl">
          Active Campaigns
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {campaigns.map((c, i) => {
            const pct = ((c.raised / c.goal) * 100).toFixed(1)
            return (
              <div key={c.title} data-aos="fade-up" data-aos-delay={(i % 3) * 120} className="h-full">
              <article
                className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Image */}
                <div className="relative h-52 bg-gradient-to-br from-[#b98a86] to-[#7a2e35]">
                  <img
                    src={c.image}
                    alt={c.title}
                    loading="lazy"
                    onError={(e) => (e.currentTarget.style.display = 'none')}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute right-3 top-3 rounded-full bg-[#762638] px-3.5 py-1 text-xs font-semibold text-white">
                    {c.tag}
                  </span>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold text-[#762638]">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.desc}</p>

                  <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                    <li className="flex items-center gap-3">
                      <LuTarget className="shrink-0 text-[#762638]" size={18} />
                      Goal: {qar(c.goal)}
                    </li>
                    <li className="flex items-center gap-3">
                      <FaCircleCheck className="shrink-0 text-green-600" size={17} />
                      Raised: {qar(c.raised)}
                    </li>
                    <li className="flex items-center gap-3">
                      <FaCalendarDays className="shrink-0 text-[#762638]" size={16} />
                      {c.start} → {c.end}
                    </li>
                  </ul>

                  <div className="mt-auto pt-6">
                    <ProgressBar pct={pct} delay={(i % 3) * 200} />
                    <p className="mt-2 text-right text-sm text-slate-600">{pct}% funded</p>
                  </div>
                </div>
              </article>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}