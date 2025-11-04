import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-featured e-commerce platform with shopping cart, payment integration, and admin dashboard. Built with modern web technologies for optimal performance.",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=500&fit=crop",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      liveLink: "https://example.com",
      codeLink: "https://github.com/johndoe/ecommerce"
    },
    {
      id: 2,
      title: "Social Media Dashboard",
      description: "Analytics dashboard for social media metrics with real-time data visualization, user engagement tracking, and comprehensive reporting features.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
      tech: ["Next.js", "TypeScript", "PostgreSQL", "Chart.js"],
      liveLink: "https://example.com",
      codeLink: "https://github.com/johndoe/social-dashboard"
    },
    {
      id: 3,
      title: "Task Management App",
      description: "Collaborative task management application with team features, real-time updates, priority management, and deadline tracking.",
      image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=500&fit=crop",
      tech: ["React", "Firebase", "Tailwind CSS", "Redux"],
      liveLink: "https://example.com",
      codeLink: "https://github.com/johndoe/task-manager"
    },
    {
      id: 4,
      title: "Weather Forecast App",
      description: "Beautiful weather application with 7-day forecasts, location-based weather data, and interactive weather maps with detailed metrics.",
      image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&h=500&fit=crop",
      tech: ["React", "OpenWeather API", "CSS3", "Geolocation"],
      liveLink: "https://example.com",
      codeLink: "https://github.com/johndoe/weather-app"
    },
    {
      id: 5,
      title: "Portfolio CMS",
      description: "Content management system specifically designed for portfolios with drag-and-drop interface, custom themes, and SEO optimization.",
      image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&h=500&fit=crop",
      tech: ["Vue.js", "Express", "MongoDB", "AWS S3"],
      liveLink: "https://example.com",
      codeLink: "https://github.com/johndoe/portfolio-cms"
    },
    {
      id: 6,
      title: "Fitness Tracker",
      description: "Comprehensive fitness tracking application with workout plans, nutrition tracking, progress analytics, and goal setting features.",
      image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800&h=500&fit=crop",
      tech: ["React Native", "Node.js", "PostgreSQL", "Redux"],
      liveLink: "https://example.com",
      codeLink: "https://github.com/johndoe/fitness-tracker"
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-28 pb-16">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Projects</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore my portfolio of web applications and projects showcasing my skills
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <Card 
              key={project.id} 
              className="glass-card overflow-hidden hover-lift group"
              style={{ animationDelay: `${index * 0.1}s` }}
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
                    href={project.codeLink} 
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
      </main>

      <Footer />
    </div>
  );
};

export default Projects;
