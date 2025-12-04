import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with user authentication, product management, and payment integration.",
      technologies: ["React", "Node.js", "MySql", "Stripe"],
      github: "https://github.com",
      demo: "https://demo.com",
      image: "bg-gradient-to-br from-blue-500 to-cyan-500"
    },
    {
      title: "Task Management App",
      description: "Collaborative task management tool with real-time updates and team collaboration features.",
      technologies: ["Vue.js", "Firebase", "Tailwind CSS"],
      github: "https://github.com",
      demo: "https://demo.com",
      image: "bg-gradient-to-br from-green-500 to-emerald-500"
    },
    {
      title: "Weather Dashboard",
      description: "Interactive weather dashboard with location-based forecasts and beautiful data visualizations.",
      technologies: ["React", "TypeScript", "API Integration"],
      github: "https://github.com",
      demo: "https://demo.com",
      image: "bg-gradient-to-br from-orange-500 to-red-500"
    },
    {
      title: "Portfolio CMS",
      description: "Content management system for creating and managing portfolio websites with drag-and-drop interface.",
      technologies: ["Next.js", "PostgreSQL", "Prisma"],
      github: "https://github.com",
      demo: "https://demo.com",
      image: "bg-gradient-to-br from-purple-500 to-pink-500"
    }
  ];

  return (
    <section id="projects" className="bg-section-bg">
      <div className="section-container">
        <h2 className="section-title text-center">Featured Projects</h2>
        <p className="section-subtitle text-center">
          Some of my recent work and contributions:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={index}
              className="overflow-hidden card-interactive border-0 shadow-md"
            >
              <div className={`h-48 ${project.image} flex items-center justify-center`}>
                <div className="text-white text-6xl font-bold opacity-50">
                  {project.title.charAt(0)}
                </div>
              </div>
              
              <CardHeader>
                <CardTitle className="text-xl">{project.title}</CardTitle>
                <CardDescription className="text-base">
                  {project.description}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge key={techIndex} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="gap-2"
                    asChild
                  >
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                  </Button>
                  <Button 
                    size="sm" 
                    className="gap-2"
                    asChild
                  >
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4" />
                      Go Kit
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
