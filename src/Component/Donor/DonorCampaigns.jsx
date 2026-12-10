import { Link } from 'react-router-dom';

// 6 Campaigns ka Data (Aap apni marzi se images aur text change kar sakte hain)
const campaignsData = [
  {
    id: 1,
    title: "Education for All",
    description: "Help underprivileged children get access to quality education.",
    image: "https://images.unsplash.com/photo-1652858672796-960164bd632b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGNoYXJpdHl8ZW58MHx8MHx8fDA%3D", // Education image
    raised: 4500,
    target: 10000,
  },
  {
    id: 2,
    title: "Clean Water Project",
    description: "Providing clean and safe drinking water in rural areas.",
    image: "https://media.istockphoto.com/id/2171791945/photo/portrait-of-volunteers-during-donation-event-outdoors.webp?a=1&b=1&s=612x612&w=0&k=20&c=-dyAwuIFN4m8m4YxI-uTb7R29RqPn3aEndhTv4sBH_0=", // Water image
    raised: 5200,
    target: 8000,
  },
  {
    id: 3,
    title: "Medical Aid",
    description: "Support critical medical treatments for those in need.",
    image: "https://images.unsplash.com/photo-1593113616828-6f22bca04804?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Medical image
    raised: 9800,
    target: 15000,
  },
  {
    id: 4,
    title: "Food for Hungry",
    description: "Providing nutritious meals to families facing food insecurity.",
    image: "https://images.unsplash.com/photo-1593113616828-6f22bca04804?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Food image
    raised: 3000,
    target: 6000,
  },
  {
    id: 5,
    title: "Shelter for Homeless",
    description: "Building safe shelters and homes for the homeless community.",
    image: "https://media.istockphoto.com/id/2171791945/photo/portrait-of-volunteers-during-donation-event-outdoors.webp?a=1&b=1&s=612x612&w=0&k=20&c=-dyAwuIFN4m8m4YxI-uTb7R29RqPn3aEndhTv4sBH_0=  ", // Shelter image
    raised: 12000,
    target: 20000,
  },
  {
    id: 6,
    title: "Disaster Relief",
    description: "Emergency response and relief for natural disaster victims.",
    image: "https://images.unsplash.com/photo-1643321613219-6d50e1372c0a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGNoYXJpdHl8ZW58MHx8MHx8fDA%3D", // Disaster image
    raised: 7500,
    target: 25000,
  }
];

const ActiveCampaigns = () => {
  return (
    <section className="bg-[#FAFAFA] py-16 md:py-24 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* --- Section Heading --- */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Active Campaigns
          </h2>
        </div>

        {/* --- Cards Grid (3 columns on Desktop, 2 on Tablet, 1 on Mobile) --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Map Loop for 6 Cards */}
          {campaignsData.map((campaign) => {
            // Progress percentage calculate karna
            const progressPercent = Math.min((campaign.raised / campaign.target) * 100, 100);

            return (
              <div 
                key={campaign.id} 
                className="bg-white rounded-2xl overflow-hidden shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                
                {/* 1. Image */}
                <div className="h-52 w-full overflow-hidden">
                  <img 
                    src={campaign.image} 
                    alt={campaign.title} 
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Card Content */}
                <div className="p-6 md:p-8 flex flex-col flex-grow">
                  
                  {/* 2. Title */}
                  <h3 className="text-xl md:text-2xl font-bold text-[#0F172A] mb-3">
                    {campaign.title}
                  </h3>
                  
                  {/* 3. Description */}
                  <p className="text-slate-500 text-sm md:text-base leading-relaxed mb-6">
                    {campaign.description}
                  </p>
                  
                  {/* 4. Raised & Target */}
                  <div className="flex justify-between items-center text-sm font-medium text-[#334155] mb-2">
                    <span>Raised: ${campaign.raised.toLocaleString()}</span>
                    <span>Target: ${campaign.target.toLocaleString()}</span>
                  </div>

                  {/* 5. Progress Bar */}
                  <div className="w-full bg-gray-200 rounded-full h-2.5 mb-8">
                    <div 
                      className="bg-[#16A34A] h-2.5 rounded-full" 
                      style={{ width: `${progressPercent}%` }}
                    ></div>
                  </div>

                  {/* 6. Donate Button (mt-auto pushes it to bottom) */}
                  <div className="mt-auto">
                    <Link to={`/donate?campaign=${encodeURIComponent(campaign.title)}`} className="block w-full rounded-lg bg-[#9D2855] py-3 text-center font-semibold text-white transition-colors duration-300 hover:bg-[#822044]">
                      Donate Now
                    </Link>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default ActiveCampaigns;