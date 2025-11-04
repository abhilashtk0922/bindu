import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Download, FileText } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const ResumeSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="resume" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-subtle -z-10" />
      <div 
        ref={ref}
        className={`container mx-auto px-4 transition-all duration-700 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Resume</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Download or preview my complete professional resume
          </p>
          
          <a href="/bindu.pdf" download>
            <Button size="lg" className="btn-primary group">
              <Download className="mr-2 w-5 h-5 group-hover:translate-y-1 transition-transform" />
              Download Resume (PDF)
            </Button>
          </a>
        </div>

       
      </div>
    </section>
  );
};

export default ResumeSection;
