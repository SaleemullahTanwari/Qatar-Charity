import { Link } from 'react-router-dom';
import { Megaphone, TrendingUp, Building2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const CorporateSponsorship = () => {
  // Cards ka data
  const { t } = useTranslation()
  const cards = [
    {
      icon: <Megaphone size={28} className="text-[#9D2855]" />,
      key: "sponsorship"
    },
    {
      icon: <TrendingUp size={28} className="text-[#9D2855]" />,
      key: "reports"
    },
    {
      icon: <Building2 size={28} className="text-[#9D2855]" />,
      key: "branding"
    }
  ];

  return (
    // Main Section with slight bluish-grey background
    <section className="bg-[#F4F7FB] py-16 md:py-24 px-4 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* --- Top Heading Section --- */}
        <div className="mx-auto mb-16 max-w-4xl text-center">
          <h2 className="mb-6 text-3xl font-extrabold tracking-tight text-[#1E293B] sm:text-4xl lg:text-5xl">
            {t('donor.sponsorship.title')}
          </h2>
          <p className="text-slate-500 text-base md:text-lg leading-relaxed px-2">
            {t('donor.sponsorship.description')}
          </p>
        </div>

        {/* --- Cards Grid --- */}
        <div className="mb-16 grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {cards.map((card, index) => (
            <div 
              key={index} 
              className="flex flex-col items-start rounded-2xl border border-gray-100 bg-white p-8 text-left shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl lg:p-10"
            >
              {/* Icon Circle */}
              <div className="w-14 h-14 rounded-full bg-[#FCE7F0] flex items-center justify-center mb-8">
                {card.icon}
              </div>
              
              {/* Title */}
              <h3 className="text-xl md:text-2xl font-bold text-[#1E293B] mb-4">
                {t(`donor.sponsorship.cards.${card.key}.title`)}
              </h3>
              
              {/* Description */}
              <p className="text-slate-500 text-base leading-relaxed">
                {t(`donor.sponsorship.cards.${card.key}.description`)}
              </p>
            </div>
          ))}
        </div>

        {/* --- Bottom Button --- */}
        <Link to="/contact?topic=partnership" className="inline-flex items-center justify-center rounded-full bg-[#9D2855] px-8 py-3 text-lg font-medium text-white shadow-md transition-colors duration-300 hover:bg-[#822044] hover:shadow-lg md:px-10">
          {t('donor.sponsorship.button')}
        </Link>

      </div>
    </section>
  );
};

export default CorporateSponsorship;