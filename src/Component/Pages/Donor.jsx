
import DonorHero from '../Donor/DonorHero'
import CorporateSponsorship from '../Donor/CorporateSponsorship'
import PaymentMethods from '../Donor/PaymentMethods'
import DonorCampaigns from '../Donor/DonorCampaigns'
import DonationJourney from '../Donor/DonationJourney'
import ImpactVideos from '../Donor/ImpactVideos'
import WhyChooseUs from '../Donor/WhyChooseUs'

export default function Donor() {
  return (
    <>
      <DonorHero />
      <CorporateSponsorship />
      <PaymentMethods />
      <DonorCampaigns />
      <DonationJourney />
      <ImpactVideos />
      <WhyChooseUs />
    </>
  )
}