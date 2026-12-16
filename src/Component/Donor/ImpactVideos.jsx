import React from 'react';
import { Video, Play } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const VideoImpact = () => {
  const { t } = useTranslation()
  // 3 Videos ka Data
  const videos = [
    {
      id: 1,
      key: "videoOne",
      thumbnail: "https://images.unsplash.com/photo-1593113589913-469d70c1a831?q=80&w=800&auto=format&fit=crop", // Replace with actual thumbnail
      avatar: "C", // Placeholder for avatar
    },
    {
      id: 2,
      key: "videoTwo",
      thumbnail: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop", // Placeholder for black screen
      avatar: null, 
    },
    {
      id: 3,
      key: "videoThree",
      thumbnail: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop", // Placeholder for colorful background
      avatar: "B",
    }
  ];

  return (
    <section className="bg-[#FCF9FA] py-16 md:py-24 px-4 font-sans flex flex-col items-center">
      
      {/* --- Top Badge --- */}
      <div className="flex items-center gap-2 bg-pink-100/60 px-5 py-2 rounded-full mb-6">
        <Video size={18} className="text-[#9D2855]" />
        <span className="text-[#9D2855] font-medium text-sm md:text-base">{t('donor.impact.badge')}</span>
      </div>

      {/* --- Main Heading --- */}
      <h2 className="mb-4 text-3xl text-center font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:text-5xl">
        {t('donor.impact.title')}
      </h2>

      {/* --- Subheading --- */}
      <p className="mb-14 max-w-2xl text-center text-base text-slate-500 sm:text-lg">
        {t('donor.impact.description')}
      </p>

      {/* --- Video Cards Grid --- */}
      <div className="grid w-full max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video) => (
          <div 
            key={video.id} 
            className="group relative aspect-video rounded-2xl overflow-hidden shadow-lg border border-gray-200 cursor-pointer"
          >
            {/* Background Thumbnail Image */}
            <img 
              src={video.thumbnail} 
              alt={video.title} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Dark Overlay for readability */}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300" />

            {/* Top Info (Avatar & Title) */}
            <div className="absolute top-0 start-0 w-full p-4 flex items-start gap-3 bg-gradient-to-b from-black/80 to-transparent z-10">
              {video.avatar && (
                <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white font-bold text-lg shrink-0">
                  {video.avatar}
                </div>
              )}
              <div className="min-w-0">
                <h3 className="text-white font-bold text-sm md:text-base leading-tight line-clamp-2">
                  {t(`donor.impact.videos.${video.key}.title`)}
                </h3>
                <p className="text-gray-300 text-xs md:text-sm mt-1">
                  {t(`donor.impact.videos.${video.key}.channel`)}
                </p>
              </div>
            </div>

            {/* Center Play Button */}
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <div className="w-16 h-16 bg-[#9D2855] rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                <Play size={28} className="text-white fill-white ml-1" />
              </div>
            </div>

            {/* Bottom Right "Watch on YouTube" (Sirf 1st aur 3rd card ke liye) */}
            {(video.id === 1 || video.id === 3) && (
              <div className="absolute bottom-4 end-4 z-10">
                <div className="bg-black/70 hover:bg-black/90 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors">
                  {t('donor.impact.watchOn')}
                  {/* YouTube SVG Icon */}
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </div>
              </div>
            )}

            {/* Bottom Left "Watch on" (Agar 1st card ke liye exact CBS style chahiye) */}
            {video.id === 1 && (
              <div className="absolute bottom-4 start-4 z-10 flex items-center gap-2 text-white font-semibold text-sm bg-black/50 px-3 py-1.5 rounded backdrop-blur-sm">
                 {t('donor.impact.watchOn')}
                 <span className="flex items-center gap-1 font-bold">
                   <Play size={14} className="fill-white" /> YouTube
                 </span>
              </div>
            )}

          </div>
        ))}
      </div>

    </section>
  );
};

export default VideoImpact;