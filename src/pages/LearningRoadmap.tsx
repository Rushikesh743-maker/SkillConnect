import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Circle, ExternalLink, BookOpen } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface RoadmapStep {
  id: string;
  topic: string;
  duration: string;
  resourceUrl: string;
  resourceType: "YouTube" | "Coursera" | "Skillshare" | "FreeCodeCamp";
  completed: boolean;
}

interface Roadmap {
  skillName: string;
  steps: RoadmapStep[];
}

const SAMPLE_ROADMAPS: Record<string, RoadmapStep[]> = {
  "Web Development": [
    { id: "1", topic: "HTML Fundamentals & Semantic Tags", duration: "3 hours", resourceUrl: "https://www.youtube.com/watch?v=pQN-pnXPaVg", resourceType: "YouTube", completed: false },
    { id: "2", topic: "CSS Basics & Box Model", duration: "4 hours", resourceUrl: "https://www.youtube.com/watch?v=yfoY53QXEnI", resourceType: "YouTube", completed: false },
    { id: "3", topic: "CSS Flexbox & Grid Layout", duration: "3 hours", resourceUrl: "https://www.youtube.com/watch?v=3YW65K6LcIA", resourceType: "YouTube", completed: false },
    { id: "4", topic: "Responsive Web Design & Media Queries", duration: "4 hours", resourceUrl: "https://www.youtube.com/watch?v=srvUrASNj0s", resourceType: "YouTube", completed: false },
    { id: "5", topic: "JavaScript Basics & ES6 Syntax", duration: "6 hours", resourceUrl: "https://www.youtube.com/watch?v=PkZNo7MFNFg", resourceType: "YouTube", completed: false },
    { id: "6", topic: "DOM Manipulation & Events", duration: "4 hours", resourceUrl: "https://www.youtube.com/watch?v=5fb2aPlgoys", resourceType: "YouTube", completed: false },
    { id: "7", topic: "Async JavaScript & Promises", duration: "5 hours", resourceUrl: "https://www.youtube.com/watch?v=PoRJizFvM7s", resourceType: "YouTube", completed: false },
    { id: "8", topic: "Git & Version Control", duration: "3 hours", resourceUrl: "https://www.youtube.com/watch?v=RGOj5yH7evk", resourceType: "YouTube", completed: false },
    { id: "9", topic: "React.js Fundamentals", duration: "8 hours", resourceUrl: "https://www.youtube.com/watch?v=bMknfKXIFA8", resourceType: "YouTube", completed: false },
    { id: "10", topic: "React Hooks & State Management", duration: "6 hours", resourceUrl: "https://www.youtube.com/watch?v=TNhaISOUy6Q", resourceType: "YouTube", completed: false },
    { id: "11", topic: "Building APIs with Node.js & Express", duration: "7 hours", resourceUrl: "https://www.youtube.com/watch?v=Oe421EPjeBE", resourceType: "YouTube", completed: false },
    { id: "12", topic: "Database Integration (MongoDB)", duration: "5 hours", resourceUrl: "https://www.youtube.com/watch?v=-56x56UppqQ", resourceType: "YouTube", completed: false },
  ],
  "Python Programming": [
    { id: "1", topic: "Python Installation & Environment Setup", duration: "2 hours", resourceUrl: "https://www.youtube.com/watch?v=YYXdXT2l-Gg", resourceType: "YouTube", completed: false },
    { id: "2", topic: "Python Syntax & Basic Data Types", duration: "4 hours", resourceUrl: "https://www.youtube.com/watch?v=rfscVS0vtbw", resourceType: "YouTube", completed: false },
    { id: "3", topic: "Control Flow (If, Loops, Functions)", duration: "4 hours", resourceUrl: "https://www.youtube.com/watch?v=8ext9G7xspg", resourceType: "YouTube", completed: false },
    { id: "4", topic: "Lists, Tuples & Dictionaries", duration: "5 hours", resourceUrl: "https://www.youtube.com/watch?v=W8KRzm-HUcc", resourceType: "YouTube", completed: false },
    { id: "5", topic: "File Handling & Exception Handling", duration: "4 hours", resourceUrl: "https://www.youtube.com/watch?v=Ej_02ICOIgs", resourceType: "YouTube", completed: false },
    { id: "6", topic: "Object-Oriented Programming in Python", duration: "6 hours", resourceUrl: "https://www.youtube.com/watch?v=Ej_02ICOIgs", resourceType: "YouTube", completed: false },
    { id: "7", topic: "Python Modules & Packages", duration: "3 hours", resourceUrl: "https://www.youtube.com/watch?v=GxCXiSkm6no", resourceType: "YouTube", completed: false },
    { id: "8", topic: "Working with NumPy & Pandas", duration: "6 hours", resourceUrl: "https://www.youtube.com/watch?v=GPVsHOlRBBI", resourceType: "YouTube", completed: false },
    { id: "9", topic: "Data Visualization (Matplotlib/Seaborn)", duration: "5 hours", resourceUrl: "https://www.youtube.com/watch?v=3Xc3CA655Y4", resourceType: "YouTube", completed: false },
    { id: "10", topic: "API Integration & Web Scraping", duration: "5 hours", resourceUrl: "https://www.youtube.com/watch?v=XVv6mJpFOb0", resourceType: "YouTube", completed: false },
    { id: "11", topic: "Database Operations (SQLite/PostgreSQL)", duration: "4 hours", resourceUrl: "https://www.youtube.com/watch?v=c5OaByFyJz4", resourceType: "YouTube", completed: false },
    { id: "12", topic: "Building Projects & Best Practices", duration: "6 hours", resourceUrl: "https://www.youtube.com/watch?v=8ext9G7xspg", resourceType: "YouTube", completed: false },
  ],
  "Data Science": [
    { id: "1", topic: "Introduction to Data Science & Statistics", duration: "4 hours", resourceUrl: "https://www.youtube.com/watch?v=ua-CiDNNj30", resourceType: "YouTube", completed: false },
    { id: "2", topic: "Python for Data Science Setup", duration: "3 hours", resourceUrl: "https://www.youtube.com/watch?v=LHBE6Q9XlzI", resourceType: "YouTube", completed: false },
    { id: "3", topic: "NumPy for Numerical Computing", duration: "5 hours", resourceUrl: "https://www.youtube.com/watch?v=QUT1VHiLmmI", resourceType: "YouTube", completed: false },
    { id: "4", topic: "Pandas for Data Manipulation", duration: "6 hours", resourceUrl: "https://www.youtube.com/watch?v=vmEHCJofslg", resourceType: "YouTube", completed: false },
    { id: "5", topic: "Data Visualization (Matplotlib, Seaborn)", duration: "5 hours", resourceUrl: "https://www.youtube.com/watch?v=6GUZXDef2U0", resourceType: "YouTube", completed: false },
    { id: "6", topic: "SQL for Data Analysis", duration: "6 hours", resourceUrl: "https://www.youtube.com/watch?v=HXV3zeQKqGY", resourceType: "YouTube", completed: false },
    { id: "7", topic: "Exploratory Data Analysis (EDA)", duration: "5 hours", resourceUrl: "https://www.youtube.com/watch?v=xi0vhXFPegw", resourceType: "YouTube", completed: false },
    { id: "8", topic: "Machine Learning Fundamentals", duration: "8 hours", resourceUrl: "https://www.youtube.com/watch?v=GwIo3gDZCVQ", resourceType: "YouTube", completed: false },
    { id: "9", topic: "Supervised Learning Algorithms", duration: "7 hours", resourceUrl: "https://www.youtube.com/watch?v=7eh4d6sabA0", resourceType: "YouTube", completed: false },
    { id: "10", topic: "Unsupervised Learning & Clustering", duration: "6 hours", resourceUrl: "https://www.youtube.com/watch?v=IUn8k5zSI6g", resourceType: "YouTube", completed: false },
    { id: "11", topic: "Model Evaluation & Optimization", duration: "5 hours", resourceUrl: "https://www.youtube.com/watch?v=E5RjzSK0fvY", resourceType: "YouTube", completed: false },
    { id: "12", topic: "Real-World Data Science Projects", duration: "10 hours", resourceUrl: "https://www.youtube.com/watch?v=WjeNX_WU5R0", resourceType: "YouTube", completed: false },
  ],
  "AI & Machine Learning": [
    { id: "1", topic: "Introduction to AI & ML Concepts", duration: "4 hours", resourceUrl: "https://www.youtube.com/watch?v=ukzFI9rgwfU", resourceType: "YouTube", completed: false },
    { id: "2", topic: "Python for Machine Learning", duration: "5 hours", resourceUrl: "https://www.youtube.com/watch?v=7eh4d6sabA0", resourceType: "YouTube", completed: false },
    { id: "3", topic: "Mathematics for ML (Linear Algebra, Calculus)", duration: "8 hours", resourceUrl: "https://www.youtube.com/watch?v=0z74b2RLWyY", resourceType: "YouTube", completed: false },
    { id: "4", topic: "Supervised Learning Algorithms", duration: "7 hours", resourceUrl: "https://www.youtube.com/watch?v=45ryDIPHdGg", resourceType: "YouTube", completed: false },
    { id: "5", topic: "Neural Networks Fundamentals", duration: "8 hours", resourceUrl: "https://www.youtube.com/watch?v=aircAruvnKk", resourceType: "YouTube", completed: false },
    { id: "6", topic: "Deep Learning with TensorFlow", duration: "10 hours", resourceUrl: "https://www.youtube.com/watch?v=tPYj3fFJGjk", resourceType: "YouTube", completed: false },
    { id: "7", topic: "Convolutional Neural Networks (CNNs)", duration: "6 hours", resourceUrl: "https://www.youtube.com/watch?v=x_VrgWTKkiM", resourceType: "YouTube", completed: false },
    { id: "8", topic: "Recurrent Neural Networks (RNNs)", duration: "6 hours", resourceUrl: "https://www.youtube.com/watch?v=AsNTP8Kwu80", resourceType: "YouTube", completed: false },
    { id: "9", topic: "Natural Language Processing (NLP)", duration: "8 hours", resourceUrl: "https://www.youtube.com/watch?v=fNxaJsNG3-s", resourceType: "YouTube", completed: false },
    { id: "10", topic: "Computer Vision Projects", duration: "7 hours", resourceUrl: "https://www.youtube.com/watch?v=01sAkU_NvOY", resourceType: "YouTube", completed: false },
    { id: "11", topic: "Model Deployment & MLOps", duration: "6 hours", resourceUrl: "https://www.youtube.com/watch?v=dGAM8t9xAV4", resourceType: "YouTube", completed: false },
    { id: "12", topic: "Building End-to-End ML Projects", duration: "12 hours", resourceUrl: "https://www.youtube.com/watch?v=Rv6UFGNmNZg", resourceType: "YouTube", completed: false },
  ],
  "UI/UX Design": [
    { id: "1", topic: "Design Fundamentals & Principles", duration: "4 hours", resourceUrl: "https://www.youtube.com/watch?v=YiLUYf4HDh4", resourceType: "YouTube", completed: false },
    { id: "2", topic: "Color Theory & Typography", duration: "4 hours", resourceUrl: "https://www.youtube.com/watch?v=AvgCkHrcj90", resourceType: "YouTube", completed: false },
    { id: "3", topic: "User Research & Personas", duration: "5 hours", resourceUrl: "https://www.youtube.com/watch?v=2sMdXMxQ6P8", resourceType: "YouTube", completed: false },
    { id: "4", topic: "Wireframing & Prototyping Basics", duration: "5 hours", resourceUrl: "https://www.youtube.com/watch?v=KnZrypOaVCg", resourceType: "YouTube", completed: false },
    { id: "5", topic: "Figma Fundamentals & Tools", duration: "6 hours", resourceUrl: "https://www.youtube.com/watch?v=FTFaQWZBqQ8", resourceType: "YouTube", completed: false },
    { id: "6", topic: "Creating Design Systems", duration: "6 hours", resourceUrl: "https://www.youtube.com/watch?v=wc5krC28ynQ", resourceType: "YouTube", completed: false },
    { id: "7", topic: "Mobile App Design Best Practices", duration: "5 hours", resourceUrl: "https://www.youtube.com/watch?v=KhpF8jT8h_Q", resourceType: "YouTube", completed: false },
    { id: "8", topic: "Web Design & Responsive Layouts", duration: "6 hours", resourceUrl: "https://www.youtube.com/watch?v=0JCUH5daCCE", resourceType: "YouTube", completed: false },
    { id: "9", topic: "Interaction Design & Micro-animations", duration: "5 hours", resourceUrl: "https://www.youtube.com/watch?v=0fYi8SGA20k", resourceType: "YouTube", completed: false },
    { id: "10", topic: "Usability Testing & Feedback", duration: "4 hours", resourceUrl: "https://www.youtube.com/watch?v=BrIGGMIj-5c", resourceType: "YouTube", completed: false },
    { id: "11", topic: "Portfolio Building for Designers", duration: "4 hours", resourceUrl: "https://www.youtube.com/watch?v=6fPBq3qP2io", resourceType: "YouTube", completed: false },
    { id: "12", topic: "Real-World Design Projects", duration: "10 hours", resourceUrl: "https://www.youtube.com/watch?v=c9Wg6Cb_YlU", resourceType: "YouTube", completed: false },
  ],
  "Graphic Design": [
    { id: "1", topic: "Introduction to Graphic Design", duration: "3 hours", resourceUrl: "https://www.youtube.com/watch?v=9QTCvayLhCA", resourceType: "YouTube", completed: false },
    { id: "2", topic: "Adobe Photoshop Basics", duration: "6 hours", resourceUrl: "https://www.youtube.com/watch?v=IyR_uYsRdPs", resourceType: "YouTube", completed: false },
    { id: "3", topic: "Adobe Illustrator Fundamentals", duration: "6 hours", resourceUrl: "https://www.youtube.com/watch?v=Ib8UBwu3yGA", resourceType: "YouTube", completed: false },
    { id: "4", topic: "Logo Design Principles", duration: "5 hours", resourceUrl: "https://www.youtube.com/watch?v=zOpaRZr8Iu4", resourceType: "YouTube", completed: false },
    { id: "5", topic: "Typography for Designers", duration: "4 hours", resourceUrl: "https://www.youtube.com/watch?v=sByzHoiYFX0", resourceType: "YouTube", completed: false },
    { id: "6", topic: "Color Theory in Design", duration: "4 hours", resourceUrl: "https://www.youtube.com/watch?v=L1CK9bE3H_s", resourceType: "YouTube", completed: false },
    { id: "7", topic: "Layout & Composition", duration: "5 hours", resourceUrl: "https://www.youtube.com/watch?v=a5KYlHNKQB8", resourceType: "YouTube", completed: false },
    { id: "8", topic: "Brand Identity Design", duration: "6 hours", resourceUrl: "https://www.youtube.com/watch?v=l-S2Y3SF3mM", resourceType: "YouTube", completed: false },
    { id: "9", topic: "Print Design & Packaging", duration: "5 hours", resourceUrl: "https://www.youtube.com/watch?v=1-1R5kZKzpQ", resourceType: "YouTube", completed: false },
    { id: "10", topic: "Social Media Graphics", duration: "4 hours", resourceUrl: "https://www.youtube.com/watch?v=Hqn5p4mKYR0", resourceType: "YouTube", completed: false },
    { id: "11", topic: "Portfolio Development", duration: "5 hours", resourceUrl: "https://www.youtube.com/watch?v=gQbwgONmR7w", resourceType: "YouTube", completed: false },
    { id: "12", topic: "Freelancing as a Designer", duration: "4 hours", resourceUrl: "https://www.youtube.com/watch?v=FbRl9qJDGQs", resourceType: "YouTube", completed: false },
  ],
  "Digital Marketing": [
    { id: "1", topic: "Digital Marketing Fundamentals", duration: "4 hours", resourceUrl: "https://www.youtube.com/watch?v=nU-IIXBWlS4", resourceType: "YouTube", completed: false },
    { id: "2", topic: "SEO Basics & Keyword Research", duration: "5 hours", resourceUrl: "https://www.youtube.com/watch?v=DvwS7cV9GmQ", resourceType: "YouTube", completed: false },
    { id: "3", topic: "Content Marketing Strategy", duration: "5 hours", resourceUrl: "https://www.youtube.com/watch?v=W4RZ6gXEXGM", resourceType: "YouTube", completed: false },
    { id: "4", topic: "Social Media Marketing", duration: "6 hours", resourceUrl: "https://www.youtube.com/watch?v=qVJ4ywmPuZw", resourceType: "YouTube", completed: false },
    { id: "5", topic: "Facebook & Instagram Ads", duration: "6 hours", resourceUrl: "https://www.youtube.com/watch?v=qjpOo-PrOg0", resourceType: "YouTube", completed: false },
    { id: "6", topic: "Google Ads & PPC Campaigns", duration: "7 hours", resourceUrl: "https://www.youtube.com/watch?v=FqM1DBfZPig", resourceType: "YouTube", completed: false },
    { id: "7", topic: "Email Marketing Automation", duration: "5 hours", resourceUrl: "https://www.youtube.com/watch?v=FjGVobUIqUM", resourceType: "YouTube", completed: false },
    { id: "8", topic: "Google Analytics & Data Tracking", duration: "6 hours", resourceUrl: "https://www.youtube.com/watch?v=0hWz5qMQoQ0", resourceType: "YouTube", completed: false },
    { id: "9", topic: "Conversion Rate Optimization", duration: "5 hours", resourceUrl: "https://www.youtube.com/watch?v=RJzrjYhQLBo", resourceType: "YouTube", completed: false },
    { id: "10", topic: "Influencer Marketing", duration: "4 hours", resourceUrl: "https://www.youtube.com/watch?v=y2qC0bQxLVg", resourceType: "YouTube", completed: false },
    { id: "11", topic: "Marketing Automation Tools", duration: "5 hours", resourceUrl: "https://www.youtube.com/watch?v=3vOtUoBfKig", resourceType: "YouTube", completed: false },
    { id: "12", topic: "Building a Marketing Portfolio", duration: "4 hours", resourceUrl: "https://www.youtube.com/watch?v=YsPEivoX6BI", resourceType: "YouTube", completed: false },
  ],
  "Cybersecurity": [
    { id: "1", topic: "Introduction to Cybersecurity", duration: "4 hours", resourceUrl: "https://www.youtube.com/watch?v=inWWhr5tnEA", resourceType: "YouTube", completed: false },
    { id: "2", topic: "Network Fundamentals", duration: "6 hours", resourceUrl: "https://www.youtube.com/watch?v=qiQR5rTSshw", resourceType: "YouTube", completed: false },
    { id: "3", topic: "Linux for Security Professionals", duration: "8 hours", resourceUrl: "https://www.youtube.com/watch?v=wBp0Rb-ZJak", resourceType: "YouTube", completed: false },
    { id: "4", topic: "Cryptography Basics", duration: "6 hours", resourceUrl: "https://www.youtube.com/watch?v=jhXCTbFnK8o", resourceType: "YouTube", completed: false },
    { id: "5", topic: "Ethical Hacking & Penetration Testing", duration: "10 hours", resourceUrl: "https://www.youtube.com/watch?v=3Kq1MIfTWCE", resourceType: "YouTube", completed: false },
    { id: "6", topic: "Web Application Security", duration: "7 hours", resourceUrl: "https://www.youtube.com/watch?v=dXbBGmw5v2w", resourceType: "YouTube", completed: false },
    { id: "7", topic: "Malware Analysis", duration: "8 hours", resourceUrl: "https://www.youtube.com/watch?v=Sv8yu12y5zM", resourceType: "YouTube", completed: false },
    { id: "8", topic: "Security Tools (Nmap, Wireshark, Metasploit)", duration: "9 hours", resourceUrl: "https://www.youtube.com/watch?v=TJpPIo1LPQU", resourceType: "YouTube", completed: false },
    { id: "9", topic: "Incident Response & Forensics", duration: "7 hours", resourceUrl: "https://www.youtube.com/watch?v=bOW_7qDrMLY", resourceType: "YouTube", completed: false },
    { id: "10", topic: "Cloud Security Fundamentals", duration: "6 hours", resourceUrl: "https://www.youtube.com/watch?v=b6fSy8XctBs", resourceType: "YouTube", completed: false },
    { id: "11", topic: "Security Certifications (CEH, CompTIA)", duration: "5 hours", resourceUrl: "https://www.youtube.com/watch?v=4Ea7BhPR9P8", resourceType: "YouTube", completed: false },
    { id: "12", topic: "Building a Career in Cybersecurity", duration: "4 hours", resourceUrl: "https://www.youtube.com/watch?v=A2bN6D9HPAI", resourceType: "YouTube", completed: false },
  ],
};

const LearningRoadmap = () => {
  const [roadmaps, setRoadmaps] = useState<Roadmap[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const saved = localStorage.getItem("learningRoadmaps");
    const skillTestResults = localStorage.getItem("lastSkillTestResult");
    
    if (saved) {
      setRoadmaps(JSON.parse(saved));
    } else if (skillTestResults) {
      // Generate roadmaps based on skill test results
      const testData = JSON.parse(skillTestResults);
      const recommendedSkills = testData.recommendedSkills || [];
      
      const initial: Roadmap[] = recommendedSkills
        .filter((skill: string) => SAMPLE_ROADMAPS[skill])
        .map((skill: string) => ({
          skillName: skill,
          steps: SAMPLE_ROADMAPS[skill],
        }));
      
      // Add some default roadmaps if test results don't match
      if (initial.length === 0) {
        Object.entries(SAMPLE_ROADMAPS).slice(0, 3).forEach(([skill, steps]) => {
          initial.push({ skillName: skill, steps });
        });
      }
      
      setRoadmaps(initial);
      localStorage.setItem("learningRoadmaps", JSON.stringify(initial));
    } else {
      // Initialize with sample roadmaps
      const initial: Roadmap[] = Object.entries(SAMPLE_ROADMAPS).slice(0, 3).map(([skill, steps]) => ({
        skillName: skill,
        steps,
      }));
      setRoadmaps(initial);
      localStorage.setItem("learningRoadmaps", JSON.stringify(initial));
    }
  }, []);

  const toggleStepCompletion = (roadmapIndex: number, stepId: string) => {
    const updated = [...roadmaps];
    const step = updated[roadmapIndex].steps.find(s => s.id === stepId);
    if (step) {
      step.completed = !step.completed;
      setRoadmaps(updated);
      localStorage.setItem("learningRoadmaps", JSON.stringify(updated));
      
      toast({
        title: step.completed ? "Step Completed! 🎉" : "Step Unmarked",
        description: step.completed ? "Great progress!" : "Keep going!",
      });
    }
  };

  const calculateProgress = (steps: RoadmapStep[]) => {
    const completed = steps.filter(s => s.completed).length;
    return (completed / steps.length) * 100;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Your Personalized Learning Roadmaps
          </h1>
          <p className="text-muted-foreground text-base md:text-lg">
            Complete, step-by-step learning paths with 10+ comprehensive lessons. Track your progress and master new skills systematically.
          </p>
        </div>

        {roadmaps.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <BookOpen className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <p className="text-lg text-muted-foreground mb-4">No roadmaps yet. Take a skill test to get personalized recommendations!</p>
              <Button asChild>
                <a href="/skills">Take Skill Test</a>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-8">
            {roadmaps.map((roadmap, roadmapIndex) => {
              const progress = calculateProgress(roadmap.steps);
              return (
                <Card key={roadmapIndex} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardHeader className="bg-gradient-to-r from-primary/10 to-accent/10">
                    <CardTitle className="text-xl md:text-2xl">{roadmap.skillName}</CardTitle>
                    <CardDescription className="text-sm md:text-base">
                      {roadmap.steps.filter(s => s.completed).length} of {roadmap.steps.length} comprehensive steps completed
                    </CardDescription>
                    <div className="mt-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="font-medium">Progress</span>
                        <span className="text-primary font-bold">{Math.round(progress)}%</span>
                      </div>
                      <Progress value={progress} />
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      {roadmap.steps.map((step, stepIndex) => (
                        <div
                          key={step.id}
                          className={`flex flex-col md:flex-row items-start gap-4 p-4 rounded-lg border transition-all ${
                            step.completed ? "bg-muted/50 border-primary/20" : "bg-card hover:bg-muted/30"
                          }`}
                        >
                          <button
                            onClick={() => toggleStepCompletion(roadmapIndex, step.id)}
                            className="mt-1 focus:outline-none"
                          >
                            {step.completed ? (
                              <CheckCircle2 className="h-6 w-6 text-primary" />
                            ) : (
                              <Circle className="h-6 w-6 text-muted-foreground" />
                            )}
                          </button>
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-col sm:flex-row items-start justify-between gap-3">
                              <div className="flex-1">
                                <h4 className={`font-semibold mb-2 text-sm md:text-base ${step.completed ? "line-through text-muted-foreground" : ""}`}>
                                  Step {stepIndex + 1}: {step.topic}
                                </h4>
                                <div className="flex flex-wrap gap-2 items-center">
                                  <Badge variant="secondary" className="text-xs">
                                    ⏱️ {step.duration}
                                  </Badge>
                                  <Badge variant="outline" className="text-xs">
                                    📚 {step.resourceType}
                                  </Badge>
                                </div>
                              </div>
                              <Button
                                variant="default"
                                size="sm"
                                asChild
                                className="shrink-0 w-full sm:w-auto"
                              >
                                <a href={step.resourceUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                                  Start Learning <ExternalLink className="h-3 w-3" />
                                </a>
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default LearningRoadmap;
