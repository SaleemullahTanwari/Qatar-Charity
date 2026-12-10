import { Link } from 'react-router-dom';
import { HandHeart, CheckCircle2 } from 'lucide-react';

// Campaigns ka Data
const campaigns = [
  {
    id: 1,
    charity: 'Qatar Red Crescent',
    title: 'Medical Support for Families',
    description: 'Provide essential medical care and medication for low-income families across Qatar',
    image: 'https://media.gettyimages.com/id/2120554524/photo/hospital-holding-hands-and-kid-in-bed-with-love-support-and-care-in-clinic-after-surgery.jpg?s=612x612&w=0&k=20&c=VSnDhLLZI1j4UdxTbGlyZOzMGCSo3w2Yj1CvaJsLmUA=', // Medical image
    tag: 'Health',
    tagColor: 'bg-[#FCE7F0] text-[#8B1C3F]',
    fundedPercent: 60,
    raised: '450,000',
    goal: '750,000',
  },
  {
    id: 2,
    charity: 'Education Above All',
    title: 'Digital Learning for Students',
    description: 'Supply tablets and internet access for students in need to continue their education',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80', // Education image
    tag: 'Education',
    tagColor: 'bg-[#E0E7FF] text-[#3730A3]',
    fundedPercent: 57,
    raised: '285,000',
    goal: '500,000',
  },
  {
    id: 3,
    charity: 'Qatar Charity',
    title: 'Winter Aid Package Distribution',
    description: 'Provide warm clothing, blankets and heating equipment for families during winter months',
    image: 'https://media.gettyimages.com/id/530930529/photo/little-girl-trying-on-coat-at-winter-clothing-donation-drive.jpg?s=612x612&w=0&k=20&c=bFskyDKmdlt2JLs7uZ6m2rss4VZRkijhdkUs_CFVn-s=', // Winter/Relief image
    tag: 'Relief',
    tagColor: 'bg-[#FEF3C7] text-[#92400E]',
    fundedPercent: 78,
    raised: '620,000',
    goal: '800,000',
  },
];

export default function CampaignsSection() {
  return (
    <section className="w-full bg-[#FAFAFA] py-16 md:py-24 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-[1200px] mx-auto">
        
        {/* ================= HEADER SECTION ================= */}
        <div className="text-center mb-12">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#FCE7F0] px-4 py-2 rounded-full mb-6">
            <HandHeart size={18} className="text-[#8B1C3F]" />
            <span className="text-[#8B1C3F] font-semibold text-sm">Verified Campaigns</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#4A3A31] mb-4 tracking-tight">
            Make a Difference Today
          </h2>

          {/* Subheading */}
          <p className="text-slate-500 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Support RACA-approved campaigns from trusted charities in Qatar. All campaigns are integrated with Sandi for transparent impact.
          </p>
        </div>

        {/* ================= CAMPAIGNS GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {campaigns.map((campaign) => (
            <div 
              key={campaign.id} 
              className="bg-[#FFF8F9] rounded-2xl overflow-hidden shadow-[0_2px_15px_-3px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              
              {/* --- Image & Tags --- */}
              <div className="relative h-48 w-full overflow-hidden">
                <img 
                  src={campaign.image} 
                  alt={campaign.title} 
                  className="w-full h-full object-cover"
                />
                
                {/* Category Tag */}
                <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold ${campaign.tagColor}`}>
                  {campaign.tag}
                </div>

                {/* Verified Check Icon */}
                <div className="absolute top-4 right-4 bg-white rounded-full p-1 shadow-sm">
                  <CheckCircle2 size={20} className="text-[#8B1C3F] fill-[#8B1C3F]" />
                </div>
              </div>

              {/* --- Content Body --- */}
              <div className="p-6 flex flex-col flex-grow">
                
                {/* Charity Name */}
                <p className="text-xs font-semibold text-slate-500 mb-1 uppercase tracking-wider">
                  {campaign.charity}
                </p>

                {/* Title */}
                <h3 className="text-lg font-bold text-[#4A3A31] mb-2 leading-snug">
                  {campaign.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-500 leading-relaxed mb-6 flex-grow">
                  {campaign.description}
                </p>

                {/* Progress Bar Section */}
                <div className="mt-auto">
                  <div className="flex items-center justify-between text-xs font-bold text-[#4A3A31] mb-1.5">
                    <span>{campaign.fundedPercent}% funded</span>
                    <span>QAR {campaign.raised}</span>
                  </div>
                  
                  {/* Progress Bar Background */}
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-2 overflow-hidden">
                    {/* Progress Bar Fill */}
                    <div 
                      className="bg-[#8B1C3F] h-2 rounded-full" 
                      style={{ width: `${campaign.fundedPercent}%` }}
                    ></div>
                  </div>

                  {/* Raised / Goal text */}
                  <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 mb-6">
                    <span>Raised</span>
                    <span>Goal: QAR {campaign.goal}</span>
                  </div>
                </div>

                {/* Donate Button */}
                <Link to={`/donate?campaign=${encodeURIComponent(campaign.title)}`} className="mb-4 block w-full rounded-lg bg-[#8B1C3F] py-3 text-center font-semibold text-white transition-colors duration-300 hover:bg-[#721632]">
                  Donate Now
                </Link>

                {/* Bottom Sandi Text */}
                <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 font-medium">
                  <CheckCircle2 size={14} className="text-[#8B1C3F]/60" />
                  <span>Integrated with Sandi to prevent duplication</span>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* ================= BOTTOM CTA ================= */}
        <div className="flex flex-col items-center justify-center mt-8">
          <Link 
            to="/campaigns" 
            className="px-8 py-3.5 rounded-lg border-2 border-[#8B1C3F] text-[#8B1C3F] font-bold hover:bg-[#8B1C3F] hover:text-white transition-colors duration-300"
          >
            View All Campaigns
          </Link>
          <p className="mt-4 text-sm text-slate-500 font-medium">
            All campaigns are RACA-approved and Sandi-integrated
          </p>
        </div>

      </div>
    </section>
  );
}