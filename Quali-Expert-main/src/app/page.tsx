import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import HeroSection from "@/components/sections/HeroSection";
import StatsSection from "@/components/sections/StatsSection";
import ContractualCommitment from "@/components/sections/ContractualCommitment";
import ServicesSection from "@/components/sections/ServicesSection";
import ServicesBlocsSection from "@/components/sections/ServicesBlocsSection";
import SectorsSection from "@/components/sections/SectorsSection";
import PhilosophySection from "@/components/sections/ValueSection";
import MethodSection from "@/components/sections/MethodologySection";
import SocialProofSection from "@/components/sections/SocialProofSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main role="main">
        <HeroSection />
        <StatsSection />
        <ContractualCommitment />
        <ServicesSection />
        <ServicesBlocsSection />
        <SectorsSection />
        <PhilosophySection />
        <MethodSection />
        <SocialProofSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
