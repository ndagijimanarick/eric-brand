import { GraduationCap, Award, BookOpen } from "lucide-react";

const Education = () => {
  const education = [
    {
      degree: "Bachelor's degree in Computer Science",
      institution: "National University Of Rwanda",
      period: "2021 - 2025",
      description: "Focused on Network Engineering, algorithms, data structures. Graduated with honors.",
      icon: GraduationCap
    }
  ];

  const certifications = [
    {
      title: "Computer Science/Network Engineer",
      issuer: "Online Learning Platform",
      year: "2023",
      icon: Award
    },
    {
      title: "Cloud Computing Fundamentals",
      issuer: "Tech Certification Authority",
      year: "2023",
      icon: BookOpen
    }
  ];

  return (
    <section id="education" className="bg-background">
      <div className="section-container">
        <h2 className="section-title text-center">Education & Certifications</h2>
        <p className="section-subtitle text-center">
          Academic background and continuous learning
        </p>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* Education */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 gradient-text">Education</h3>
            {education.map((item, index) => (
              <div 
                key={index}
                className="bg-card p-8 rounded-xl shadow-md card-interactive"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 gradient-bg rounded-full flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-semibold mb-2">{item.degree}</h4>
                    <p className="text-lg text-muted-foreground mb-1">{item.institution}</p>
                    <p className="text-sm text-primary font-medium mb-3">{item.period}</p>
                    <p className="text-foreground/80">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 gradient-text">Certifications</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <div 
                  key={index}
                  className="bg-card p-6 rounded-xl shadow-md card-interactive"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <cert.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{cert.title}</h4>
                      <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                      <p className="text-xs text-primary font-medium mt-1">{cert.year}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
