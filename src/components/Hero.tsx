import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Mail } from "lucide-react";

const Hero = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/hero-bg1.jpg')" }}
      >
        <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm"></div>
      </div>

      <div className="section-container relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Profile Image */}
          <div className="flex justify-center md:justify-end animate-fade-in">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full shadow-2xl overflow-hidden border-4 border-primary">
              <img
                src="/passpot.jpg"
                alt="Eric Ndagijimana"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/20 border border-primary/40 text-cyan-200 text-sm font-medium mb-4">
              <span>BSc Computer Science · Open to Opportunities</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 animate-fade-in">
              Eric Ndagijimana
            </h1>

            <p className="text-lg md:text-xl text-cyan-200/90 font-medium mb-5 animate-fade-in">
              Telecommunications &amp; Network Engineering · Financial Data Analytics · Software Development · Electronic Security Systems
            </p>

            <p className="text-base md:text-lg text-gray-200/90 max-w-xl mb-8 animate-fade-in">
              Computer Science graduate from the National University of Rwanda (2025) connecting
              telecommunications, financial data pipelines, software engineering, and physical security
              technologies to build practical, reliable solutions.
            </p>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start mb-8 animate-fade-in">
              <Button
                size="lg"
                variant="default"
                onClick={() => scrollToSection("experience")}
                className="gap-2 font-semibold"
              >
                <ArrowDown className="w-5 h-5" />
                Explore Experience
              </Button>

              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection("contact")}
                className="gap-2 font-semibold bg-white/10 text-white border-white/30 hover:bg-white/20 hover:text-white"
              >
                <Mail className="w-5 h-5" />
                Get in Touch
              </Button>
            </div>

            <div className="flex gap-6 justify-center md:justify-start animate-fade-in">
              <a
                href="https://github.com/ndagijimanarick"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Eric Ndagijimana on GitHub"
                className="text-gray-300 hover:text-white transition-colors"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="mailto:ndagijimanarick32@gmail.com"
                aria-label="Email Eric Ndagijimana"
                className="text-gray-300 hover:text-white transition-colors"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
