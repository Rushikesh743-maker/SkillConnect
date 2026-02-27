import { useState, useRef } from "react";
import { FileText, Download, CheckCircle, AlertCircle, Upload, Camera } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Navigation from "@/components/Navigation";
import { useToast } from "@/hooks/use-toast";
import jsPDF from "jspdf";

const ResumeBuilder = () => {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [resumeData, setResumeData] = useState({
    name: "",
    email: "",
    phone: "",
    linkedin: "",
    portfolio: "",
    summary: "",
    education: "",
    experience: "",
    skills: "",
    projects: "",
    certifications: "",
    languages: "",
    achievements: "",
    interests: "",
    references: ""
  });
  const [photoUrl, setPhotoUrl] = useState<string>("");

  const [analysis, setAnalysis] = useState<string | null>(null);

  const calculateStrength = () => {
    let score = 0;
    if (resumeData.name) score += 10;
    if (resumeData.email) score += 8;
    if (resumeData.phone) score += 7;
    if (resumeData.summary) score += 10;
    if (resumeData.education) score += 15;
    if (resumeData.skills) score += 15;
    if (resumeData.experience) score += 15;
    if (resumeData.projects) score += 10;
    if (resumeData.certifications) score += 5;
    if (resumeData.languages) score += 3;
    if (resumeData.achievements) score += 2;
    
    if (score >= 80) return { label: "Strong", color: "text-green-500", icon: CheckCircle };
    if (score >= 50) return { label: "Good", color: "text-yellow-500", icon: AlertCircle };
    return { label: "Needs Improvement", color: "text-red-500", icon: AlertCircle };
  };

  const handleAnalyze = () => {
    const strength = calculateStrength();
    const tips = [];
    
    if (!resumeData.experience) tips.push("Add work experience or internships");
    if (!resumeData.projects) tips.push("Include projects to showcase practical skills");
    if (!resumeData.certifications) tips.push("Add relevant certifications");
    if (resumeData.skills.split(',').length < 5) tips.push("List at least 5 relevant skills");
    
    setAnalysis(tips.join(", "));
    
    toast({
      title: `Resume Strength: ${strength.label}`,
      description: tips.length > 0 ? "Check suggestions below" : "Your resume looks great!",
    });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setPhotoUrl(event.target?.result as string);
      };
      reader.readAsDataURL(file);
      toast({
        title: "Photo uploaded",
        description: "Your photo has been added to the resume",
      });
    }
  };

  const handleDownload = () => {
    if (!resumeData.name || !resumeData.email) {
      toast({
        title: "Missing Information",
        description: "Please fill in at least your name and email",
        variant: "destructive"
      });
      return;
    }

    const doc = new jsPDF();
    let yPos = 20;

    // Add photo if available
    if (photoUrl) {
      doc.addImage(photoUrl, 'JPEG', 165, 10, 30, 30);
    }

    // Header - Name and Contact
    doc.setFontSize(24);
    doc.setFont("helvetica", "bold");
    doc.text(resumeData.name, 20, yPos);
    yPos += 10;

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(`${resumeData.email} | ${resumeData.phone}`, 20, yPos);
    yPos += 5;
    if (resumeData.linkedin || resumeData.portfolio) {
      doc.text(`${resumeData.linkedin || ''} ${resumeData.portfolio ? '| ' + resumeData.portfolio : ''}`, 20, yPos);
      yPos += 10;
    } else {
      yPos += 5;
    }

    // Helper function to add section
    const addSection = (title: string, content: string) => {
      if (!content) return;
      
      if (yPos > 250) {
        doc.addPage();
        yPos = 20;
      }

      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      doc.text(title, 20, yPos);
      yPos += 2;
      doc.line(20, yPos, 190, yPos);
      yPos += 6;

      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      const lines = doc.splitTextToSize(content, 170);
      doc.text(lines, 20, yPos);
      yPos += lines.length * 5 + 5;
    };

    // Add sections
    addSection("PROFESSIONAL SUMMARY", resumeData.summary);
    addSection("EDUCATION", resumeData.education);
    addSection("SKILLS", resumeData.skills);
    addSection("WORK EXPERIENCE", resumeData.experience);
    addSection("PROJECTS", resumeData.projects);
    addSection("CERTIFICATIONS", resumeData.certifications);
    addSection("LANGUAGES", resumeData.languages);
    addSection("ACHIEVEMENTS", resumeData.achievements);
    addSection("INTERESTS", resumeData.interests);
    addSection("REFERENCES", resumeData.references);

    doc.save(`${resumeData.name.replace(/\s+/g, '_')}_Resume.pdf`);
    
    toast({
      title: "Download Complete",
      description: "Your resume has been downloaded as PDF",
    });
  };

  const strength = calculateStrength();
  const StrengthIcon = strength.icon;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-accent/10 rounded-full">
            <FileText className="w-5 h-5 text-accent" />
            <span className="text-sm font-medium text-accent">Resume Builder</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
            Build Your Professional Resume
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Create a standout resume and get AI-powered feedback
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Photo Upload Section */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-6">Profile Photo</h2>
              <div className="flex items-center gap-6">
                <div className="relative">
                  {photoUrl ? (
                    <img 
                      src={photoUrl} 
                      alt="Profile" 
                      className="w-32 h-32 rounded-full object-cover border-4 border-primary/20"
                    />
                  ) : (
                    <div className="w-32 h-32 rounded-full bg-muted flex items-center justify-center border-4 border-primary/20">
                      <Camera className="w-12 h-12 text-muted-foreground" />
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground mb-3">
                    Upload a professional photo for your resume (optional)
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                  <div className="flex gap-2">
                    <Button 
                      onClick={() => fileInputRef.current?.click()}
                      variant="outline"
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      {photoUrl ? "Change Photo" : "Upload Photo"}
                    </Button>
                    {photoUrl && (
                      <Button 
                        onClick={() => setPhotoUrl("")}
                        variant="ghost"
                      >
                        Remove
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-6">Personal Information</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name *</label>
                  <Input value={resumeData.name} onChange={(e) => setResumeData({...resumeData, name: e.target.value})} placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email *</label>
                  <Input type="email" value={resumeData.email} onChange={(e) => setResumeData({...resumeData, email: e.target.value})} placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Phone *</label>
                  <Input value={resumeData.phone} onChange={(e) => setResumeData({...resumeData, phone: e.target.value})} placeholder="+91 9876543210" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">LinkedIn</label>
                  <Input value={resumeData.linkedin} onChange={(e) => setResumeData({...resumeData, linkedin: e.target.value})} placeholder="linkedin.com/in/yourname" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium mb-2">Portfolio/Website</label>
                  <Input value={resumeData.portfolio} onChange={(e) => setResumeData({...resumeData, portfolio: e.target.value})} placeholder="yourportfolio.com" />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-6">Summary *</h2>
              <Textarea value={resumeData.summary} onChange={(e) => setResumeData({...resumeData, summary: e.target.value})} placeholder="Brief professional summary..." rows={3} />
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-6">Education *</h2>
              <Textarea value={resumeData.education} onChange={(e) => setResumeData({...resumeData, education: e.target.value})} placeholder="B.Tech in Computer Science&#10;XYZ University (2020-2024)&#10;CGPA: 8.5/10" rows={4} />
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-6">Skills *</h2>
              <Textarea value={resumeData.skills} onChange={(e) => setResumeData({...resumeData, skills: e.target.value})} placeholder="Python, JavaScript, React, Node.js, SQL, Git" rows={3} />
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-6">Experience</h2>
              <Textarea value={resumeData.experience} onChange={(e) => setResumeData({...resumeData, experience: e.target.value})} placeholder="Software Intern at ABC Corp&#10;June 2023 - Aug 2023&#10;- Developed web applications" rows={5} />
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-6">Projects</h2>
              <Textarea value={resumeData.projects} onChange={(e) => setResumeData({...resumeData, projects: e.target.value})} placeholder="E-commerce Website&#10;Built using MERN stack" rows={4} />
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-6">Certifications</h2>
              <Textarea value={resumeData.certifications} onChange={(e) => setResumeData({...resumeData, certifications: e.target.value})} placeholder="AWS Certified - 2024" rows={3} />
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-6">Additional Details</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Languages</label>
                  <Input value={resumeData.languages} onChange={(e) => setResumeData({...resumeData, languages: e.target.value})} placeholder="English, Hindi, Spanish" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Achievements</label>
                  <Textarea value={resumeData.achievements} onChange={(e) => setResumeData({...resumeData, achievements: e.target.value})} placeholder="Awards and recognitions" rows={2} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Interests</label>
                  <Input value={resumeData.interests} onChange={(e) => setResumeData({...resumeData, interests: e.target.value})} placeholder="Photography, Coding" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">References</label>
                  <Textarea value={resumeData.references} onChange={(e) => setResumeData({...resumeData, references: e.target.value})} placeholder="Available upon request" rows={2} />
                </div>
              </div>
            </Card>
          </div>

          {/* Analysis Section */}
          <div className="space-y-6">
            <Card className="p-6 sticky top-4">
              <h3 className="text-xl font-bold mb-4">Resume Strength</h3>
              
              <div className="flex items-center gap-3 mb-6">
                <StrengthIcon className={`w-8 h-8 ${strength.color}`} />
                <span className={`text-2xl font-bold ${strength.color}`}>
                  {strength.label}
                </span>
              </div>

              <Button 
                onClick={handleAnalyze} 
                className="w-full mb-4"
                variant="default"
              >
                Analyze Resume
              </Button>

              {analysis && (
                <div className="p-4 bg-muted rounded-lg mb-4">
                  <h4 className="font-semibold mb-2">Suggestions:</h4>
                  <p className="text-sm text-muted-foreground">{analysis}</p>
                </div>
              )}

              <Button 
                onClick={handleDownload} 
                variant="secondary"
                className="w-full"
              >
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>

              <div className="mt-6 pt-6 border-t">
                <h4 className="font-semibold mb-3">Tips for Strong Resume:</h4>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>✓ Use action verbs (Developed, Managed, Led)</li>
                  <li>✓ Quantify achievements with numbers</li>
                  <li>✓ Keep it to 1-2 pages</li>
                  <li>✓ Tailor for each job application</li>
                  <li>✓ Proofread for errors</li>
                </ul>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ResumeBuilder;
