import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const ProjectsSection = () => {
  const { ref, isVisible } = useScrollReveal();

  const projects = [
    {
      id: 1,
      title: "Disscussion Forum",
      description: "A full-featured discussion forum platform with user authentication, topic-based threads, real-time commenting, and moderation dashboard. Designed with modern web technologies to support seamless interaction, community engagement, and scalable performance.",
      image: "https://i.pinimg.com/736x/fb/1b/7f/fb1b7fc8048fbda0618b0c132ca0f0ad.jpg",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      liveLink: "https://discuza.in/login",
    },
    {
      id: 2,
      title: "Software company website",
      description: "Professional software company website featuring service portfolios, project showcases, client testimonials, interactive contact and inquiry forms, and a clean modern UI. Designed to highlight expertise, build brand credibility, and attract potential clients with an engaging user experience.",
      image: "https://i.pinimg.com/736x/1f/cc/ea/1fcceab4efc82ab112fcc70af2267ab7.jpg",
      tech: ["Next.js", "TypeScript", "PostgreSQL", "Chart.js"],
      liveLink: "https://medhasyatechsolutions.com/",
     
    }
   
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="absolute inset-0 bg-background -z-10" />
      <div 
        ref={ref}
        className={`container mx-auto px-4 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore my portfolio of web applications and projects showcasing my skills
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <Card 
              key={project.id} 
              className="glass-card overflow-hidden hover-lift group"
              style={{ 
                animationDelay: `${index * 0.1}s`,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: `all 0.5s ease-out ${index * 0.1}s`
              }}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <Badge 
                      key={i} 
                      variant="secondary"
                      className="text-xs bg-primary/10 text-primary"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-3">
                  <a 
                    href={project.liveLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <Button 
                      size="sm" 
                      className="w-full btn-primary group/btn"
                    >
                      <ExternalLink className="mr-2 w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                      Live Demo
                    </Button>
                  </a>
                  <a 
                   
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <Button 
                      size="sm" 
                      variant="outline"
                      className="group/btn"
                    >
                      <Github className="w-4 h-4 group-hover/btn:rotate-12 transition-transform" />
                    </Button>
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
