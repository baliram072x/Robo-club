import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SecondHero from "@/components/SecondHero";
import AboutSection from "@/components/AboutSection";
import RobotsSection from "@/components/RobotsSection";
import EventsSection from "@/components/EventsSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SecondHero />
      <RobotsSection />
      <EventsSection />
      <Footer />
    </div>
  );
};

export default Index;
