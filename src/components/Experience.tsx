import { Radio, Database, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Experience = () => {
  const experiences = [
    {
      icon: Radio,
      role: "Telecommunications & Network Engineering",
      organization: "Computer Bytes — MTN Subcontractor",
      badges: ["Computer Bytes", "MTN", "Cambium Networks", "RADWIN JET"],
      responsibilities: [
        "Network troubleshooting and fault diagnosis",
        "Router configuration and network connectivity troubleshooting",
        "Wireless radio configuration using Cambium Networks and RADWIN JET",
        "Wireless broadband network support and telecommunications infrastructure support",
      ],
    },
    {
      icon: Database,
      role: "Financial Data Collection & Research Analytics",
      organization: "Academic Research & Data Engineering",
      badges: ["S&P Capital IQ", "Orbis", "LSEG (Refinitiv)", "Python"],
      responsibilities: [
        "Collect corporate, ownership, and market financial data from S&P Capital IQ, Orbis, and LSEG (Refinitiv)",
        "Extract, clean, deduplicate, merge, and process multi-source datasets in Python",
        "Automate research data pipelines and prepare structured datasets for academic analysis and reporting",
      ],
    },
    {
      icon: ShieldCheck,
      role: "Electronic Security & Safety Systems",
      organization: "Field Deployment & Infrastructure Support",
      badges: ["CCTV & Hikvision", "Fire Systems", "Boom Barriers", "Turnstiles", "Access Control"],
      responsibilities: [
        "Installation, configuration, maintenance, and troubleshooting of CCTV & Hikvision surveillance systems",
        "Installation and support for firefighting and fire alarm safety systems",
        "Deployment of boom barriers, full-height turnstiles, and electronic access control systems",
      ],
    },
  ];

  return (
    <section id="experience" className="bg-background">
      <div className="section-container">
        <h2 className="section-title text-center">Professional Experience</h2>
        <p className="section-subtitle text-center">
          Hands-on field engineering, financial data pipelines, and infrastructure deployment
        </p>

        <div className="max-w-5xl mx-auto space-y-6">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-card p-8 rounded-xl shadow-md border border-border card-interactive"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="w-14 h-14 gradient-bg rounded-xl flex items-center justify-center flex-shrink-0">
                  <exp.icon className="w-7 h-7 text-white" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-xl font-semibold">{exp.organization}</h3>
                      <p className="text-primary font-medium">{exp.role}</p>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-5">
                    {exp.responsibilities.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-foreground/80">
                        <CheckCircle2 className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.badges.map((badge, badgeIdx) => (
                      <Badge key={badgeIdx} variant="secondary" className="text-xs px-3 py-1">
                        {badge}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
