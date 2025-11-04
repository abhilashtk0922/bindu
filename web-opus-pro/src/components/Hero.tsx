import { Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-subtle -z-10" />
      <div className="absolute top-20 right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />

      <div className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6 animate-fade-in-up">
            
            
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Hi, I'm{" "}
              <span className="gradient-text">Bindu A C</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground font-medium">
              Full-Stack Web Developer 
            </p>
            
            <p className="text-base md:text-lg text-muted-foreground max-w-xl">
             Passionate about creating beautiful, functional web applications using modern technologies, specializing in React, Node.js, and the MERN stack.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => {
                  const contactSection = document.getElementById("contact");
                  if (contactSection) {
                    const offset = 80;
                    const elementPosition = contactSection.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - offset;
                    window.scrollTo({ top: offsetPosition, behavior: "smooth" });
                  }
                }}
              >
                <Button 
                  size="lg" 
                  className="btn-primary group w-full sm:w-auto"
                >
                  Get In Touch
                  <Mail className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </button>
              
              <a href="/bindu.pdf" download target="_blank">


                <Button 
                  size="lg" 
                  variant="outline"
                  className="group w-full sm:w-auto border-2"
                >
                  Download Resume
                  <Download className="ml-2 w-4 h-4 group-hover:translate-y-1 transition-transform" />
                </Button>
              </a>
            </div>

           
          </div>

          {/* Image */}
          <div className="relative animate-scale-in">
  <div className="relative z-10">
    <div className="glass-card p-4 rounded-3xl shadow-glow w-64 md:w-80 mx-auto">
      <img
        src={heroImage}
        alt="John Doe - Full-Stack Developer"
        className="rounded-2xl w-full h-auto object-cover"
      />
    </div>
 

            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-6 -right-6 w-72 h-72 bg-gradient-primary rounded-full blur-3xl opacity-20 animate-pulse" />
            <div className="absolute -bottom-6 -left-6 w-72 h-72 bg-secondary/20 rounded-full blur-3xl opacity-20" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
