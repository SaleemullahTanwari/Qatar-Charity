
import React from 'react';
import { ShieldCheck, Zap, Check, BadgeCheck } from 'lucide-react';

export default function TrustedCommunity() {
  return (
    <section className="w-full bg-[#F7F3ED] py-16 md:py-20 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-[1200px] mx-auto">
        
        {/* ================= HEADER SECTION ================= */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#4A3A31] mb-3 tracking-tight">
            Trusted by Qatar's Charitable Community
          </h2>
          <p className="text-[#8B1C3F] text-sm md:text-base font-medium">
            Fully integrated with Sandi for transparent, regulated charitable giving
          </p>
        </div>

        {/* ================= 3 MAIN CARDS ================= */}
        {/* max-w-6xl lagaya hai taake cards ki total width control mein rahe */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 mb-10 max-w-6xl mx-auto">
          
          {/* --- CARD 1: Official Partnerships --- */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex flex-col items-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            <h3 className="text-lg font-semibold text-[#4A3A31] mb-2">Official Partnerships</h3>
            <div className="w-10 h-1 bg-[#8B1C3F] mb-8 rounded-full"></div>
            
            <div className="flex items-center gap-6 mb-2">
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 bg-[#801C3B] rounded-xl flex items-center justify-center text-white font-bold text-xs shadow-sm">
                  RACA
                </div>
                <span className="text-xs font-medium text-[#4A3A31]">Regulatory Body</span>
              </div>
              
              <div className="w-px h-12 bg-gray-200"></div>
              
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 bg-[#4A3A31] rounded-xl flex items-center justify-center text-white font-bold text-xs shadow-sm">
                  SANDI
                </div>
                <span className="text-xs font-medium text-[#4A3A31]">National Platform</span>
              </div>
            </div>
          </div>

          {/* --- CARD 2: Our Impact --- */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex flex-col items-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            <h3 className="text-lg font-semibold text-[#4A3A31] mb-2">Our Impact</h3>
            <div className="w-10 h-1 bg-[#8B1C3F] mb-6 rounded-full"></div>
            
            <div className="grid grid-cols-2 gap-x-6 gap-y-6 w-full text-center">
              <div>
                <p className="text-2xl font-bold text-[#8B1C3F] mb-1">42+</p>
                <p className="text-xs font-medium text-[#4A3A31]">Verified Charities</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#8B1C3F] mb-1">12.4M+</p>
                <p className="text-xs font-medium text-[#4A3A31]">Donations Raised</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#8B1C3F] mb-1">5,241+</p>
                <p className="text-xs font-medium text-[#4A3A31]">Families Helped</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#8B1C3F] mb-1">100%</p>
                <p className="text-xs font-medium text-[#4A3A31]">Compliance</p>
              </div>
            </div>
          </div>

          {/* --- CARD 3: Security & Trust --- */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex flex-col items-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            <h3 className="text-lg font-semibold text-[#4A3A31] mb-2">Security & Trust</h3>
            <div className="w-10 h-1 bg-[#8B1C3F] mb-6 rounded-full"></div>
            
            <div className="grid grid-cols-2 gap-x-4 gap-y-6 w-full">
              <div className="flex flex-col items-center gap-2">
                <div className="w-11 h-11 rounded-full bg-[#FCE7F0] flex items-center justify-center">
                  <ShieldCheck size={20} className="text-[#8B1C3F]" />
                </div>
                <span className="text-xs font-medium text-[#4A3A31]">Secure</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-11 h-11 rounded-full bg-[#FCE7F0] flex items-center justify-center">
                  <BadgeCheck size={20} className="text-[#8B1C3F]" />
                </div>
                <span className="text-xs font-medium text-[#4A3A31]">Verified</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-11 h-11 rounded-full bg-[#FCE7F0] flex items-center justify-center">
                  <Zap size={20} className="text-[#8B1C3F]" />
                </div>
                <span className="text-xs font-medium text-[#4A3A31]">Transparent</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-11 h-11 rounded-full bg-[#FCE7F0] flex items-center justify-center">
                  <Check size={20} className="text-[#8B1C3F]" />
                </div>
                <span className="text-xs font-medium text-[#4A3A31]">Compliant</span>
              </div>
            </div>
          </div>

        </div>

        {/* ================= BOTTOM COMPLIANCE BAR ================= */}
        <div className="border-t border-gray-300/60 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 max-w-6xl mx-auto">
          
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-[#8B1C3F] flex items-center justify-center">
              <Check size={12} className="text-white" strokeWidth={3} />
            </div>
            <p className="text-[#4A3A31] font-medium text-xs md:text-sm">
              100% compliant with Qatari charitable regulations
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-gray-200 shadow-sm">
              <span className="bg-[#4A3A31] text-white text-[9px] font-bold px-1 py-0.5 rounded">SSL</span>
              <span className="text-xs font-medium text-[#4A3A31]">Secure Encryption</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-gray-200 shadow-sm">
              <span className="text-xs font-medium text-[#4A3A31]">Blockchain Verified</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}