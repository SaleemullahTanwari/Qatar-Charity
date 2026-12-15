import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const ContactHero = () => {
  const { t } = useTranslation('contact')

  return (
    <section className="relative isolate flex min-h-[580px] w-full items-center justify-center overflow-hidden px-4 pb-16 pt-28 sm:min-h-[620px] sm:pt-32 sm:pb-20 lg:min-h-[680px] lg:py-32">
      
      {/* 1. BACKGROUND IMAGE */}
      <div 
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{ 
          // Aap yahan apni local image ka path bhi laga sakte hain, jaise: '/images/contact-hero.jpg'
          backgroundImage: `url('https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop')` 
        }}
      />

      {/* 2. DARK OVERLAY (Image ko thora dark kiya hai taake white text pop ho) */}
      <div className="absolute inset-0 -z-10 bg-[#2D141A]/80 mix-blend-multiply" />

      {/* 3. DECORATIVE CIRCLES (Sides par halke circles) */}
      <div className="absolute top-12 left-10 md:left-24 w-48 h-48 border border-white/10 rounded-full -z-10"></div>
      <div className="absolute bottom-16 right-10 md:right-32 w-64 h-64 border border-white/10 rounded-full -z-10"></div>

      {/* 4. MAIN CONTENT CONTAINER */}
      <div className="relative z-10 mx-auto mt-0 flex max-w-5xl flex-col items-center text-center">
        
        {/* Main Heading */}
        <h1
          data-aos="fade-up"
          data-aos-duration="700"
          className="mb-5 max-w-4xl text-balance text-3xl font-bold leading-[1.12] tracking-[-0.025em] text-white drop-shadow-md min-[400px]:text-4xl sm:mb-6 sm:text-5xl sm:leading-[1.08] lg:text-6xl"
        >
          {t('hero.title')}
        </h1>

        {/* Decorative Maroon Line */}
        <div
          data-aos="fade-up"
          data-aos-delay="80"
          data-aos-duration="600"
          className="mb-7 h-1 w-16 rounded-full bg-[#9D2855] sm:mb-8 sm:w-20"
        />

        {/* Subheading / Paragraph */}
        <p
          data-aos="fade-up"
          data-aos-delay="140"
          data-aos-duration="700"
          className="mb-8 max-w-3xl text-base leading-relaxed text-white/90 sm:mb-10 sm:text-lg sm:leading-relaxed lg:text-xl"
        >
          {t('hero.description')} <span className="mt-2 inline-block rounded-md bg-[#9D2855]/80 px-3 py-1 font-semibold text-white sm:mt-0">{t('hero.responseTime')}</span>.
        </p>

        {/* Buttons Container */}
        <div
          data-aos="fade-up"
          data-aos-delay="220"
          data-aos-duration="700"
          className="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-4"
        >
          
          {/* Button 1: View Campaigns */}
          <Link 
            to="/campaigns" 
            className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#801c3d] to-[#9D2855] px-8 py-3 text-base font-semibold text-white shadow-lg transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-xl hover:brightness-110 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#2D141A] sm:w-auto"
          >
            {t('hero.viewCampaigns')}
          </Link>

          {/* Button 2: Get Started (Outline) */}
          <Link 
            to="/signup" 
            className="inline-flex min-h-12 w-full items-center justify-center rounded-xl border-2 border-white bg-transparent px-8 py-3 text-base font-semibold text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white hover:text-[#9D2855] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#2D141A] sm:w-auto"
          >
            {t('hero.getStarted')}
          </Link>

        </div>
      </div>
    </section>
  );
};

export default ContactHero;