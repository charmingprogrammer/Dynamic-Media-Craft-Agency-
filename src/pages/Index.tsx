import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import PortfolioSection from "@/components/PortfolioSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Pricing from "@/components/Pricing";
import AcademyPoster from "@/components/AcademyPoster";
import Seo from "@/components/Seo";
import BusinessChat from "@/components/BusinessChat";

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      <Seo
        title="Dynamic Media Craft | Website Development & Digital Marketing Agency"
        description="Dynamic Media Craft builds SEO-ready websites, apps, automation, and digital marketing systems for businesses that want more traffic, leads, and growth."
        canonicalPath="/"
        keywords={[
          "Dynamic Media Craft",
          "website development company in Bihar",
          "digital marketing agency in Bihar",
          "app development company India",
          "custom software development agency",
        ]}
      />
      {/* Animated background orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="home-page-orb home-page-orb-1" />
        <span className="home-page-orb home-page-orb-2" />
        <span className="home-page-orb home-page-orb-3" />
      </div>
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <PortfolioSection />
      <Pricing />
      <ContactSection />
      <AcademyPoster />
      <Footer />
      <BusinessChat />
    </div>
  );
};

export default Index;
