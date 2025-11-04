import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Award, Briefcase, Code2, Palette, Database, Globe } from "lucide-react";

const About = () => {
  const skills = [
    "React", "Node.js", "TypeScript", "Next.js", "MongoDB", 
    "Express", "Tailwind CSS", "PostgreSQL", "REST APIs", 
    "Git", "Docker", "AWS", "UI/UX Design"
  ];

  const education = [
    {
      year: "2020 - 2023",
      degree: "Bachelor of Technology in Computer Science",
      institution: "Tech University",
      specialization: "Full-Stack Web Development"
    },
    {
      year: "2018 - 2020",
      degree: "Diploma in Information Technology",
      institution: "Polytechnic College",
      specialization: "Software Engineering"
    }
  ];

  const certifications = [
    {
      title: "Full-Stack Web Development",
      institution: "Udemy",
      year: "2023",
      icon: Code2
    },
    {
      title: "Advanced React & Redux",
      institution: "Coursera",
      year: "2022",
      icon: Globe
    },
    {
      title: "MongoDB Database Design",
      institution: "MongoDB University",
      year: "2022",
      icon: Database
    },
    {
      title: "UI/UX Design Principles",
      institution: "Google",
      year: "2021",
      icon: Palette
    }
  ];

  const experience = [
    {
      role: "Full-Stack Developer",
      company: "Tech Solutions Inc.",
      period: "Jan 2023 - Present",
      description: "Developing and maintaining web applications using MERN stack, implementing RESTful APIs, and collaborating with cross-functional teams."
    },
    {
      role: "Frontend Developer Intern",
      company: "StartUp Innovations",
      period: "Jun 2022 - Dec 2022",
      description: "Built responsive user interfaces with React and Tailwind CSS, integrated third-party APIs, and improved website performance."
    },
    {
      role: "Freelance Web Developer",
      company: "Self-Employed",
      period: "2021 - 2022",
      description: "Developed custom websites for small businesses, provided technical consultation, and managed client projects from conception to deployment."
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-28 pb-16">
        {/* About Section */}
        <section className="mb-20 animate-fade-in">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="gradient-text">Me</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get to know more about my journey, skills, and experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="glass-card p-8 hover-lift">
              <h2 className="text-2xl font-bold mb-4">Personal Details</h2>
              <div className="space-y-3">
                <p><span className="font-semibold text-primary">Name:</span> John Doe</p>
                <p><span className="font-semibold text-primary">Email:</span> john.doe@example.com</p>
                <p><span className="font-semibold text-primary">Location:</span> San Francisco, CA</p>
                <p><span className="font-semibold text-primary">Phone:</span> +1 (555) 123-4567</p>
                <p><span className="font-semibold text-primary">Languages:</span> English, Spanish</p>
              </div>
            </Card>

            <Card className="glass-card p-8 hover-lift">
              <h2 className="text-2xl font-bold mb-4">Interests & Hobbies</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Open-source contribution</li>
                <li>• Learning new technologies</li>
                <li>• UI/UX design and prototyping</li>
                <li>• Tech blogging and tutorials</li>
                <li>• Photography and travel</li>
                <li>• Playing guitar</li>
              </ul>
            </Card>
          </div>
        </section>

        {/* Skills Section */}
        <section className="mb-20 animate-fade-in-up">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Technical <span className="gradient-text">Skills</span>
          </h2>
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
        <section className="mb-20 animate-fade-in">
          <h2 className="text-3xl font-bold mb-8 text-center">
            <GraduationCap className="inline mr-2 mb-1 text-primary" />
            Education <span className="gradient-text">Background</span>
          </h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {education.map((edu, index) => (
              <Card key={index} className="glass-card p-6 hover-lift">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-full">
                    <GraduationCap className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-secondary font-semibold mb-1">{edu.year}</p>
                    <h3 className="text-xl font-bold mb-1">{edu.degree}</h3>
                    <p className="text-muted-foreground mb-1">{edu.institution}</p>
                    <p className="text-sm text-primary">Specialization: {edu.specialization}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Certifications Section */}
        <section className="mb-20 animate-fade-in-up">
          <h2 className="text-3xl font-bold mb-8 text-center">
            <Award className="inline mr-2 mb-1 text-secondary" />
            Certifications
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {certifications.map((cert, index) => (
              <Card key={index} className="glass-card p-6 hover-lift text-center">
                <div className="bg-gradient-primary p-3 rounded-full w-fit mx-auto mb-4">
                  <cert.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold mb-2">{cert.title}</h3>
                <p className="text-sm text-muted-foreground mb-1">{cert.institution}</p>
                <p className="text-xs text-secondary font-semibold">{cert.year}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section className="animate-fade-in">
          <h2 className="text-3xl font-bold mb-8 text-center">
            <Briefcase className="inline mr-2 mb-1 text-accent" />
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <div className="max-w-4xl mx-auto space-y-6">
            {experience.map((exp, index) => (
              <Card key={index} className="glass-card p-8 hover-lift">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-primary mb-1">{exp.role}</h3>
                    <p className="text-lg font-semibold">{exp.company}</p>
                  </div>
                  <p className="text-sm text-secondary font-semibold mt-2 md:mt-0">{exp.period}</p>
                </div>
                <p className="text-muted-foreground">{exp.description}</p>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
