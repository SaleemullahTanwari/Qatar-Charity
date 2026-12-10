import { Link } from 'react-router-dom';
import { Megaphone, TrendingUp, Building2 } from 'lucide-react';

const CorporateSponsorship = () => {
  // Cards ka data
  const cards = [
    {
      icon: <Megaphone size={28} className="text-[#9D2855]" />,
      title: "Sponsorship Opportunities",
      text: "Choose from tailored sponsorship packages that align with your company’s CSR goals while supporting life-changing community initiatives."
    },
    {
      icon: <TrendingUp size={28} className="text-[#9D2855]" />,
      title: "Verified Impact Reports",
      text: "Access transparent, data-driven reports that show the direct results of your contributions, ensuring accountability and trust."
    },
    {
      icon: <Building2 size={28} className="text-[#9D2855]" />,
      title: "Branding Visibility",
      text: "Showcase your impact with recognition opportunities such as “Your company helped build 10 schools” and highlight your role in creating change."
    }
  ];

  return (
    // Main Section with slight bluish-grey background
    <section className="bg-[#F4F7FB] py-16 md:py-24 px-4 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* --- Top Heading Section --- */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#1E293B] mb-6 tracking-tight">
            Corporate Sponsorship
          </h2>
          <p className="text-slate-500 text-base md:text-lg leading-relaxed px-2">
            Partner with us to create long-lasting social impact. Our corporate sponsorship program 
            provides verified reports, branding visibility, and impactful opportunities for companies to give back.
          </p>
        </div>

        {/* --- Cards Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 w-full mb-16">
          {cards.map((card, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl p-8 md:p-10 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] border border-gray-100 flex flex-col items-start text-left transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Icon Circle */}
              <div className="w-14 h-14 rounded-full bg-[#FCE7F0] flex items-center justify-center mb-8">
                {card.icon}
              </div>
              
              {/* Title */}
              <h3 className="text-xl md:text-2xl font-bold text-[#1E293B] mb-4">
                {card.title}
              </h3>
              
              {/* Description */}
              <p className="text-slate-500 text-base leading-relaxed">
                {card.text}
              </p>
            </div>
          ))}
        </div>

        {/* --- Bottom Button --- */}
        <Link to="/contact?topic=partnership" className="inline-flex items-center justify-center rounded-full bg-[#9D2855] px-8 py-3 text-lg font-medium text-white shadow-md transition-colors duration-300 hover:bg-[#822044] hover:shadow-lg md:px-10">
          Become a Corporate Partner
        </Link>

      </div>
    </section>
  );
};

export default CorporateSponsorship;