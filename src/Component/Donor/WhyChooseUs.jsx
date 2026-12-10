import { Link } from 'react-router-dom';
import { RefreshCcw, Globe, Shield, Lock, Heart, ArrowRight, ShieldCheck } from 'lucide-react';

const WhyChooseUs = () => {
  // Data for the 4 cards
  const features = [
    {
      icon: <RefreshCcw size={28} className="text-[#9D2855]" />,
      title: "Transparency",
      description: "Powered by blockchain and real-time tracking for every donation."
    },
    {
      icon: <Globe size={28} className="text-[#9D2855]" />,
      title: "Sandi Integration",
      description: "Ensures no duplication of donations and campaign validation."
    },
    {
      icon: <Shield size={28} className="text-[#9D2855]" />,
      title: "Compliance",
      description: "Fully regulated under RACA guidelines for safe giving."
    },
    {
      icon: <Lock size={28} className="text-[#9D2855]" />,
      title: "Security",
      description: "Advanced SSL encryption, AML monitoring & fraud detection."
    }
  ];

  return (
    // Main Background Container (Light Pinkish)
    <div className="min-h-screen bg-[#FDF7FA] py-16 px-4 md:px-8 flex flex-col items-center font-sans">
      
      {/* --- Top Section: Heading --- */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        
        {/* Small Badge */}
        <div className="inline-flex items-center gap-2 bg-pink-100/60 text-[#9D2855] px-4 py-1.5 rounded-full text-sm font-medium mb-6">
          <ShieldCheck size={16} />
          <span>Trust & Transparency</span>
        </div>

        {/* Main Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
          Why Choose <span className="text-[#9D2855]">Us?</span>
        </h2>

        {/* Subheading */}
        <p className="text-slate-500 text-base md:text-lg leading-relaxed px-4">
          We are committed to building trust by ensuring transparency, compliance, and security in every 
          step of the donation process.
        </p>
      </div>

      {/* --- Middle Section: 4 Cards --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-7xl mb-16">
        {features.map((feature, index) => (
          <div 
            key={index} 
            className="bg-white rounded-2xl p-8 flex flex-col items-center text-center shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-lg transition-shadow duration-300 border border-gray-50"
          >
            {/* Icon Container */}
            <div className="w-16 h-16 rounded-2xl bg-[#FCE7F0] flex items-center justify-center mb-6">
              {feature.icon}
            </div>
            
            {/* Card Title */}
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              {feature.title}
            </h3>
            
            {/* Card Description */}
            <p className="text-slate-500 text-sm leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>

      {/* --- Bottom Section: Call to Action (CTA) Banner --- */}
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-[0_4px_25px_-5px_rgba(0,0,0,0.05)] border border-gray-100 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side: Heart Icon + Text */}
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 rounded-full bg-[#FCE7F0] flex items-center justify-center shrink-0">
            <Heart size={24} className="text-[#9D2855]" fill="#9D2855" />
          </div>
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-1">
              Ready to Make a Difference?
            </h3>
            <p className="text-slate-500 text-sm md:text-base">
              Your donation can change lives today.
            </p>
          </div>
        </div>

        {/* Right Side: Button */}
        <Link to="/contact?topic=donation" className="bg-[#9D2855] hover:bg-[#822044] text-white font-semibold py-3 px-8 rounded-full flex items-center gap-2 transition-colors duration-300 w-full md:w-auto justify-center">
          Donate Now
          <ArrowRight size={18} />
        </Link>
      </div>

    </div>
  );
};

export default WhyChooseUs;