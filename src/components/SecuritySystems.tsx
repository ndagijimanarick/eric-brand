import { Camera, Flame, Car, DoorOpen, KeyRound } from "lucide-react";

const SecuritySystems = () => {
  const systems = [
    {
      icon: Camera,
      title: "CCTV & Hikvision",
      items: [
        "Camera installation and configuration",
        "Maintenance and troubleshooting",
      ],
    },
    {
      icon: Flame,
      title: "Firefighting & Fire Alarm Systems",
      items: [
        "Fire protection system installation",
        "Fire safety system support",
        "Fire alarm system installation",
      ],
    },
    {
      icon: Car,
      title: "Boom Barriers",
      items: [
        "Boom barrier installation",
        "Vehicle access control",
        "Parking entrance security",
      ],
    },
    {
      icon: DoorOpen,
      title: "Full-Height Turnstiles",
      items: [
        "Full-height turnstile installation",
        "Controlled pedestrian access",
      ],
    },
    {
      icon: KeyRound,
      title: "Access Control Systems",
      items: [
        "Electronic access control system installation",
        "Access control system configuration",
      ],
    },
  ];

  return (
    <section id="security" className="bg-section-bg">
      <div className="section-container">
        <h2 className="section-title text-center">Electronic Security &amp; Safety Systems</h2>
        <p className="section-subtitle text-center">
          Practical installation, configuration, and maintenance of physical and electronic security infrastructure
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {systems.map((system, index) => (
            <div
              key={index}
              className="bg-card p-7 rounded-xl shadow-md border border-border card-interactive"
            >
              <div className="w-12 h-12 gradient-bg rounded-xl flex items-center justify-center mb-4">
                <system.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-3">{system.title}</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {system.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex items-start gap-2">
                    <span className="text-primary font-bold">•</span>
                    <span>{item}</span>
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

export default SecuritySystems;
