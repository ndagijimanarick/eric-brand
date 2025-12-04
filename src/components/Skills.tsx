import { Badge } from "@/components/ui/badge";

const Skills = () => {
  const skillCategories = [
    {
      category: "Frontend Development",
      skills: ["HTML", "CSS", "Javascript", "React",]
    },
    {
      category: "Backend Development",
      skills: ["C++", "Python","Java", "Django", "React.js","Node.js" ]
    },
    {
      category: "Database & Tools",
      skills: ["PostgreSQL", "MySQL", "Git", "Docker", "AWS"]
    },
    {
      category: "Other Skills",
      skills: [  "Testing", "UI/UX Design", "Problem Solving", "Team Collaboration","Wireshark","Radwin manager"]
    }
  ];

  return (
    <section id="skills" className="bg-background">
      <div className="section-container">
        <h2 className="section-title text-center">Skills </h2>
        <p className="section-subtitle text-center">
          Technologies and tools I work with:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {skillCategories.map((category, index) => (
            <div 
              key={index}
              className="bg-card p-8 rounded-xl shadow-md card-interactive"
            >
              <h3 className="text-xl font-semibold mb-6 gradient-text">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <Badge 
                    key={skillIndex}
                    variant="secondary"
                    className="text-sm py-2 px-4 hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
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
