import { Network, BarChart3, Code2, Shield } from "lucide-react";

const Opportunities = () => {
  const tracks = [
    {
      icon: Network,
      title: "Telecommunications & IT",
      roles: [
        "Network engineering",
        "Telecommunications systems",
        "Wireless network installation",
        "IT Help desk support",
        "Cybersecurity enthusiast",      ],
    },
    {
      icon: BarChart3,
      title: "Data & Research",
      roles: [
        "Financial data analysis",
        "Research data assistance",
        "Junior data engineering",
        "Python data analysis",
        "Data collection",
      ],
    },
    {
      icon: Code2,
      title: "Software & Technology",
      roles: [
        "Python",
        "C++",
        "Software development",
        "Database systems",
        "Virtualization",
      ],
    },
    {
      icon: Shield,
      title: "Security & Safety",
      roles: [
        "CCTV installation",
        "Fire alarm system installation",
        "Access control system installation",
      ],
    },
  ];

  return (
    <section id="opportunities" className="bg-background">
      <div className="section-container">
        <h2 className="section-title text-center">Open to Professional Opportunities</h2>
        <p className="section-subtitle text-center">
          Available for employment, research collaborations, internships, and technical engagements
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {tracks.map((track, index) => (
            <div
              key={index}
              className="bg-card p-6 rounded-xl shadow-md border border-border card-interactive"
            >
              <div className="w-11 h-11 gradient-bg rounded-lg flex items-center justify-center mb-4">
                <track.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-3 gradient-text">{track.title}</h3>
              <ul className="space-y-1.5 text-sm text-foreground/80">
                {track.roles.map((role, roleIdx) => (
                  <li key={roleIdx} className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Opportunities;
