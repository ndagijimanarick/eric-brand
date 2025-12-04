import { Code2, Lightbulb, Users } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: "Clean Code",
      description: "Writing maintainable and scalable code following best practices"
    },
    {
      icon: Lightbulb,
      title: "Problem Solver",
      description: "Analytical thinking to tackle complex technical challenges"
    },
    {
      icon: Users,
      title: "Team Player",
      description: "Collaborative approach with excellent communication skills"
    }
  ];

  return (
    <section id="about" className="bg-section-bg">
      <div className="section-container">
        <h2 className="section-title text-center">About Me</h2>
        <p className="section-subtitle text-center">
          Turning ideas into elegant digital solutions
        </p>

        <div className="max-w-3xl mx-auto mb-16">
          <p className="text-lg text-foreground/80 leading-relaxed mb-6">
            I'm a dedicated Network Engineer with a Bachelor's degree in Computer Science. 
            My journey in technology has been driven by a passion for creating innovative solutions 
            that make a real difference.
          </p>
          <p className="text-lg text-foreground/80 leading-relaxed">
            With With expertise in network engineering, I specialize in designing, implementing, and maintaining reliable and secure network infrastructures. I work with modern networking technologies and protocols to ensure optimal performance and scalability. I'm continuously learning and adapting to emerging network solutions to stay at the forefront of the field.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <div 
              key={index}
              className="bg-card p-8 rounded-xl shadow-md card-interactive text-center"
            >
              <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
