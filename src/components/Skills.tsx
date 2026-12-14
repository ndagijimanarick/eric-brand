import { Badge } from "@/components/ui/badge";

const Skills = () => {
  const skillCategories = [
    {
      category: "Programming Languages",
      skills: ["Python", "JavaScript", "Java", "C++"],
    },
    {
      category: "Data Analytics & Scientific Computing",
      skills: ["Pandas", "NumPy", "Matplotlib", "Jupyter", "TensorFlow", "Microsoft Excel", "Spyeder", "Google Colab"],
    },
    {
      category: "Web & Software Development",
      skills: ["HTML5", "CSS3", "Django", "React"],
    },
    {
      category: "Database Management",
      skills: ["MySQL", "PostgreSQL", "SQLite", "SQL"],
    },
    {
      category: "Telecommunications & Networking",
      skills: [
        "Network Troubleshooting",
        "Router Configuration",
        "Cambium Networks",
        "RADWIN JET",
        "Cisco Networking",
        "Wireless Broadband",
      ],
    },
    {
      category: "IT Support, Cloud, DevOps & Tools",
      skills: [
        "Linux",
        "Windows",
        "Active Directory",
        "Virtualization",
        "IT Help Desk Support",
        "Docker",
        "Kubernetes",
        "Git",
        "GitHub",
        "Visual Studio Code",
      ],
    },
  ];

  return (
    <section id="skills" className="bg-background">
      <div className="section-container">
        <h2 className="section-title text-center">Technical Skills &amp; Technology Stack</h2>
        <p className="section-subtitle text-center">
          Telecommunications, software development, data analytics, and IT infrastructure tools
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-card p-8 rounded-xl shadow-md border border-border card-interactive"
            >
              <h3 className="text-xl font-semibold mb-5 gradient-text">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <Badge
                    key={skillIndex}
                    variant="secondary"
                    className="text-sm py-1.5 px-3.5 hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
