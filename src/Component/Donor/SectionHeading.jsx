export default function SectionHeading({ icon: Icon, badge, title, highlight, subtitle, light = false }) {
  return (
    <div data-aos="fade-up" className="mx-auto max-w-3xl text-center">
      {badge && (
        <span className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-4 py-2 text-sm font-medium text-brand">
          {Icon && <Icon size={16} />}
          {badge}
        </span>
      )}
      <h2
        className={`${badge ? 'mt-4' : ''} text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl ${
          light ? 'text-white' : 'text-[#111827]'
        }`}
      >
        {title}
        {highlight && (
          <>
            {' '}
            <span className="text-brand">{highlight}</span>
          </>
        )}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? 'text-white/90' : 'text-slate-600'}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}