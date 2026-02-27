import { Link } from "react-router-dom";
import { ArrowRight, Target, Lightbulb, FileText, TrendingUp, Users, Award, Brain, Briefcase, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import { useEffect, useState } from "react";

const Index = () => {
  const [stats, setStats] = useState({
    users: 0,
    skills: 0,
    resumes: 0,
    careers: 0
  });

  const [headlineIndex, setHeadlineIndex] = useState(0);
  const headlines = [
    "Discover Your Career Path",
    "Learn Trending Skills",
    "Build Professional Resume",
    "Shape Your Future"
  ];

  useEffect(() => {
    // Animate counters
    const targetStats = { users: 15420, skills: 8350, resumes: 12890, careers: 450 };
    const duration = 2000;
    const steps = 60;
    const increment = {
      users: targetStats.users / steps,
      skills: targetStats.skills / steps,
      resumes: targetStats.resumes / steps,
      careers: targetStats.careers / steps
    };

    let currentStep = 0;
    const timer = setInterval(() => {
      if (currentStep < steps) {
        setStats({
          users: Math.floor(increment.users * currentStep),
          skills: Math.floor(increment.skills * currentStep),
          resumes: Math.floor(increment.resumes * currentStep),
          careers: Math.floor(increment.careers * currentStep)
        });
        currentStep++;
      } else {
        setStats(targetStats);
        clearInterval(timer);
      }
    }, duration / steps);

    // Rotate headlines
    const headlineTimer = setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % headlines.length);
    }, 3000);

    return () => {
      clearInterval(timer);
      clearInterval(headlineTimer);
    };
  }, []);
  const features = [
    {
      icon: Target,
      title: "Career Guidance",
      description: "Explore career paths tailored to Science, Commerce, and Arts streams",
      link: "/career-path",
      color: "from-primary to-primary-dark"
    },
    {
      icon: Lightbulb,
      title: "Skill Development",
      description: "Discover trending skills and take interactive tests to find your strengths",
      link: "/skill-hub",
      color: "from-accent to-primary"
    },
    {
      icon: FileText,
      title: "Resume Builder",
      description: "Create professional resumes and get AI-powered feedback instantly",
      link: "/resume",
      color: "from-secondary to-secondary-dark"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10 min-h-[90vh] flex items-center">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20 animate-pulse"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/30 rounded-full blur-3xl animate-float-delayed"></div>
        </div>

        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-5xl mx-auto text-center space-y-8 animate-fade-in">
            {/* Main Tagline */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent leading-tight">
                SkillConnect
              </h1>
              <p className="text-2xl md:text-3xl text-foreground/90 font-medium">
                Your AI Mentor for Careers, Skills & Growth
              </p>
            </div>

            {/* Rotating Headline */}
            <div className="h-16 flex items-center justify-center">
              <h2 className="text-xl md:text-2xl text-muted-foreground animate-fade-in" key={headlineIndex}>
                {headlines[headlineIndex]}
              </h2>
            </div>

            {/* Career Domain Icons */}
            <div className="flex flex-wrap gap-6 justify-center py-6">
              <div className="flex flex-col items-center gap-2 hover-scale cursor-pointer">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Brain className="w-8 h-8 text-primary" />
                </div>
                <span className="text-sm text-muted-foreground">Tech</span>
              </div>
              <div className="flex flex-col items-center gap-2 hover-scale cursor-pointer">
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                  <Briefcase className="w-8 h-8 text-accent" />
                </div>
                <span className="text-sm text-muted-foreground">Business</span>
              </div>
              <div className="flex flex-col items-center gap-2 hover-scale cursor-pointer">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <GraduationCap className="w-8 h-8 text-primary" />
                </div>
                <span className="text-sm text-muted-foreground">Design</span>
              </div>
              <div className="flex flex-col items-center gap-2 hover-scale cursor-pointer">
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                  <Users className="w-8 h-8 text-accent" />
                </div>
                <span className="text-sm text-muted-foreground">Marketing</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center pt-4">
              <Button size="lg" asChild className="group">
                <Link to="/career-path">
                  Explore Careers
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/skill-hub">Start Skill Test</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/resume">Build Resume</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center space-y-2 animate-fade-in">
              <div className="text-4xl font-bold text-primary">{stats.users.toLocaleString()}+</div>
              <div className="text-sm text-muted-foreground flex items-center justify-center gap-2">
                <Users className="w-4 h-4" />
                Users Connected
              </div>
            </div>
            <div className="text-center space-y-2 animate-fade-in">
              <div className="text-4xl font-bold text-accent">{stats.skills.toLocaleString()}+</div>
              <div className="text-sm text-muted-foreground flex items-center justify-center gap-2">
                <Brain className="w-4 h-4" />
                Skills Learned
              </div>
            </div>
            <div className="text-center space-y-2 animate-fade-in">
              <div className="text-4xl font-bold text-primary">{stats.resumes.toLocaleString()}+</div>
              <div className="text-sm text-muted-foreground flex items-center justify-center gap-2">
                <FileText className="w-4 w-4" />
                Resumes Built
              </div>
            </div>
            <div className="text-center space-y-2 animate-fade-in">
              <div className="text-4xl font-bold text-accent">{stats.careers.toLocaleString()}+</div>
              <div className="text-sm text-muted-foreground flex items-center justify-center gap-2">
                <Target className="w-4 h-4" />
                Careers Explored
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mini AI Demo Preview */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 border border-border/50 shadow-lg">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 space-y-3">
                  <p className="text-lg font-medium">AI Career Assistant</p>
                  <div className="bg-background/50 rounded-lg p-4 animate-fade-in">
                    <p className="text-muted-foreground typing-animation">
                      Hey! I can help you find your ideal career path. Let's discover which skills match your interests and goals.
                    </p>
                  </div>
                  <Button asChild variant="outline" className="w-full">
                    <Link to="/recommendations">
                      Chat with AI Assistant
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Three Pillars of Your Success
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to launch and advance your career in one platform
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Link key={index} to={feature.link}>
                  <Card className="p-8 h-full hover:shadow-lg transition-all hover:-translate-y-2 group cursor-pointer">
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground mb-4">{feature.description}</p>
                    <div className="flex items-center text-primary font-medium group-hover:gap-2 transition-all">
                      Learn more
                      <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="p-12 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/10">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">
                Our Mission
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                "We believe every student deserves clarity, confidence, and direction in their career journey. 
                SkillConnect empowers you with personalized guidance, trending skill insights, and professional 
                tools to turn your dreams into reality."
              </p>
              <div className="pt-6">
                <Link to="/career-path">
                  <Button size="lg" className="group">
                    Start Your Journey
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/50 py-12 border-t">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Target className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl">SkillConnect</span>
            </div>
            <p className="text-muted-foreground text-center">
              © 2025 SkillConnect. Empowering careers, one skill at a time.
            </p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">About</a>
              <a href="#" className="hover:text-primary transition-colors">Contact</a>
              <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
