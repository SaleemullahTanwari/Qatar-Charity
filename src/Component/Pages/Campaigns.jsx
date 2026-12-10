import CampaignHero from '../Campaigns/CampaignHero'
import DonationSteps from '../Campaigns/DonationSteps'
import AboutCause from '../Campaigns/AboutCause'
import ActiveCampaigns from '../Campaigns/ActiveCampaigns'
import Testimonials from '../Campaigns/Testimonials'
import CallToAction from '../Campaigns/CallToAction'

export default function Campaigns() {
  return (
    <>
      <CampaignHero />
      <DonationSteps />
      <AboutCause />
      <ActiveCampaigns />
      <Testimonials />
      <CallToAction />
    </>
  )
}
