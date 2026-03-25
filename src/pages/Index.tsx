import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import SolutionsSection from "@/components/SolutionsSection";
import EcosystemSection from "@/components/EcosystemSection";
import LiveDataSection from "@/components/LiveDataSection";
import AiSection from "@/components/AiSection";
import ExchangeSection from "@/components/ExchangeSection";
import GrantsSection from "@/components/GrantsSection";
import ContactSection from "@/components/ContactSection";
import FaqSection from "@/components/FaqSection";
import FooterSection from "@/components/FooterSection";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <HeroSection />
    <FeaturesSection />
    <SolutionsSection />
    <EcosystemSection />
    <LiveDataSection />
    <AiSection />
    <ExchangeSection />
    <GrantsSection />
    <ContactSection />
    <FaqSection />
    <FooterSection />
  </div>
);

export default Index;
