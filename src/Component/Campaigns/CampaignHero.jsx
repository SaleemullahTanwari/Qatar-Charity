
import { FaHandshake } from 'react-icons/fa6'

export default function CampaignHero() {
  return (
    <section
      className="relative flex min-h-[490px] items-center justify-center bg-[#5a1232] bg-cover bg-center sm:min-h-[570px] lg:min-h-[630px]"
      style={{
        backgroundImage:
          "url('https://qatar-charity-one.vercel.app/images/camphero.avif')",
      }}
    >
      <div className="absolute inset-0 bg-[#7b1e4a]/80" />

      <div className="wrap relative z-10 flex flex-col items-center py-16 text-center text-white">
        <FaHandshake data-aos="zoom-in" className="mb-5 text-5xl md:text-6xl" />
        <h1 data-aos="fade-up" data-aos-delay="100" className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
          Start Your Charity Campaign
        </h1>
        <p data-aos="fade-up" data-aos-delay="200" className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
          Share your story, raise awareness, and inspire people to make a difference
          through collective support.
        </p>
      </div>
    </section>
  )
}