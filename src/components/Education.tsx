import { GraduationCap, BookOpen, Award, ShieldCheck, Network, BarChart3 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Education = () => {
  const education = [
    {
      degree: "Bachelor's Degree in Computer Science",
      institution: "National University of Rwanda",
      period: "Graduated 2025",
      description:
        "Comprehensive foundation in computer science, information technology, computer architecture, networking, database management, programming, data analytics, artificial intelligence, machine learning, robotics, and electronic systems.",
      icon: GraduationCap,
    },
    {
      degree: "Diploma in Mathematics, Physics, and Computer Science",
      institution: "Ecole Secondaire Kayonza",
      period: "2019",
      description:
        "Strong quantitative and analytical secondary diploma specializing in mathematics, physics, and computer science.",
      icon: Award,
    },
  ];

  const certifications = [
    {
      title: "Forward Edge Cybersecurity Bootcamp 5.0",
      issuer: "Forward Edge Consulting Limited",
      credentialType: "Certificate of Participation",
      icon: ShieldCheck,
    },
    {
      title: "Networking Basics",
      issuer: "Cisco Networking Academy",
      credentialType: "Certificate of Course Completion",
      icon: Network,
    },
    {
      title: "Introduction to Data Science",
      issuer: "Cisco Networking Academy",
      credentialType: "Certificate of Course Completion",
      icon: BarChart3,
    },
  ];

  const academicInterests = [
    "Computer science",
    "Information technology",
    "Computer architecture",
    "Networking",
    "Database management",
    "Programming",
    "Data analytics",
    "Artificial intelligence",
    "Machine learning",
    "Robotics",
    "Electronic systems",
  ];

  const professionalDevelopment = [
    "Advanced telecommunications",
    "Wireless broadband",
    "Cisco networking",
    "Advanced Python",
    "Financial data analytics",
    "Data engineering",
    "Artificial intelligence",
    "Machine learning",
    "Django development",
    "C++ development",
    "Cloud computing",
    "DevOps",
    "Electronic security technologies",
  ];

  return (
    <section id="education" className="bg-background">
      <div className="section-container">
        <h2 className="section-title text-center">Education &amp; Certifications</h2>
        <p className="section-subtitle text-center">
          Academic credentials, verified certifications, and ongoing technical specialization
        </p>

        <div className="max-w-5xl mx-auto space-y-10">
          {/* Education Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {education.map((item, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-xl shadow-md border border-border card-interactive"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 gradient-bg rounded-full flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-1">{item.degree}</h3>
                    <p className="text-base text-muted-foreground mb-1">{item.institution}</p>
                    <p className="text-sm text-primary font-semibold mb-3">{item.period}</p>
                    <p className="text-sm text-foreground/80 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 gradient-text">Certifications</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="bg-card p-6 rounded-xl shadow-md border border-border card-interactive"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 gradient-bg rounded-lg flex items-center justify-center flex-shrink-0">
                      <cert.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{cert.title}</h4>
                      <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                      <p className="text-xs text-primary font-medium mt-1.5">
                        {cert.credentialType}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Academic Interests & Continuous Learning */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card p-8 rounded-xl shadow-md border border-border card-interactive">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold gradient-text">
                  Academic Background &amp; Interests
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {academicInterests.map((interest, idx) => (
                  <Badge key={idx} variant="secondary" className="text-xs px-3 py-1">
                    {interest}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="bg-card p-8 rounded-xl shadow-md border border-border card-interactive">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold gradient-text">
                  Continuous Professional Development
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {professionalDevelopment.map((topic, idx) => (
                  <Badge key={idx} variant="outline" className="text-xs px-3 py-1">
                    {topic}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
