import AffiliateSection from "../components/home/affiliate";
import AudienceSection from "../components/home/audience";
import BannerSection from "../components/home/banner";
import BlogSection from "../components/home/blog";
import ChooseUsSection from "../components/home/choose-us";
import FaqSection from "../components/home/faq";
import FeaturesSection from "../components/home/features";
import HowItWorksSection from "../components/home/how-it-works";
import PaymentsSection from "../components/home/payments";
import ServicesSection from "../components/home/services";
import StatsSection from "../components/home/stats";

export default function Home() {
  return (
    <main>
      <BannerSection />
      <PaymentsSection />
      <FeaturesSection />
      <ServicesSection />
      <HowItWorksSection />
      <StatsSection />
      <ChooseUsSection />
      <AudienceSection />
      <AffiliateSection />
      <FaqSection />
      <BlogSection />
    </main>
  );
}
