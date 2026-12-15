import React, { useState } from 'react';
import { MapPin, Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const VisitOffice = () => {
  const { t } = useTranslation('contact')
  // Map load hone ki state (Loader ke liye)
  const [isMapLoading, setIsMapLoading] = useState(true);
  const [copyStatus, setCopyStatus] = useState('');
  const officeAddress = t('form.officeAddress');

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(officeAddress);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('copyFailed');
    }
  };

  return (
    <section className="flex flex-col items-center bg-[#FAFAFA] px-4 py-14 font-sans sm:py-16 lg:py-20">
      <div className="max-w-[1400px] w-full mx-auto">
        
        {/* --- Top Heading --- */}
        <div data-aos="fade-up" data-aos-duration="700" className="mb-8 text-center sm:mb-10 lg:mb-12">
          <h2 className="mb-3 text-3xl font-bold leading-tight tracking-[-0.02em] text-[#0F172A] sm:text-4xl lg:text-[44px]">
            {t('office.title')}
          </h2>
          <p className="mx-auto max-w-3xl text-base leading-relaxed text-slate-500 sm:text-lg">
            {t('office.description')}
          </p>
        </div>

        {/* --- Map Container --- */}
        <div
          data-aos="fade-up"
          data-aos-duration="700"
          data-aos-delay="100"
          className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:shadow-xl"
        >
          
          {/* Map Area (Relative for Loader) */}
          <div className="relative h-[340px] w-full bg-slate-100 sm:h-[430px] md:h-[500px] lg:h-[550px]">
            
            {/* 1. LOADER (Jab tak map load na ho tab tak show hoga) */}
            {isMapLoading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-50 z-10">
                <Loader2 size={40} className="text-[#8B1C3F] animate-spin mb-4" />
                <p className="text-slate-500 font-medium animate-pulse">{t('office.loadingMap')}</p>
              </div>
            )}

            {/* 2. GOOGLE MAP IFRAME */}
            <iframe
              title={t('office.mapTitle')}
              src="https://maps.google.com/maps?q=West%20Bay%2C%20Doha%2C%20Qatar&output=embed"
              className="w-full h-full border-0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              onLoad={() => setIsMapLoading(false)} // Jab iframe load ho jaye toh loader hata do
            ></iframe>
          </div>

          {/* --- Bottom Info Bar --- */}
          <div className="flex flex-col items-start justify-between gap-6 border-t border-gray-100 bg-white p-5 sm:p-6 md:flex-row md:items-center lg:p-8">
            
            {/* Left: Address Info */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center shrink-0">
                <MapPin size={24} className="text-[#8B1C3F]" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-1">{t('office.headquarters')}</h3>
                <p className="text-slate-600">{t('office.addressLineOne')}</p>
                <p className="text-slate-600">{t('office.addressLineTwo')}</p>
              </div>
            </div>

            {/* Right: Action Buttons */}
            <div className="flex w-full flex-col gap-3 md:w-auto">
              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=West%20Bay%2C%20Diplomatic%20Area%2C%20Doha%2C%20Qatar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#8B1C3F] px-6 py-3 text-center font-semibold text-white shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#721632] hover:shadow-md active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1C3F] focus-visible:ring-offset-2"
                >
                  {t('office.directions')}
                </a>
                <button
                  type="button"
                  onClick={copyAddress}
                  className="flex min-h-12 items-center justify-center gap-2 rounded-lg border-2 border-[#8B1C3F] bg-white px-6 py-3 font-semibold text-[#8B1C3F] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-pink-50 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1C3F] focus-visible:ring-offset-2"
                >
                  {t('office.copyAddress')}
                </button>
              </div>
              {copyStatus && (
                <p aria-live="polite" className="text-sm text-slate-600">
                  {t(`office.${copyStatus}`)}
                </p>
              )}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default VisitOffice;