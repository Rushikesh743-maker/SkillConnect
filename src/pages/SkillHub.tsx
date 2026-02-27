import { useState } from "react";
import { Lightbulb, Code, Palette, Briefcase, Heart, Sparkles, ExternalLink, X, CheckCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import Navigation from "@/components/Navigation";
import { GuestBanner } from "@/components/GuestBanner";
import skillsImg from "@/assets/skills-illustration.jpg";

type SkillDetail = {
  name: string;
  description: string;
  difficulty: string;
  relevance: string;
  learningPath: string[];
  careerOptions: string[];
  avgSalary: string;
};

type TestQuestion = {
  question: string;
  options: string[];
};

const SkillHub = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<SkillDetail | null>(null);
  const [showTest, setShowTest] = useState<number | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [testComplete, setTestComplete] = useState(false);

  const categories = [
    { id: "technical", name: "Technical", icon: Code, color: "from-blue-500 to-cyan-500" },
    { id: "creative", name: "Creative", icon: Palette, color: "from-purple-500 to-pink-500" },
    { id: "business", name: "Business", icon: Briefcase, color: "from-green-500 to-emerald-500" },
    { id: "soft", name: "Soft Skills", icon: Heart, color: "from-orange-500 to-red-500" },
    { id: "future", name: "AI & Future", icon: Sparkles, color: "from-indigo-500 to-purple-500" }
  ];

  const skillDetails: { [key: string]: SkillDetail } = {
    "Python Programming": {
      name: "Python Programming",
      description: "Python is a versatile, beginner-friendly programming language used in web development, data science, AI, automation, and more.",
      difficulty: "Beginner",
      relevance: "High Demand",
      learningPath: ["Basic Syntax", "Data Structures", "OOP Concepts", "Libraries (NumPy, Pandas)", "Projects"],
      careerOptions: ["Software Developer", "Data Analyst", "Machine Learning Engineer", "Backend Developer"],
      avgSalary: "₹6-15 LPA"
    },
    "Web Development": {
      name: "Web Development",
      description: "Build responsive websites and web applications using HTML, CSS, JavaScript, and modern frameworks like React.",
      difficulty: "Beginner",
      relevance: "High Demand",
      learningPath: ["HTML/CSS", "JavaScript", "React/Vue", "Backend (Node.js)", "Databases"],
      careerOptions: ["Frontend Developer", "Full Stack Developer", "Web Designer"],
      avgSalary: "₹5-18 LPA"
    },
    "Data Analysis": {
      name: "Data Analysis",
      description: "Extract insights from data using statistical methods, SQL, Excel, and visualization tools like Tableau and Power BI.",
      difficulty: "Intermediate",
      relevance: "High Demand",
      learningPath: ["Statistics Basics", "Excel/SQL", "Python/R", "Data Visualization", "Business Intelligence"],
      careerOptions: ["Data Analyst", "Business Analyst", "Data Scientist"],
      avgSalary: "₹7-20 LPA"
    },
    "Mobile App Development": {
      name: "Mobile App Development",
      description: "Create mobile applications for iOS and Android using React Native, Flutter, or native development.",
      difficulty: "Intermediate",
      relevance: "Growing",
      learningPath: ["Programming Basics", "UI/UX Design", "React Native/Flutter", "APIs", "App Deployment"],
      careerOptions: ["Mobile Developer", "App Developer", "Cross-Platform Developer"],
      avgSalary: "₹6-18 LPA"
    },
    "Cloud Computing (AWS)": {
      name: "Cloud Computing (AWS)",
      description: "Master cloud infrastructure, deployment, and management using Amazon Web Services (AWS).",
      difficulty: "Intermediate",
      relevance: "High Demand",
      learningPath: ["Cloud Basics", "AWS Services", "DevOps", "Security", "Certifications"],
      careerOptions: ["Cloud Engineer", "DevOps Engineer", "Solutions Architect"],
      avgSalary: "₹8-25 LPA"
    },
    "Cybersecurity": {
      name: "Cybersecurity",
      description: "Protect systems, networks, and data from cyber threats and attacks.",
      difficulty: "Advanced",
      relevance: "High Demand",
      learningPath: ["Networking Basics", "Security Protocols", "Ethical Hacking", "Penetration Testing", "Certifications"],
      careerOptions: ["Security Analyst", "Ethical Hacker", "Security Consultant"],
      avgSalary: "₹8-30 LPA"
    },
    "Graphic Design": {
      name: "Graphic Design",
      description: "Create visual content using design software like Adobe Photoshop, Illustrator, and InDesign for various media.",
      difficulty: "Beginner",
      relevance: "Steady",
      learningPath: ["Design Basics", "Adobe Creative Suite", "Typography", "Brand Identity", "Portfolio Building"],
      careerOptions: ["Graphic Designer", "Brand Designer", "Visual Designer"],
      avgSalary: "₹3-12 LPA"
    },
    "Video Editing": {
      name: "Video Editing",
      description: "Edit and produce video content using software like Adobe Premiere Pro, Final Cut Pro, and DaVinci Resolve.",
      difficulty: "Intermediate",
      relevance: "Growing",
      learningPath: ["Video Basics", "Editing Software", "Color Grading", "Audio Editing", "Motion Graphics"],
      careerOptions: ["Video Editor", "Motion Graphics Designer", "Content Creator"],
      avgSalary: "₹4-15 LPA"
    },
    "Content Writing": {
      name: "Content Writing",
      description: "Write engaging content for websites, blogs, social media, and marketing materials.",
      difficulty: "Beginner",
      relevance: "High Demand",
      learningPath: ["Writing Basics", "SEO Writing", "Copywriting", "Research Skills", "Portfolio Building"],
      careerOptions: ["Content Writer", "Copywriter", "Technical Writer"],
      avgSalary: "₹3-10 LPA"
    },
    "Photography": {
      name: "Photography",
      description: "Capture professional-quality photographs for various purposes including portraits, events, and commercial work.",
      difficulty: "Beginner",
      relevance: "Steady",
      learningPath: ["Camera Basics", "Composition", "Lighting", "Post-Processing", "Business Skills"],
      careerOptions: ["Photographer", "Wedding Photographer", "Commercial Photographer"],
      avgSalary: "₹3-12 LPA"
    },
    "3D Animation": {
      name: "3D Animation",
      description: "Create 3D models and animations using software like Blender, Maya, and 3ds Max for games, films, and advertising.",
      difficulty: "Advanced",
      relevance: "Growing",
      learningPath: ["3D Basics", "Modeling", "Rigging", "Animation", "Rendering"],
      careerOptions: ["3D Animator", "Character Animator", "VFX Artist"],
      avgSalary: "₹5-20 LPA"
    },
    "Project Management": {
      name: "Project Management",
      description: "Plan, execute, and oversee projects using methodologies like Agile, Scrum, and traditional project management.",
      difficulty: "Intermediate",
      relevance: "High Demand",
      learningPath: ["PM Basics", "Agile/Scrum", "Tools (Jira, Asana)", "Communication", "Certifications (PMP)"],
      careerOptions: ["Project Manager", "Scrum Master", "Program Manager"],
      avgSalary: "₹8-25 LPA"
    },
    "Financial Analysis": {
      name: "Financial Analysis",
      description: "Analyze financial data to guide investment decisions and business strategy using Excel, financial modeling, and analytics.",
      difficulty: "Intermediate",
      relevance: "Steady",
      learningPath: ["Accounting Basics", "Financial Modeling", "Excel", "Valuation", "Certifications (CFA)"],
      careerOptions: ["Financial Analyst", "Investment Analyst", "Corporate Finance"],
      avgSalary: "₹6-20 LPA"
    },
    "Business Analytics": {
      name: "Business Analytics",
      description: "Use data and statistical methods to analyze business performance and drive strategic decisions.",
      difficulty: "Intermediate",
      relevance: "High Demand",
      learningPath: ["Statistics", "SQL", "Data Visualization", "Business Intelligence", "Predictive Analytics"],
      careerOptions: ["Business Analyst", "Data Analyst", "Analytics Consultant"],
      avgSalary: "₹6-22 LPA"
    },
    "Sales & Negotiation": {
      name: "Sales & Negotiation",
      description: "Master the art of selling products/services and negotiating deals to drive business growth.",
      difficulty: "Beginner",
      relevance: "Steady",
      learningPath: ["Sales Fundamentals", "Communication", "CRM Tools", "Negotiation", "Relationship Building"],
      careerOptions: ["Sales Manager", "Business Development", "Account Manager"],
      avgSalary: "₹5-18 LPA"
    },
    "Entrepreneurship": {
      name: "Entrepreneurship",
      description: "Learn to start, manage, and grow your own business from idea to execution.",
      difficulty: "Advanced",
      relevance: "Growing",
      learningPath: ["Business Planning", "Market Research", "Funding", "Operations", "Scaling"],
      careerOptions: ["Founder", "Startup CEO", "Business Owner"],
      avgSalary: "₹Varies (5-50+ LPA)"
    },
    "Communication": {
      name: "Communication",
      description: "Master effective verbal, written, and interpersonal communication skills essential for any career.",
      difficulty: "Beginner",
      relevance: "Essential",
      learningPath: ["Active Listening", "Public Speaking", "Written Communication", "Presentation Skills", "Conflict Resolution"],
      careerOptions: ["Any Professional Role", "Communications Manager", "Trainer"],
      avgSalary: "₹Skill Enhancement"
    },
    "Leadership": {
      name: "Leadership",
      description: "Develop skills to lead teams, make strategic decisions, and inspire others to achieve goals.",
      difficulty: "Intermediate",
      relevance: "Essential",
      learningPath: ["Leadership Styles", "Team Management", "Decision Making", "Emotional Intelligence", "Coaching"],
      careerOptions: ["Team Lead", "Manager", "Director"],
      avgSalary: "₹Skill Enhancement"
    },
    "Time Management": {
      name: "Time Management",
      description: "Learn to prioritize tasks, manage schedules, and boost productivity in professional and personal life.",
      difficulty: "Beginner",
      relevance: "Essential",
      learningPath: ["Prioritization", "Goal Setting", "Planning Tools", "Avoiding Distractions", "Work-Life Balance"],
      careerOptions: ["Universal Skill", "Productivity Coach"],
      avgSalary: "₹Skill Enhancement"
    },
    "Critical Thinking": {
      name: "Critical Thinking",
      description: "Develop analytical and logical thinking skills to solve complex problems and make informed decisions.",
      difficulty: "Intermediate",
      relevance: "Essential",
      learningPath: ["Logic & Reasoning", "Problem Analysis", "Decision Making", "Bias Recognition", "Creative Solutions"],
      careerOptions: ["Analyst", "Consultant", "Researcher"],
      avgSalary: "₹Skill Enhancement"
    },
    "Teamwork": {
      name: "Teamwork",
      description: "Learn to collaborate effectively with diverse teams and contribute to shared goals.",
      difficulty: "Beginner",
      relevance: "Essential",
      learningPath: ["Collaboration", "Active Listening", "Conflict Resolution", "Cultural Awareness", "Accountability"],
      careerOptions: ["Any Team Role", "Team Lead"],
      avgSalary: "₹Skill Enhancement"
    },
    "Problem Solving": {
      name: "Problem Solving",
      description: "Master techniques to identify, analyze, and resolve complex challenges in any field.",
      difficulty: "Intermediate",
      relevance: "Essential",
      learningPath: ["Root Cause Analysis", "Brainstorming", "Decision Making", "Implementation", "Continuous Improvement"],
      careerOptions: ["Consultant", "Engineer", "Manager"],
      avgSalary: "₹Skill Enhancement"
    },
    "Artificial Intelligence": {
      name: "Artificial Intelligence",
      description: "Build intelligent systems using machine learning, deep learning, and neural networks.",
      difficulty: "Advanced",
      relevance: "High Demand",
      learningPath: ["Python/Math", "ML Algorithms", "Deep Learning", "Neural Networks", "AI Applications"],
      careerOptions: ["AI Engineer", "ML Scientist", "Research Scientist"],
      avgSalary: "₹12-40 LPA"
    },
    "Machine Learning": {
      name: "Machine Learning",
      description: "Develop algorithms that enable computers to learn from data and make predictions.",
      difficulty: "Advanced",
      relevance: "High Demand",
      learningPath: ["Statistics", "Python", "Algorithms", "Model Training", "Deployment"],
      careerOptions: ["ML Engineer", "Data Scientist", "AI Researcher"],
      avgSalary: "₹10-35 LPA"
    },
    "Blockchain": {
      name: "Blockchain",
      description: "Learn decentralized technologies, smart contracts, and cryptocurrency development.",
      difficulty: "Advanced",
      relevance: "Emerging",
      learningPath: ["Blockchain Basics", "Smart Contracts", "Solidity", "Web3", "dApp Development"],
      careerOptions: ["Blockchain Developer", "Crypto Analyst", "Web3 Engineer"],
      avgSalary: "₹8-30 LPA"
    },
    "Prompt Engineering": {
      name: "Prompt Engineering",
      description: "Master the art of crafting effective prompts for AI models to generate desired outputs and build AI-powered applications.",
      difficulty: "Beginner",
      relevance: "High Demand",
      learningPath: ["AI Basics", "Language Models", "Prompt Design", "Testing & Iteration", "AI Integration"],
      careerOptions: ["AI Product Manager", "Prompt Engineer", "AI Solutions Architect"],
      avgSalary: "₹8-25 LPA"
    },
    "Data Science": {
      name: "Data Science",
      description: "Extract insights from data using statistics, machine learning, and programming.",
      difficulty: "Advanced",
      relevance: "High Demand",
      learningPath: ["Statistics", "Python/R", "Data Analysis", "ML", "Communication"],
      careerOptions: ["Data Scientist", "ML Engineer", "Analytics Lead"],
      avgSalary: "₹10-35 LPA"
    },
    "IoT Development": {
      name: "IoT Development",
      description: "Build connected devices and systems that communicate over the internet.",
      difficulty: "Intermediate",
      relevance: "Growing",
      learningPath: ["Electronics Basics", "Sensors", "Programming", "Cloud Integration", "Protocols"],
      careerOptions: ["IoT Engineer", "Embedded Systems Developer", "Smart Device Developer"],
      avgSalary: "₹6-20 LPA"
    },
    "AI/ML": {
      name: "Artificial Intelligence & Machine Learning",
      description: "Build intelligent systems that can learn from data and make predictions or decisions.",
      difficulty: "Advanced",
      relevance: "High Demand",
      learningPath: ["Python", "Statistics", "ML Algorithms", "Deep Learning", "Model Deployment"],
      careerOptions: ["ML Engineer", "AI Researcher", "Data Scientist"],
      avgSalary: "₹10-35 LPA"
    },
    "Cloud Computing": {
      name: "Cloud Computing",
      description: "Master cloud platforms like AWS, Azure, and GCP for scalable application deployment and infrastructure management.",
      difficulty: "Intermediate",
      relevance: "High Demand",
      learningPath: ["Cloud Fundamentals", "Platform Services", "DevOps", "Security", "Cost Optimization"],
      careerOptions: ["Cloud Architect", "DevOps Engineer", "Cloud Consultant"],
      avgSalary: "₹8-28 LPA"
    },
    "UI/UX Design": {
      name: "UI/UX Design",
      description: "Design intuitive and beautiful user interfaces and experiences for digital products.",
      difficulty: "Beginner",
      relevance: "High Demand",
      learningPath: ["Design Principles", "Figma/Adobe XD", "User Research", "Prototyping", "Testing"],
      careerOptions: ["UI Designer", "UX Designer", "Product Designer"],
      avgSalary: "₹5-20 LPA"
    },
    "Digital Marketing": {
      name: "Digital Marketing",
      description: "Promote brands and products online through SEO, social media, content marketing, and paid advertising.",
      difficulty: "Beginner",
      relevance: "High Demand",
      learningPath: ["Marketing Basics", "SEO/SEM", "Social Media", "Content Strategy", "Analytics"],
      careerOptions: ["Digital Marketer", "SEO Specialist", "Social Media Manager"],
      avgSalary: "₹4-15 LPA"
    }
  };

  const skills = {
    technical: [
      { name: "Python Programming", difficulty: "Beginner", relevance: "High Demand" },
      { name: "Web Development", difficulty: "Beginner", relevance: "High Demand" },
      { name: "Data Analysis", difficulty: "Intermediate", relevance: "High Demand" },
      { name: "Mobile App Development", difficulty: "Intermediate", relevance: "Growing" },
      { name: "Cloud Computing (AWS)", difficulty: "Intermediate", relevance: "High Demand" },
      { name: "Cybersecurity", difficulty: "Advanced", relevance: "High Demand" }
    ],
    creative: [
      { name: "UI/UX Design", difficulty: "Beginner", relevance: "High Demand" },
      { name: "Graphic Design", difficulty: "Beginner", relevance: "Steady" },
      { name: "Video Editing", difficulty: "Intermediate", relevance: "Growing" },
      { name: "Content Writing", difficulty: "Beginner", relevance: "High Demand" },
      { name: "Photography", difficulty: "Beginner", relevance: "Steady" },
      { name: "3D Animation", difficulty: "Advanced", relevance: "Growing" }
    ],
    business: [
      { name: "Digital Marketing", difficulty: "Beginner", relevance: "High Demand" },
      { name: "Project Management", difficulty: "Intermediate", relevance: "High Demand" },
      { name: "Financial Analysis", difficulty: "Intermediate", relevance: "Steady" },
      { name: "Business Analytics", difficulty: "Intermediate", relevance: "High Demand" },
      { name: "Sales & Negotiation", difficulty: "Beginner", relevance: "Steady" },
      { name: "Entrepreneurship", difficulty: "Advanced", relevance: "Growing" }
    ],
    soft: [
      { name: "Communication", difficulty: "Beginner", relevance: "Essential" },
      { name: "Leadership", difficulty: "Intermediate", relevance: "Essential" },
      { name: "Time Management", difficulty: "Beginner", relevance: "Essential" },
      { name: "Critical Thinking", difficulty: "Intermediate", relevance: "Essential" },
      { name: "Teamwork", difficulty: "Beginner", relevance: "Essential" },
      { name: "Problem Solving", difficulty: "Intermediate", relevance: "Essential" }
    ],
    future: [
      { name: "Artificial Intelligence", difficulty: "Advanced", relevance: "High Demand" },
      { name: "Machine Learning", difficulty: "Advanced", relevance: "High Demand" },
      { name: "Blockchain", difficulty: "Advanced", relevance: "Emerging" },
      { name: "Prompt Engineering", difficulty: "Beginner", relevance: "High Demand" },
      { name: "Data Science", difficulty: "Advanced", relevance: "High Demand" },
      { name: "IoT Development", difficulty: "Intermediate", relevance: "Growing" }
    ]
  };

  const trendingSkills = [
    { name: "Prompt Engineering", growth: "+350%" },
    { name: "AI/ML", growth: "+200%" },
    { name: "Cloud Computing", growth: "+180%" },
    { name: "UI/UX Design", growth: "+150%" },
    { name: "Data Analysis", growth: "+140%" },
    { name: "Digital Marketing", growth: "+130%" }
  ];

  const testQuestions: { [key: number]: TestQuestion[] } = {
    1: [
      { question: "What type of work excites you most?", options: ["Building software", "Creating designs", "Analyzing data", "Managing projects"] },
      { question: "Which environment do you prefer?", options: ["Technical labs", "Creative studios", "Corporate offices", "Remote/flexible"] },
      { question: "What's your strongest skill?", options: ["Problem solving", "Visual creativity", "Communication", "Strategic thinking"] },
      { question: "Which tool interests you?", options: ["Programming languages", "Design software", "Data analytics tools", "Project management apps"] },
      { question: "Your ideal project involves:", options: ["Writing code", "Designing visuals", "Presenting insights", "Leading teams"] },
      { question: "You learn best by:", options: ["Coding tutorials", "Design portfolios", "Case studies", "Mentorship"] },
      { question: "Your career goal is:", options: ["Tech innovator", "Creative director", "Business leader", "Consultant"] },
      { question: "Which subject did you enjoy most?", options: ["Mathematics", "Arts", "Economics", "Psychology"] },
      { question: "How do you handle challenges?", options: ["Debug systematically", "Brainstorm creatively", "Analyze logically", "Delegate efficiently"] },
      { question: "Your dream job involves:", options: ["Building products", "Crafting experiences", "Growing businesses", "Solving problems"] },
      { question: "What do you do in free time?", options: ["Code side projects", "Draw or design", "Read business books", "Network with people"] },
      { question: "Your favorite type of content:", options: ["Tech tutorials", "Design inspiration", "TED talks", "Podcasts"] },
      { question: "Which certification would you pursue?", options: ["AWS/Google Cloud", "Adobe Creative Suite", "PMP/MBA", "Communication skills"] },
      { question: "Your approach to problems:", options: ["Build a solution", "Design a prototype", "Create a strategy", "Facilitate discussion"] },
      { question: "Ideal company culture:", options: ["Innovation-driven", "Design-focused", "Results-oriented", "Collaborative"] }
    ],
    2: [
      { question: "You're naturally:", options: ["Analytical", "Creative", "Social", "Organized"] },
      { question: "In group projects, you:", options: ["Handle tech", "Design materials", "Present findings", "Coordinate tasks"] },
      { question: "Your friends describe you as:", options: ["Logical", "Artistic", "Charismatic", "Reliable"] },
      { question: "You prefer work that is:", options: ["Technical", "Visual", "Interactive", "Structured"] },
      { question: "Your ideal day includes:", options: ["Solving puzzles", "Creating art", "Meeting people", "Planning ahead"] },
      { question: "You're energized by:", options: ["New technologies", "Design trends", "Networking", "Achieving goals"] },
      { question: "You handle stress by:", options: ["Problem solving", "Creative outlets", "Talking it out", "Making lists"] },
      { question: "Your learning style is:", options: ["Hands-on coding", "Visual inspiration", "Discussion", "Step-by-step"] },
      { question: "You're motivated by:", options: ["Innovation", "Expression", "Impact", "Achievement"] },
      { question: "Your workspace is:", options: ["Tech-filled", "Colorful", "Open", "Organized"] },
      { question: "You enjoy activities that are:", options: ["Logic-based", "Aesthetic", "People-oriented", "Goal-driven"] },
      { question: "Your weekend plans:", options: ["Hackathons", "Art galleries", "Social events", "Self-improvement"] },
      { question: "You follow influencers in:", options: ["Tech/AI", "Design/Fashion", "Business/Marketing", "Productivity"] },
      { question: "Your strength lies in:", options: ["Technical depth", "Creative vision", "People skills", "Strategic planning"] },
      { question: "You value feedback that is:", options: ["Technical accuracy", "Aesthetic quality", "Impact assessment", "Efficiency metrics"] }
    ],
    3: [
      { question: "Which trend excites you?", options: ["AI/ML", "No-code tools", "Remote work", "Sustainability"] },
      { question: "In 5 years, you see yourself:", options: ["Tech leader", "Creative director", "Entrepreneur", "Consultant"] },
      { question: "Which skill would you learn next?", options: ["AI/Data Science", "Advanced design", "Leadership", "Blockchain"] },
      { question: "Future of work means:", options: ["Automation", "Creativity", "Collaboration", "Flexibility"] },
      { question: "You'd invest time in:", options: ["Coding bootcamp", "Design course", "MBA", "Freelancing"] },
      { question: "Which industry interests you?", options: ["Tech", "Media", "Finance", "Healthcare"] },
      { question: "Your career priority is:", options: ["Growth", "Creativity", "Impact", "Stability"] },
      { question: "You'd work on:", options: ["AI products", "Brand identities", "Startups", "Consultancy"] },
      { question: "Which platform do you use most?", options: ["GitHub", "Behance", "LinkedIn", "Medium"] },
      { question: "Your ideal skill is:", options: ["Future-proof tech", "Timeless design", "Universal soft skills", "Business acumen"] },
      { question: "What excites you about technology?", options: ["Building solutions", "User experience", "Market opportunities", "Efficiency gains"] },
      { question: "Your dream project scale:", options: ["Global tech platform", "Award-winning design", "Successful business", "Impactful initiative"] },
      { question: "You'd rather master:", options: ["Programming languages", "Design tools", "Business strategy", "Communication"] },
      { question: "Your approach to innovation:", options: ["Technical breakthroughs", "Design thinking", "Business models", "Team collaboration"] },
      { question: "Ideal work-life balance:", options: ["Flexible but tech-focused", "Creative freedom", "Structured growth", "Purpose-driven"] }
    ]
  };

  const learningPlatforms = [
    { name: "Coursera", link: "https://www.coursera.org", description: "University-level courses" },
    { name: "Udemy", link: "https://www.udemy.com", description: "Practical skill courses" },
    { name: "Skillshare", link: "https://www.skillshare.com", description: "Creative skills" },
    { name: "Khan Academy", link: "https://www.khanacademy.org", description: "Free education" },
    { name: "YouTube", link: "https://www.youtube.com", description: "Free tutorials" },
    { name: "LinkedIn Learning", link: "https://www.linkedin.com/learning", description: "Professional skills" }
  ];

  const handleSkillClick = (skillName: string) => {
    if (skillDetails[skillName]) {
      setSelectedSkill(skillDetails[skillName]);
    }
  };

  const startTest = (testNumber: number) => {
    setShowTest(testNumber);
    setCurrentQuestion(0);
    setAnswers([]);
    setTestComplete(false);
  };

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers, optionIndex];
    setAnswers(newAnswers);

    if (currentQuestion < 14) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setTestComplete(true);
    }
  };

  const getTestResults = () => {
    const counts = [0, 0, 0, 0];
    answers.forEach(ans => counts[ans]++);
    
    // Calculate percentages for each category
    const total = answers.length;
    const percentages = counts.map(count => Math.round((count / total) * 100));
    
    // Find primary and secondary interests
    const sortedIndices = counts
      .map((count, index) => ({ count, index }))
      .sort((a, b) => b.count - a.count);
    
    const primaryIndex = sortedIndices[0].index;
    const secondaryIndex = sortedIndices[1].index;
    
    const categories = ["Technical", "Creative", "Business", "Soft Skills"];
    
    // Detailed skill recommendations based on answer patterns
    const skillRecommendations = [
      {
        category: "Technical Skills",
        primarySkills: ["Python Programming", "Web Development", "Data Science"],
        secondarySkills: ["AI & Machine Learning", "Cybersecurity", "Data Science"],
        learningPath: "Start with Python basics → Build web projects → Learn data analysis → Explore cloud/AI",
        careerPaths: ["Software Developer", "Data Analyst", "Full Stack Developer", "Cloud Engineer"],
        personality: "You have a logical, analytical mindset and enjoy solving complex problems through technology.",
        avgSalary: "₹6-25 LPA",
        platforms: ["Coursera", "Udemy", "freeCodeCamp", "LeetCode"]
      },
      {
        category: "Creative Skills",
        primarySkills: ["UI/UX Design", "Graphic Design", "Web Development"],
        secondarySkills: ["Graphic Design", "UI/UX Design", "Digital Marketing"],
        learningPath: "Master design principles → Learn Figma/Adobe → Build portfolio → Explore advanced animation",
        careerPaths: ["UI/UX Designer", "Graphic Designer", "Content Creator", "Brand Designer"],
        personality: "You're visually creative with a strong aesthetic sense and love bringing ideas to life through design.",
        avgSalary: "₹4-20 LPA",
        platforms: ["Skillshare", "YouTube", "Behance", "Dribbble"]
      },
      {
        category: "Business Skills",
        primarySkills: ["Digital Marketing", "Web Development", "Data Science"],
        secondarySkills: ["Digital Marketing", "Data Science", "UI/UX Design"],
        learningPath: "Learn marketing fundamentals → Master analytics → Practice project management → Explore entrepreneurship",
        careerPaths: ["Digital Marketer", "Product Manager", "Business Analyst", "Entrepreneur"],
        personality: "You're strategic, results-driven, and excel at understanding markets and managing complex initiatives.",
        avgSalary: "₹5-22 LPA",
        platforms: ["LinkedIn Learning", "Coursera", "HubSpot Academy", "Google Digital Garage"]
      },
      {
        category: "Soft Skills",
        primarySkills: ["Web Development", "Digital Marketing", "Python Programming"],
        secondarySkills: ["UI/UX Design", "Graphic Design", "Data Science"],
        learningPath: "Develop communication skills → Practice leadership → Master time management → Build emotional intelligence",
        careerPaths: ["Team Leader", "HR Manager", "Consultant", "Coach/Mentor"],
        personality: "You're people-oriented with strong interpersonal skills and natural ability to lead and inspire others.",
        avgSalary: "₹5-18 LPA (varies by role)",
        platforms: ["LinkedIn Learning", "MasterClass", "Coursera", "Toastmasters"]
      }
    ];

    const primary = skillRecommendations[primaryIndex];
    const secondary = skillRecommendations[secondaryIndex];
    
    // Collect all recommended skills for roadmap generation
    const allRecommendedSkills = [
      ...primary.primarySkills,
      ...primary.secondarySkills,
      ...secondary.primarySkills
    ];
    
    // Remove duplicates
    const uniqueSkills = Array.from(new Set(allRecommendedSkills));
    
    // Generate personalized insights
    const insights = [];
    
    if (percentages[primaryIndex] >= 60) {
      insights.push(`Strong ${categories[primaryIndex].toLowerCase()} orientation - You're highly aligned with this path!`);
    } else if (percentages[primaryIndex] >= 40) {
      insights.push(`Good ${categories[primaryIndex].toLowerCase()} alignment with ${categories[secondaryIndex].toLowerCase()} interests as secondary strength.`);
    } else {
      insights.push(`Balanced profile across multiple areas - Consider hybrid roles combining ${categories[primaryIndex].toLowerCase()} and ${categories[secondaryIndex].toLowerCase()}.`);
    }
    
    // Add specific recommendations based on combinations
    if (primaryIndex === 0 && secondaryIndex === 1) {
      insights.push("Perfect for Frontend Development or Product Design roles combining tech and creativity!");
    } else if (primaryIndex === 0 && secondaryIndex === 2) {
      insights.push("Ideal for Product Management or Tech Entrepreneurship combining technical and business skills!");
    } else if (primaryIndex === 1 && secondaryIndex === 0) {
      insights.push("Great fit for UI/UX Engineering roles that blend design thinking with coding!");
    } else if (primaryIndex === 1 && secondaryIndex === 2) {
      insights.push("Perfect for Brand Strategy or Creative Direction roles in marketing!");
    } else if (primaryIndex === 2 && secondaryIndex === 0) {
      insights.push("Excellent for Tech Business Analyst or Data-Driven Marketing roles!");
    } else if (primaryIndex === 2 && secondaryIndex === 1) {
      insights.push("Ideal for Marketing Manager or Creative Agency Business roles!");
    }
    
    const result = {
      primary,
      secondary,
      percentages,
      insights,
      recommendedSkills: uniqueSkills,
      nextSteps: [
        `Start learning ${primary.primarySkills[0]} immediately`,
        `Explore ${primary.platforms[0]} for structured courses`,
        `Build a portfolio with 2-3 projects in ${primary.primarySkills[0]}`,
        `Network with professionals in ${primary.careerPaths[0]} role`,
        `Consider ${secondary.primarySkills[0]} as complementary skill`
      ]
    };
    
    // Save to localStorage for roadmap generation
    localStorage.setItem("lastSkillTestResult", JSON.stringify(result));
    
    return result;
  };

  const closeTest = () => {
    setShowTest(null);
    setCurrentQuestion(0);
    setAnswers([]);
    setTestComplete(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <GuestBanner />
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-secondary/10 rounded-full">
            <Lightbulb className="w-5 h-5 text-secondary" />
            <span className="text-sm font-medium text-secondary">Skill Development Hub</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">
            Master Skills That Matter
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore trending skills, take interactive tests, and start learning
          </p>
        </div>

        {/* Trending Skills Section */}
        <Card className="p-8 mb-12 bg-gradient-to-br from-secondary/10 to-primary/10 border-secondary/20">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="w-6 h-6 text-secondary" />
            <h2 className="text-2xl font-bold">🔥 Trending Skills 2025</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {trendingSkills.map((skill, index) => (
              <div 
                key={index} 
                className="flex items-center justify-between p-4 bg-background rounded-lg cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => handleSkillClick(skill.name)}
              >
                <span className="font-medium">{skill.name}</span>
                <span className="px-3 py-1 bg-secondary/20 text-secondary text-sm font-bold rounded-full">
                  {skill.growth}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Skill Categories */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Explore Skills by Category</h2>
          <div className="grid md:grid-cols-5 gap-4 mb-8">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Card
                  key={category.id}
                  className={`p-6 cursor-pointer transition-all hover:-translate-y-1 ${
                    selectedCategory === category.id ? 'ring-2 ring-primary shadow-lg' : 'hover:shadow-md'
                  }`}
                  onClick={() => setSelectedCategory(selectedCategory === category.id ? null : category.id)}
                >
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center mb-3`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold">{category.name}</h3>
                </Card>
              );
            })}
          </div>

          {/* Skills Display */}
          {selectedCategory && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-in">
              {skills[selectedCategory as keyof typeof skills]?.map((skill, index) => (
                <Card 
                  key={index} 
                  className="p-4 hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => handleSkillClick(skill.name)}
                >
                  <h4 className="font-semibold mb-2">{skill.name}</h4>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 bg-muted text-xs rounded">
                      {skill.difficulty}
                    </span>
                    <span className={`px-2 py-1 text-xs rounded ${
                      skill.relevance.includes('High') ? 'bg-secondary/20 text-secondary' :
                      skill.relevance.includes('Essential') ? 'bg-accent/20 text-accent' :
                      'bg-primary/20 text-primary'
                    }`}>
                      {skill.relevance}
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Skill Tests Section */}
        <Card className="p-8 mb-12 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
          <h2 className="text-2xl font-bold mb-4">Take Interactive Skill Tests</h2>
          <p className="text-muted-foreground mb-6">
            Answer 10 questions to discover which skills match your interests and personality
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            <Button 
              variant="default" 
              className="h-auto py-4 flex-col items-start"
              onClick={() => startTest(1)}
            >
              <span className="font-bold text-lg mb-1">Test 1: Career Interest</span>
              <span className="text-sm opacity-90">Find skills based on what you love</span>
            </Button>
            <Button 
              variant="default" 
              className="h-auto py-4 flex-col items-start"
              onClick={() => startTest(2)}
            >
              <span className="font-bold text-lg mb-1">Test 2: Personality Match</span>
              <span className="text-sm opacity-90">Skills that fit your personality</span>
            </Button>
            <Button 
              variant="default" 
              className="h-auto py-4 flex-col items-start"
              onClick={() => startTest(3)}
            >
              <span className="font-bold text-lg mb-1">Test 3: Future Skills</span>
              <span className="text-sm opacity-90">Discover trending & future-proof skills</span>
            </Button>
          </div>
        </Card>

        {/* Learning Platforms */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Start Learning Today</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {learningPlatforms.map((platform, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold mb-2">{platform.name}</h3>
                <p className="text-muted-foreground mb-4">{platform.description}</p>
                <a
                  href={platform.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary hover:text-primary/80"
                >
                  Visit Platform <ExternalLink className="w-4 h-4" />
                </a>
              </Card>
            ))}
          </div>
        </div>

        {/* Illustration */}
        <div className="max-w-md mx-auto mt-16">
          <img src={skillsImg} alt="Skills Development" className="w-full rounded-2xl" />
        </div>
      </main>

      {/* Skill Detail Modal */}
      <Dialog open={!!selectedSkill} onOpenChange={() => setSelectedSkill(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl">{selectedSkill?.name}</DialogTitle>
          </DialogHeader>
          {selectedSkill && (
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-2">Overview</h3>
                <p className="text-muted-foreground">{selectedSkill.description}</p>
              </div>

              <div className="flex gap-3">
                <span className="px-3 py-1 bg-muted rounded-lg text-sm">
                  {selectedSkill.difficulty}
                </span>
                <span className="px-3 py-1 bg-secondary/20 text-secondary rounded-lg text-sm">
                  {selectedSkill.relevance}
                </span>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Learning Path</h3>
                <div className="space-y-2">
                  {selectedSkill.learningPath.map((step, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      <span className="text-sm">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Career Options</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedSkill.careerOptions.map((career, i) => (
                    <span key={i} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                      {career}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Average Salary in India</h3>
                <p className="text-lg font-bold text-primary">{selectedSkill.avgSalary}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Test Modal */}
      <Dialog open={!!showTest} onOpenChange={closeTest}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">
              {showTest === 1 && "Career Interest Test"}
              {showTest === 2 && "Personality Match Test"}
              {showTest === 3 && "Future Skills Test"}
            </DialogTitle>
          </DialogHeader>
          
          {!testComplete ? (
            <div className="space-y-6">
              <div className="text-sm text-muted-foreground">
                Question {currentQuestion + 1} of 15
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${((currentQuestion + 1) / 15) * 100}%` }}
                />
              </div>
              
              <h3 className="text-xl font-semibold">
                {showTest && testQuestions[showTest][currentQuestion].question}
              </h3>
              
              <div className="space-y-3">
                {showTest && testQuestions[showTest][currentQuestion].options.map((option, i) => (
                  <Button
                    key={i}
                    variant="outline"
                    className="w-full justify-start text-left h-auto py-3"
                    onClick={() => handleAnswer(i)}
                  >
                    {option}
                  </Button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">Test Complete! 🎉</h3>
                <p className="text-muted-foreground">Here's your personalized skill development roadmap:</p>
              </div>
              
              {(() => {
                const result = getTestResults();
                return (
                  <div className="space-y-6">
                    {/* Personality Insight */}
                    <div className="p-6 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-lg border-2 border-secondary/30">
                      <h4 className="text-lg font-bold mb-2">💡 Your Profile</h4>
                      <p className="text-sm">{result.primary.personality}</p>
                    </div>

                    {/* Category Breakdown */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-background rounded-lg border">
                        <h5 className="font-semibold mb-2">Primary Strength</h5>
                        <p className="text-2xl font-bold text-secondary">{result.primary.category}</p>
                        <p className="text-sm text-muted-foreground">{result.percentages[0]}% match</p>
                      </div>
                      <div className="p-4 bg-background rounded-lg border">
                        <h5 className="font-semibold mb-2">Secondary Strength</h5>
                        <p className="text-2xl font-bold text-primary">{result.secondary.category}</p>
                        <p className="text-sm text-muted-foreground">{result.percentages[1]}% match</p>
                      </div>
                    </div>

                    {/* Insights */}
                    <div className="p-5 bg-secondary/10 rounded-lg">
                      <h4 className="font-bold mb-3 flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-secondary" />
                        Key Insights
                      </h4>
                      <ul className="space-y-2">
                        {result.insights.map((insight, idx) => (
                          <li key={idx} className="text-sm flex items-start gap-2">
                            <span className="text-secondary mt-0.5">•</span>
                            <span>{insight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Recommended Skills */}
                    <div className="p-5 bg-background rounded-lg border">
                      <h4 className="text-lg font-bold mb-3">🎯 Recommended Skills</h4>
                      <div className="space-y-3">
                        <div>
                          <p className="text-xs font-semibold text-muted-foreground mb-2">START WITH:</p>
                          <div className="space-y-2">
                            {result.primary.primarySkills.map((skill, idx) => (
                              <div 
                                key={idx}
                                className="p-3 bg-secondary/10 rounded hover:bg-secondary/20 cursor-pointer transition-colors"
                                onClick={() => handleSkillClick(skill)}
                              >
                                <span className="font-medium">{skill}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-muted-foreground mb-2">THEN EXPLORE:</p>
                          <div className="flex flex-wrap gap-2">
                            {result.primary.secondarySkills.map((skill, idx) => (
                              <span 
                                key={idx}
                                className="px-3 py-1 bg-primary/10 text-sm rounded-full cursor-pointer hover:bg-primary/20 transition-colors"
                                onClick={() => handleSkillClick(skill)}
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Learning Path */}
                    <div className="p-5 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg border border-blue-500/20">
                      <h4 className="text-lg font-bold mb-3">🗺️ Your Learning Path</h4>
                      <p className="text-sm mb-4">{result.primary.learningPath}</p>
                      <div className="flex flex-wrap gap-2">
                        {result.primary.platforms.map((platform, idx) => (
                          <span key={idx} className="px-3 py-1 bg-background text-xs rounded-full border">
                            {platform}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Career Paths */}
                    <div className="p-5 bg-background rounded-lg border">
                      <h4 className="text-lg font-bold mb-3">💼 Potential Career Paths</h4>
                      <div className="grid grid-cols-2 gap-2 mb-3">
                        {result.primary.careerPaths.map((career, idx) => (
                          <div key={idx} className="p-2 bg-secondary/5 rounded text-sm">
                            {career}
                          </div>
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground">Expected Salary: {result.primary.avgSalary}</p>
                    </div>

                    {/* Next Steps */}
                    <div className="p-5 bg-green-500/10 rounded-lg border border-green-500/20">
                      <h4 className="text-lg font-bold mb-3">✅ Your Next Steps</h4>
                      <ol className="space-y-2">
                        {result.nextSteps.map((step, idx) => (
                          <li key={idx} className="text-sm flex items-start gap-2">
                            <span className="font-bold text-green-600">{idx + 1}.</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                    
                    <div className="flex gap-3">
                      <Button onClick={closeTest} variant="outline" className="flex-1">
                        Close
                      </Button>
                      <Button onClick={() => setShowTest(showTest === 3 ? 1 : (showTest || 0) + 1)} className="flex-1">
                        Take Another Test
                      </Button>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SkillHub;
