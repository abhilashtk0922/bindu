import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Download, FileText } from "lucide-react";

const Resume = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="container mx-auto px-4 pt-28 pb-16">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Resume</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Download or preview my complete professional resume
          </p>
          
          <a href="/sample-resume.pdf" download>
            <Button size="lg" className="btn-primary group">
              <Download className="mr-2 w-5 h-5 group-hover:translate-y-1 transition-transform" />
              Download Resume (PDF)
            </Button>
          </a>
        </div>

        <Card className="glass-card p-8 max-w-5xl mx-auto animate-scale-in">
          <div className="space-y-8">
            {/* Header */}
            <div className="text-center border-b border-border pb-6">
              <h2 className="text-3xl font-bold mb-2">John Doe</h2>
              <p className="text-lg text-primary font-semibold mb-2">Full-Stack Web Developer</p>
              <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
                <span>📧 john.doe@example.com</span>
                <span>📱 +1 (555) 123-4567</span>
                <span>📍 San Francisco, CA</span>
              </div>
            </div>

            {/* Professional Summary */}
            <div>
              <h3 className="text-2xl font-bold mb-3 text-primary flex items-center">
                <FileText className="mr-2 w-6 h-6" />
                Professional Summary
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Results-driven Full-Stack Web Developer with 3+ years of experience building scalable web applications. 
                Proficient in the MERN stack, with expertise in React, Node.js, and modern JavaScript frameworks. 
                Passionate about creating intuitive user experiences and writing clean, maintainable code. 
                Proven track record of delivering high-quality projects on time and collaborating effectively with cross-functional teams.
              </p>
            </div>

            {/* Technical Skills */}
            <div>
              <h3 className="text-2xl font-bold mb-3 text-primary">Technical Skills</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="font-semibold mb-2">Frontend:</p>
                  <p className="text-muted-foreground">React, Next.js, TypeScript, Tailwind CSS, Redux, HTML5, CSS3</p>
                </div>
                <div>
                  <p className="font-semibold mb-2">Backend:</p>
                  <p className="text-muted-foreground">Node.js, Express, REST APIs, GraphQL, Authentication</p>
                </div>
                <div>
                  <p className="font-semibold mb-2">Database:</p>
                  <p className="text-muted-foreground">MongoDB, PostgreSQL, MySQL, Firebase</p>
                </div>
                <div>
                  <p className="font-semibold mb-2">Tools & Others:</p>
                  <p className="text-muted-foreground">Git, Docker, AWS, Vercel, CI/CD, Agile</p>
                </div>
              </div>
            </div>

            {/* Experience */}
            <div>
              <h3 className="text-2xl font-bold mb-4 text-primary">Professional Experience</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="text-lg font-bold">Full-Stack Developer</p>
                      <p className="text-primary font-semibold">Tech Solutions Inc.</p>
                    </div>
                    <p className="text-sm text-secondary font-semibold">Jan 2023 - Present</p>
                  </div>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                    <li>Developed and maintained 10+ web applications using MERN stack</li>
                    <li>Implemented RESTful APIs and integrated third-party services</li>
                    <li>Improved application performance by 40% through code optimization</li>
                    <li>Collaborated with designers to create responsive, user-friendly interfaces</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="text-lg font-bold">Frontend Developer Intern</p>
                      <p className="text-primary font-semibold">StartUp Innovations</p>
                    </div>
                    <p className="text-sm text-secondary font-semibold">Jun 2022 - Dec 2022</p>
                  </div>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 ml-4">
                    <li>Built responsive user interfaces with React and Tailwind CSS</li>
                    <li>Integrated payment gateways and analytics tools</li>
                    <li>Participated in daily stand-ups and sprint planning sessions</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Education */}
            <div>
              <h3 className="text-2xl font-bold mb-4 text-primary">Education</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-lg font-bold">Bachelor of Technology in Computer Science</p>
                      <p className="text-primary font-semibold">Tech University</p>
                    </div>
                    <p className="text-sm text-secondary font-semibold">2020 - 2023</p>
                  </div>
                  <p className="text-muted-foreground">Specialization: Full-Stack Web Development</p>
                </div>

                <div>
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-lg font-bold">Diploma in Information Technology</p>
                      <p className="text-primary font-semibold">Polytechnic College</p>
                    </div>
                    <p className="text-sm text-secondary font-semibold">2018 - 2020</p>
                  </div>
                  <p className="text-muted-foreground">Specialization: Software Engineering</p>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h3 className="text-2xl font-bold mb-3 text-primary">Certifications</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Full-Stack Web Development - Udemy (2023)</li>
                <li>• Advanced React & Redux - Coursera (2022)</li>
                <li>• MongoDB Database Design - MongoDB University (2022)</li>
                <li>• UI/UX Design Principles - Google (2021)</li>
              </ul>
            </div>
          </div>
        </Card>
      </main>

      <Footer />
    </div>
  );
};

export default Resume;
