import { Button } from "@/components/ui/button";
import { Download, Github, Linkedin, Mail } from "lucide-react";

const Hero = () => {
  const handleDownloadCV = () => {
    // This will trigger download - you can replace with actual CV file
    const link = document.createElement("a");
    link.href = "/cv.pdf"; // Replace with actual CV path
    link.download = "Eric_Ndagijimana_CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/hero-bg1.jpg')" }}
      >
        <div className="absolute inset-0 bg-background/10 backdrop-blur-sm"></div>
      </div>

      <div className="section-container relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Profile Image */}
         {/* Left Column - Profile Image */}
<div className="flex justify-center md:justify-end animate-fade-in">
<div className="w-64 h-64 md:w-80 md:h-80 rounded-full shadow-2xl overflow-hidden border-4 border-primary">
<img
src="/passpot.jpg" // <-- Replace with your image path
alt="Eric Ndagijimana"
className="w-full h-full object-cover"
/>
</div>
</div>

          {/* Right Column - Content */}
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 animate-fade-in delay-100">
              Eric Ndagijimana
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-6 animate-fade-in delay-200">
              Network Engineer | Coding Fundermentals in c++,java,python.
            </p>
            
            <p className="text-lg text-gray-300 max-w-xl mb-8 animate-fade-in delay-300">
              Passionate about building elegant solutions to complex technical problems. Specialized in designing and maintaining reliable network systems, and creating secure,
               high-performance infrastructures using modern networking technologies.
            </p>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start mb-8 animate-fade-in delay-400">
              <Button 
                size="lg" 
                variant="default"
                onClick={handleDownloadCV}
                className="gap-2 font-semibold"
              >
                <Download className="w-5 h-5" />
                Download CV
              </Button>
              
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => scrollToSection("contact")}
                className="gap-2 font-semibold"
              >
                <Mail className="w-5 h-5" />
                Get in Touch
              </Button>
            </div>

            <div className="flex gap-6 justify-center md:justify-start animate-fade-in delay-500">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github className="w-6 h-6" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a 
                href="mailto:eric@example.com"
                className="text-muted-foreground hover:text-foreground transition-colors"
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
