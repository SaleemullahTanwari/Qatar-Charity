import HeroSlider from '../HomePage/HeroSlider'
import TrustImpact from '../HomePage/TrustImpact'
import DonationProcess from '../HomePage/DonationProcess'
import Stakeholders from '../HomePage/Stakeholders'
import PlatformFeatures from '../HomePage/PlatformFeatures'
import Faq from '../HomePage/Faq'
import CampaignsSection from '../HomePage/CampaignsSection'

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <TrustImpact />
      <DonationProcess />
      <CampaignsSection/>
    
      <Stakeholders />
      <PlatformFeatures />
      <Faq />
    </>
  )
}
