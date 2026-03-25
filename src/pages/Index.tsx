import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProgressCounter from "@/components/ProgressCounter";
import HowToHelp from "@/components/HowToHelp";
import DeliveryGallery from "@/components/DeliveryGallery";
import TransparencySection from "@/components/TransparencySection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-body">
      <HeroSection />
      <AboutSection />
      <ProgressCounter />
      <HowToHelp />
      <DeliveryGallery />
      <TransparencySection />
      <Footer />
    </div>
  );
};

export default Index;
