import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import FinancialData from "@/components/FinancialData";
import Skills from "@/components/Skills";
import SecuritySystems from "@/components/SecuritySystems";
import Education from "@/components/Education";
import Opportunities from "@/components/Opportunities";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Experience />
      <FinancialData />
      <Skills />
      <SecuritySystems />
      <Education />
      <Opportunities />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
