import BannerSection from "../components/home/banner";
import ChooseUsSection from "../components/home/choose-us";
import FeaturesSection from "../components/home/features";
import HowItWorksSection from "../components/home/how-it-works";
import ServicesSection from "../components/home/services";

export default function Home() {
  return (
    <main>
      <BannerSection />
      <FeaturesSection />
      <ServicesSection />
      <ChooseUsSection />
      <HowItWorksSection />
    </main>
  );
}
