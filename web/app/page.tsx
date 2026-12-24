import ContactCTA from "@/components/ContactCTA";
import FaqAssistantWidget from "@/components/FaqAssistantWidget";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <HowItWorks />
      <WhyUs />
      <ContactCTA />
      <Footer />
      <FaqAssistantWidget />
    </>
  );
}
