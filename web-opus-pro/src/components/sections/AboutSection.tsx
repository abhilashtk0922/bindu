import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Award, Briefcase, Code2, Palette, Database, Globe } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const AboutSection = () => {
  const { ref: aboutRef, isVisible: aboutVisible } = useScrollReveal();
  const { ref: skillsRef, isVisible: skillsVisible } = useScrollReveal();
  const { ref: eduRef, isVisible: eduVisible } = useScrollReveal();
  const { ref: certsRef, isVisible: certsVisible } = useScrollReveal();
  const { ref: expRef, isVisible: expVisible } = useScrollReveal();

  const skills = [
    "React", "Node.js", "Next.js", "MongoDB", 
    "Express", "Tailwind CSS",  "REST APIs", 
    "Git", "AWS", "UI/UX Design"
  ];

  const education = [
    {
      year: "2022 - 2026",
      degree: "Bachelor of Engineering in Computer Science",
      institution: "Kalpataru Institute of Technology",
      specialization: "Full-Stack Web Development"
    },
    {
      year: "2020 - 2022",
      degree: "PUC",
      institution: "Government PU College",
      specialization: "PCMB"
    }
  ];

  const certifications = [
    {
      title: "Full-Stack Web Development",
      institution: "Coddy.tech",
      year: "2023",
      icon: Code2
    },
    {
      title: "Basics of python",
      institution: "Infosys springboard",
      year: "2024",
      icon: Globe
    },
    {
      title: "EcoEquify at IBM SkillBuild",
      institution: "IBM",
      year: "2024",
      icon: Database
    },
     {
      title: "Web Backend",
      institution: "MIMO",
      year: "2024",
      icon: Database
    },
    
  ];

  const experience = [
    {
      role: "Frontend Developer",
      company: " Medhasya Tech Solutions",
      period: "Jan 2024 - Present",
      description: "Developing and optimizing modern web platforms with clean, scalable code, responsive UI/UX, secure data handling, and smooth performance across devices through collaboration and best development practices."
    },
    
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-subtle -z-10" />
      <div className="container mx-auto px-4">
        {/* About Section */}
        <section 
          ref={aboutRef} 
          className={`mb-20 transition-all duration-700 ${
            aboutVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get to know more about my journey, skills, and experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="glass-card p-8 hover-lift">
              <h3 className="text-2xl font-bold mb-4">Personal Details</h3>
              <div className="space-y-3">
                <p><span className="font-semibold text-primary">Name:</span> Bindu A C</p>
                <p><span className="font-semibold text-primary">Email:</span> binduchandrashekarac@gmail.com</p>
                <p><span className="font-semibold text-primary">Location:</span> Tiptur</p>
                <p><span className="font-semibold text-primary">Phone:</span> (+91)  94809 23800</p>
                <p><span className="font-semibold text-primary">Languages:</span> Kannada, English, Hindi</p>
              </div>
            </Card>

            <Card className="glass-card p-8 hover-lift">
              <h3 className="text-2xl font-bold mb-4">Interests & Hobbies</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Open-source contribution</li>
                <li>• Learning new technologies</li>
                <li>• UI/UX design and prototyping</li>
                <li>• Photography and travel</li>
               
              </ul>
            </Card>
          </div>
        </section>

        {/* Skills Section */}
        <section 
          ref={skillsRef} 
          className={`mb-20 transition-all duration-700 delay-100 ${
            skillsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h3 className="text-3xl font-bold mb-8 text-center">
            Technical <span className="gradient-text">Skills</span>
          </h3>
          <div className="flex flex-wrap gap-3 justify-center max-w-4xl mx-auto">
            {skills.map((skill, index) => (
              <Badge 
                key={index} 
                variant="secondary" 
                className="px-4 py-2 text-sm bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section 
          ref={eduRef} 
          className={`mb-20 transition-all duration-700 delay-200 ${
            eduVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h3 className="text-3xl font-bold mb-8 text-center">
            <GraduationCap className="inline mr-2 mb-1 text-primary" />
            Education <span className="gradient-text">Background</span>
          </h3>
          <div className="max-w-3xl mx-auto space-y-6">
            {education.map((edu, index) => (
              <Card key={index} className="glass-card p-6 hover-lift">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <GraduationCap className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-secondary font-semibold mb-1">{edu.year}</p>
                    <h4 className="text-xl font-bold mb-1">{edu.degree}</h4>
                    <p className="text-muted-foreground mb-1">{edu.institution}</p>
                    <p className="text-sm text-primary">Specialization: {edu.specialization}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Certifications Section */}
        <section 
          ref={certsRef} 
          className={`mb-20 transition-all duration-700 delay-300 ${
            certsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h3 className="text-3xl font-bold mb-8 text-center">
            <Award className="inline mr-2 mb-1 text-secondary" />
            Certifications
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {certifications.map((cert, index) => (
              <Card key={index} className="glass-card p-6 hover-lift text-center">
                <div className="bg-gradient-primary p-3 rounded-full w-fit mx-auto mb-4">
                  <cert.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-bold mb-2">{cert.title}</h4>
                <p className="text-sm text-muted-foreground mb-1">{cert.institution}</p>
                <p className="text-xs text-secondary font-semibold">{cert.year}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section 
          ref={expRef} 
          className={`transition-all duration-700 delay-400 ${
            expVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h3 className="text-3xl font-bold mb-8 text-center">
            <Briefcase className="inline mr-2 mb-1 text-accent" />
            Professional <span className="gradient-text">Experience</span>
          </h3>
          <div className="max-w-4xl mx-auto space-y-6">
            {experience.map((exp, index) => (
              <Card key={index} className="glass-card p-8 hover-lift">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h4 className="text-xl font-bold text-primary mb-1">{exp.role}</h4>
                    <p className="text-lg font-semibold">{exp.company}</p>
                  </div>
                  <p className="text-sm text-secondary font-semibold mt-2 md:mt-0">{exp.period}</p>
                </div>
                <p className="text-muted-foreground">{exp.description}</p>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
};

export default AboutSection;
