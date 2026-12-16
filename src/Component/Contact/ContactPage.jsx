import { 
  Send, 
  User, 
  Mail, 
  MapPin, 
  Phone, 
  FileText, 
  MessageCircle, 
  HelpCircle 
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const ContactPage = () => {
  const { t } = useTranslation('contact')
  const [searchParams] = useSearchParams();
  const donationMethod = searchParams.get('method');
  const donationCampaign = searchParams.get('campaign');
  const topic = searchParams.get('topic');
  const donationTopic = topic === 'donation' || Boolean(donationMethod) || Boolean(donationCampaign);
  const defaultSubject = donationCampaign
    ? t('form.donationCampaignSubject', { campaign: donationCampaign })
    : donationMethod
      ? t('form.donationMethodSubject', { method: donationMethod })
      : topic === 'partnership'
        ? t('form.partnershipSubject')
        : donationTopic
          ? t('form.donationSubject')
          : '';

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = formData.get('subject');
    const body = [
      `${t('form.nameLabel')}: ${formData.get('name')}`,
      `${t('form.emailLabel')}: ${formData.get('email')}`,
      `${t('form.topicLabel')}: ${t(`form.topics.${formData.get('topic') || 'other'}`)}`,
      '',
      formData.get('message'),
    ].join('\n');

    window.location.href = `mailto:info@qcharity.org?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="bg-[#FAFAFA] px-4 py-14 font-sans sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="max-w-6xl mx-auto">
        
        {/* --- Top Heading Section --- */}
        <div data-aos="fade-up" data-aos-duration="700" className="mb-10 text-center sm:mb-12 lg:mb-14">
          <h2 className="mb-3 text-3xl font-bold leading-tight tracking-[-0.02em] text-[#0F172A] sm:text-4xl lg:text-[44px]">
            {t('form.title')}
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-500 sm:text-lg">
            {t('form.description')}
          </p>
        </div>

        {/* --- Main Grid Layout --- */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-8">
          
          {/* =========================================
              LEFT COLUMN: CONTACT FORM
          ========================================= */}
          {/* Hover effect added here */}
          <div
            data-aos="fade-up"
            data-aos-duration="700"
            data-aos-delay="80"
            className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
          >
            
            {/* Form Header */}
            <div className="bg-[#8B1C3F] px-5 py-6 text-white sm:px-8 sm:py-7">
              <h3 className="mb-2 flex items-center gap-3 text-xl font-bold leading-tight sm:text-2xl">
                <Send size={24} className="transform -rotate-45" /> 
                {t('form.sendMessageTitle')}
              </h3>
              <p className="text-sm leading-relaxed text-white/80 sm:text-base">
                {t('form.responseNote')}
              </p>
            </div>

            {/* Form Body */}
            <form onSubmit={handleSubmit} className="space-y-4 p-5 sm:space-y-5 sm:p-8">
              
              {/* Full Name */}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none rtl:left-auto rtl:right-0 rtl:pl-0 rtl:pr-4">
                  <User size={20} className="text-slate-400" />
                </div>
                <input 
                  type="text" 
                  placeholder={t('form.namePlaceholder')}
                  aria-label={t('form.nameLabel')}
                  autoComplete="name"
                  name="name"
                  required
                  className="w-full rounded-lg border border-gray-200 bg-white py-3.5 pl-12 pr-4 text-base text-slate-700 placeholder-slate-400 transition-all duration-200 focus:border-[#8B1C3F] focus:outline-none focus:ring-2 focus:ring-[#8B1C3F]/20 rtl:pl-4 rtl:pr-12"
                />
              </div>

              {/* Email Address */}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none rtl:left-auto rtl:right-0 rtl:pl-0 rtl:pr-4">
                  <Mail size={20} className="text-slate-400" />
                </div>
                <input 
                  type="email" 
                  placeholder={t('form.emailPlaceholder')}
                  aria-label={t('form.emailLabel')}
                  autoComplete="email"
                  name="email"
                  required
                  className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-lg text-base text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#8B1C3F]/20 focus:border-[#8B1C3F] transition-colors rtl:pl-4 rtl:pr-12"
                />
              </div>

              {/* Choose a Topic */}
              <div className="relative">
                <select defaultValue={donationTopic ? 'donation' : topic === 'partnership' ? 'partnership' : ''} aria-label={t('form.chooseTopic')} name="topic" className="w-full appearance-none rounded-lg border border-gray-200 bg-white px-4 py-3.5 text-base text-slate-700 transition-all duration-200 focus:border-[#8B1C3F] focus:outline-none focus:ring-2 focus:ring-[#8B1C3F]/20">
                  <option value="" disabled>{t('form.chooseTopic')}</option>
                  <option value="donation">{t('form.topics.donation')}</option>
                  <option value="receipt">{t('form.topics.receipt')}</option>
                  <option value="partnership">{t('form.topics.partnership')}</option>
                  <option value="other">{t('form.topics.other')}</option>
                </select>
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none rtl:right-auto rtl:left-0 rtl:pr-0 rtl:pl-4">
                  <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>

              {/* Subject */}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none rtl:left-auto rtl:right-0 rtl:pl-0 rtl:pr-4">
                  <span className="text-slate-400 font-bold text-lg">H</span>
                </div>
                <input 
                  type="text" 
                  placeholder={t('form.subject')}
                  aria-label={t('form.subject')}
                  name="subject"
                  defaultValue={defaultSubject}
                  required
                  className="w-full rounded-lg border border-gray-200 bg-white py-3.5 pl-12 pr-4 text-base text-slate-700 placeholder-slate-400 transition-all duration-200 focus:border-[#8B1C3F] focus:outline-none focus:ring-2 focus:ring-[#8B1C3F]/20 rtl:pl-4 rtl:pr-12"
                />
              </div>

              {/* Message */}
              <div>
                <textarea 
                  placeholder={t('form.messagePlaceholder')}
                  aria-label={t('form.messageLabel')}
                  name="message"
                  required
                  rows="5"
                  className="w-full resize-none rounded-lg border border-gray-200 bg-white px-4 py-3.5 text-base text-slate-700 placeholder-slate-400 transition-all duration-200 focus:border-[#8B1C3F] focus:outline-none focus:ring-2 focus:ring-[#8B1C3F]/20"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button type="submit" className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#8B1C3F] px-5 py-3.5 font-semibold text-white shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-[#721632] hover:shadow-md active:translate-y-0 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1C3F] focus-visible:ring-offset-2">
                <Send size={20} className="transform -rotate-45" /> 
                {t('form.sendMessage')}
              </button>

            </form>
          </div>


          {/* =========================================
              RIGHT COLUMN: INFO & SUPPORT
          ========================================= */}
          <div className="space-y-6 lg:space-y-8">
            
            {/* --- Card 1: Contact Information --- */}
            {/* Hover effect added here */}
            <div
              data-aos="fade-up"
              data-aos-duration="700"
              data-aos-delay="140"
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl sm:p-8"
            >
              <h3 className="mb-5 flex items-center gap-3 border-b border-gray-100 pb-4 text-xl font-bold text-[#0F172A] sm:text-2xl">
                <MapPin size={26} className="text-[#8B1C3F]" /> 
                {t('form.contactInformation')}
              </h3>

              <div className="space-y-6">
                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center shrink-0">
                    <Mail size={20} className="text-[#8B1C3F]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0F172A]">{t('form.emailLabel')}</h4>
                    <a href="mailto:info@qcharity.org" dir="ltr" className="break-all text-slate-600 transition-colors duration-200 hover:text-[#8B1C3F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1C3F]/40">info@qcharity.org</a>
                    <p className="text-slate-400 text-sm mt-1">{t('form.replyWithin')}</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center shrink-0">
                    <Phone size={20} className="text-[#8B1C3F]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0F172A]">{t('form.phone')}</h4>
                    <a href="tel:+97444944444" className="text-slate-600 transition-colors duration-200 hover:text-[#8B1C3F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1C3F]/40">+974 4494 4444</a>
                    <p className="text-slate-400 text-sm mt-1">{t('form.whatsappHours')}</p>
                  </div>
                </div>

                {/* Office */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center shrink-0">
                    <MapPin size={20} className="text-[#8B1C3F]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0F172A]">{t('form.office')}</h4>
                    <p className="text-slate-600">{t('form.officeAddress')}</p>
                    <p className="text-slate-400 text-sm mt-1">{t('form.appointment')}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* --- Card 2: Quick Support --- */}
            {/* Hover effect added here */}
            <div
              data-aos="fade-up"
              data-aos-duration="700"
              data-aos-delay="220"
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl sm:p-8"
            >
              <h3 className="mb-5 flex items-center gap-3 border-b border-gray-100 pb-4 text-xl font-bold text-[#0F172A] sm:text-2xl">
                <HelpCircle size={26} className="text-[#8B1C3F]" /> 
                {t('form.quickSupport')}
              </h3>

              <div className="space-y-4">
                {/* Item 1 */}
                <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer">
                  <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center shrink-0">
                    <FileText size={20} className="text-[#8B1C3F]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0F172A]">{t('form.receiptsTitle')}</h4>
                    <p className="text-slate-500 text-sm">{t('form.receiptsDescription')}</p>
                  </div>
                </div>

                {/* Item 2 */}
                <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer">
                  <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center shrink-0">
                    <MessageCircle size={20} className="text-[#8B1C3F]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0F172A]">{t('form.historyTitle')}</h4>
                    <p className="text-slate-500 text-sm">{t('form.historyDescription')}</p>
                  </div>
                </div>

                {/* Item 3 */}
                <div className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer">
                  <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center shrink-0">
                    <HelpCircle size={20} className="text-[#8B1C3F]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-[#0F172A]">{t('form.faqTitle')}</h4>
                    <p className="text-slate-500 text-sm">{t('form.faqDescription')}</p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactPage;