import { useState } from "react";
import { GraduationCap, Microscope, TrendingUp, Palette, MapPin, ExternalLink, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import Navigation from "@/components/Navigation";
import { GuestBanner } from "@/components/GuestBanner";
import careerPathsImg from "@/assets/career-paths.jpg";

type Stream = "science" | "commerce" | "arts" | null;

const CareerPath = () => {
  const [selectedStream, setSelectedStream] = useState<Stream>(null);
  const [selectedState, setSelectedState] = useState("All India");
  const [selectedCity, setSelectedCity] = useState("All Cities");
  const [showTest, setShowTest] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [testComplete, setTestComplete] = useState(false);

  const states = ["All India", "Maharashtra", "Karnataka", "Delhi", "Tamil Nadu", "West Bengal", "Gujarat", "Rajasthan", "Uttar Pradesh", "Telangana"];
  
  const citiesByState: { [key: string]: string[] } = {
    "All India": ["All Cities"],
    "Maharashtra": ["All Cities", "Pune", "Mumbai", "Nagpur", "Nashik"],
    "Karnataka": ["All Cities", "Bangalore", "Mysore", "Mangalore"],
    "Delhi": ["All Cities", "New Delhi", "Noida", "Gurgaon"],
    "Tamil Nadu": ["All Cities", "Chennai", "Coimbatore", "Madurai"],
    "West Bengal": ["All Cities", "Kolkata", "Durgapur"],
    "Gujarat": ["All Cities", "Ahmedabad", "Surat", "Vadodara"],
    "Rajasthan": ["All Cities", "Jaipur", "Jodhpur", "Udaipur"],
    "Uttar Pradesh": ["All Cities", "Lucknow", "Kanpur", "Varanasi"],
    "Telangana": ["All Cities", "Hyderabad", "Warangal"]
  };

  const careers = {
    science: [
      {
        title: "Doctor / Medical Professional",
        description: "Diagnose and treat patients, specialize in various medical fields.",
        qualifications: "MBBS, MD/MS specialization",
        skills: ["Medical Knowledge", "Communication", "Empathy", "Decision Making"],
        salary: "₹6-50 LPA (varies by specialization)",
        growth: "Always in demand with stable growth",
        colleges: [
          { name: "Armed Forces Medical College", link: "https://www.afmc.nic.in", state: "Maharashtra", city: "Pune" },
          { name: "BJ Medical College", link: "https://www.bjmc.org", state: "Maharashtra", city: "Pune" },
          { name: "AIIMS Delhi", link: "https://www.aiims.edu", state: "Delhi", city: "New Delhi" },
          { name: "Christian Medical College", link: "https://www.cmch-vellore.edu", state: "Tamil Nadu", city: "Vellore" },
          { name: "KEM Hospital", link: "https://www.kem.edu", state: "Maharashtra", city: "Mumbai" },
          { name: "Grant Medical College", link: "https://www.grantmc.edu", state: "Maharashtra", city: "Mumbai" },
          { name: "Madras Medical College", link: "https://www.tnmgrmu.ac.in", state: "Tamil Nadu", city: "Chennai" },
          { name: "King George's Medical University", link: "https://www.kgmu.org", state: "Uttar Pradesh", city: "Lucknow" },
          { name: "NIMHANS", link: "https://nimhans.ac.in", state: "Karnataka", city: "Bangalore" },
          { name: "Seth GS Medical College", link: "https://www.sethgsmedicalcollege.edu", state: "Maharashtra", city: "Mumbai" }
        ]
      },
      {
        title: "Engineer (Computer / Mechanical / Civil)",
        description: "Design, develop, and maintain engineering projects and systems.",
        qualifications: "B.Tech/B.E. in respective engineering field",
        skills: ["Technical Knowledge", "Problem Solving", "Design", "Project Management"],
        salary: "₹4-20 LPA",
        growth: "Steady demand across industries",
        colleges: [
          { name: "COEP Pune", link: "https://www.coep.org.in", state: "Maharashtra", city: "Pune" },
          { name: "PICT Pune", link: "https://pict.edu", state: "Maharashtra", city: "Pune" },
          { name: "VIT Pune", link: "https://www.vit.edu", state: "Maharashtra", city: "Pune" },
          { name: "IIT Bombay", link: "https://www.iitb.ac.in", state: "Maharashtra", city: "Mumbai" },
          { name: "IIT Delhi", link: "https://www.iitd.ac.in", state: "Delhi", city: "New Delhi" },
          { name: "IIT Madras", link: "https://www.iitm.ac.in", state: "Tamil Nadu", city: "Chennai" },
          { name: "IIT Kanpur", link: "https://www.iitk.ac.in", state: "Uttar Pradesh", city: "Kanpur" },
          { name: "IIT Kharagpur", link: "https://www.iitkgp.ac.in", state: "West Bengal", city: "Kharagpur" },
          { name: "NIT Trichy", link: "https://www.nitt.edu", state: "Tamil Nadu", city: "Tiruchirappalli" },
          { name: "IIT Roorkee", link: "https://www.iitr.ac.in", state: "Uttarakhand", city: "Roorkee" }
        ]
      },
      {
        title: "Data Scientist",
        description: "Analyze complex data to help companies make better decisions.",
        qualifications: "B.Tech + M.Tech/MS in Data Science, Statistics",
        skills: ["Python", "Machine Learning", "Statistics", "SQL"],
        salary: "₹8-25 LPA",
        growth: "One of the fastest-growing fields globally",
        colleges: [
          { name: "COEP Pune", link: "https://www.coep.org.in", state: "Maharashtra", city: "Pune" },
          { name: "Symbiosis Institute", link: "https://www.siu.edu.in", state: "Maharashtra", city: "Pune" },
          { name: "IIT Bombay", link: "https://www.iitb.ac.in", state: "Maharashtra", city: "Mumbai" },
          { name: "IIT Delhi", link: "https://www.iitd.ac.in", state: "Delhi", city: "New Delhi" },
          { name: "IISc Bangalore", link: "https://www.iisc.ac.in", state: "Karnataka", city: "Bangalore" },
          { name: "IIT Kharagpur", link: "https://www.iitkgp.ac.in", state: "West Bengal", city: "Kharagpur" },
          { name: "BITS Pilani", link: "https://www.bits-pilani.ac.in", state: "Rajasthan", city: "Pilani" },
          { name: "IIT Madras", link: "https://www.iitm.ac.in", state: "Tamil Nadu", city: "Chennai" },
          { name: "IIT Kanpur", link: "https://www.iitk.ac.in", state: "Uttar Pradesh", city: "Kanpur" },
          { name: "IIIT Hyderabad", link: "https://www.iiit.ac.in", state: "Telangana", city: "Hyderabad" }
        ]
      },
      {
        title: "Research Scientist",
        description: "Conduct scientific research to advance knowledge in various fields.",
        qualifications: "M.Sc/PhD in relevant scientific discipline",
        skills: ["Research", "Data Analysis", "Critical Thinking", "Communication"],
        salary: "₹5-20 LPA",
        growth: "Growing opportunities in academia and industry",
        colleges: [
          { name: "IISc Bangalore", link: "https://www.iisc.ac.in", state: "Karnataka", city: "Bangalore" },
          { name: "TIFR Mumbai", link: "https://www.tifr.res.in", state: "Maharashtra", city: "Mumbai" },
          { name: "IIT Bombay", link: "https://www.iitb.ac.in", state: "Maharashtra", city: "Mumbai" },
          { name: "IIT Delhi", link: "https://www.iitd.ac.in", state: "Delhi", city: "New Delhi" },
          { name: "IIT Kanpur", link: "https://www.iitk.ac.in", state: "Uttar Pradesh", city: "Kanpur" },
          { name: "IIT Madras", link: "https://www.iitm.ac.in", state: "Tamil Nadu", city: "Chennai" },
          { name: "IIT Kharagpur", link: "https://www.iitkgp.ac.in", state: "West Bengal", city: "Kharagpur" },
          { name: "JNCASR Bangalore", link: "https://www.jncasr.ac.in", state: "Karnataka", city: "Bangalore" },
          { name: "IIT Guwahati", link: "https://www.iitg.ac.in", state: "Assam", city: "Guwahati" },
          { name: "IIT Hyderabad", link: "https://www.iith.ac.in", state: "Telangana", city: "Hyderabad" }
        ]
      },
      {
        title: "Biotechnologist",
        description: "Apply biological systems to develop products and technologies.",
        qualifications: "B.Tech/B.Sc in Biotechnology, M.Sc",
        skills: ["Genetics", "Cell Biology", "Laboratory Skills", "Research"],
        salary: "₹3-12 LPA",
        growth: "Growing field with pharmaceutical and research opportunities",
        colleges: [
          { name: "Fergusson College", link: "https://www.fergusson.edu", state: "Maharashtra", city: "Pune" },
          { name: "MIT Pune", link: "https://www.mitpune.ac.in", state: "Maharashtra", city: "Pune" },
          { name: "IISER Pune", link: "https://www.iiserpune.ac.in", state: "Maharashtra", city: "Pune" },
          { name: "IIT Bombay", link: "https://www.iitb.ac.in", state: "Maharashtra", city: "Mumbai" },
          { name: "IIT Delhi", link: "https://www.iitd.ac.in", state: "Delhi", city: "New Delhi" },
          { name: "IIT Kharagpur", link: "https://www.iitkgp.ac.in", state: "West Bengal", city: "Kharagpur" },
          { name: "IIT Guwahati", link: "https://www.iitg.ac.in", state: "Assam", city: "Guwahati" },
          { name: "NIPER Mohali", link: "https://www.niper.gov.in", state: "Punjab", city: "Mohali" },
          { name: "JNU Delhi", link: "https://www.jnu.ac.in", state: "Delhi", city: "New Delhi" },
          { name: "IIT Madras", link: "https://www.iitm.ac.in", state: "Tamil Nadu", city: "Chennai" }
        ]
      }
    ],
    commerce: [
      {
        title: "Chartered Accountant (CA)",
        description: "Manage financial records, auditing, taxation, and business advisory.",
        qualifications: "B.Com + CA certification from ICAI",
        skills: ["Accounting", "Taxation", "Auditing", "Financial Analysis"],
        salary: "₹7-30 LPA",
        growth: "High demand in finance and corporate sectors",
        colleges: [
          { name: "Symbiosis College of Arts & Commerce", link: "https://www.symbiosisartscommerce.org", state: "Maharashtra", city: "Pune" },
          { name: "Fergusson College", link: "https://www.fergusson.edu", state: "Maharashtra", city: "Pune" },
          { name: "Shri Ram College of Commerce", link: "https://www.srcc.edu", state: "Delhi", city: "New Delhi" },
          { name: "Loyola College", link: "https://www.loyolacollege.edu", state: "Tamil Nadu", city: "Chennai" },
          { name: "St. Xavier's College Mumbai", link: "https://www.xaviers.edu", state: "Maharashtra", city: "Mumbai" },
          { name: "Christ University", link: "https://christuniversity.in", state: "Karnataka", city: "Bangalore" },
          { name: "Lady Shri Ram College", link: "https://lsr.edu.in", state: "Delhi", city: "New Delhi" },
          { name: "Hansraj College", link: "https://hansrajcollege.ac.in", state: "Delhi", city: "New Delhi" },
          { name: "Narsee Monjee College", link: "https://nmcollege.in", state: "Maharashtra", city: "Mumbai" },
          { name: "H.R. College of Commerce and Economics", link: "https://hrcollege.edu", state: "Maharashtra", city: "Mumbai" }
        ]
      },
      {
        title: "Financial Analyst",
        description: "Analyze financial data to guide investment and business decisions.",
        qualifications: "B.Com, MBA Finance, CFA",
        skills: ["Financial Modeling", "Data Analysis", "Excel", "Market Research"],
        salary: "₹6-25 LPA",
        growth: "Growing demand in banking and investment sectors",
        colleges: [
          { name: "IIM Ahmedabad", link: "https://www.iima.ac.in", state: "Gujarat", city: "Ahmedabad" },
          { name: "IIM Bangalore", link: "https://www.iimb.ac.in", state: "Karnataka", city: "Bangalore" },
          { name: "IIM Calcutta", link: "https://www.iimcal.ac.in", state: "West Bengal", city: "Kolkata" },
          { name: "XLRI Jamshedpur", link: "https://www.xlri.ac.in", state: "Jharkhand", city: "Jamshedpur" },
          { name: "SP Jain Institute of Management", link: "https://www.spjimr.org", state: "Maharashtra", city: "Mumbai" },
          { name: "NMIMS Mumbai", link: "https://www.nmims.edu", state: "Maharashtra", city: "Mumbai" },
          { name: "FMS Delhi", link: "https://fms.edu", state: "Delhi", city: "New Delhi" },
          { name: "IIT Bombay", link: "https://www.iitb.ac.in", state: "Maharashtra", city: "Mumbai" },
          { name: "IIT Delhi", link: "https://www.iitd.ac.in", state: "Delhi", city: "New Delhi" },
          { name: "IIM Lucknow", link: "https://www.iiml.ac.in", state: "Uttar Pradesh", city: "Lucknow" }
        ]
      },
      {
        title: "Business Manager / MBA",
        description: "Lead business operations, strategy, and management.",
        qualifications: "MBA or equivalent management degree",
        skills: ["Leadership", "Strategy", "Communication", "Financial Acumen"],
        salary: "₹8-30 LPA",
        growth: "High demand in corporate and startup sectors",
        colleges: [
          { name: "IIM Ahmedabad", link: "https://www.iima.ac.in", state: "Gujarat", city: "Ahmedabad" },
          { name: "IIM Bangalore", link: "https://www.iimb.ac.in", state: "Karnataka", city: "Bangalore" },
          { name: "IIM Calcutta", link: "https://www.iimcal.ac.in", state: "West Bengal", city: "Kolkata" },
          { name: "XLRI Jamshedpur", link: "https://www.xlri.ac.in", state: "Jharkhand", city: "Jamshedpur" },
          { name: "SP Jain Institute of Management", link: "https://www.spjimr.org", state: "Maharashtra", city: "Mumbai" },
          { name: "NMIMS Mumbai", link: "https://www.nmims.edu", state: "Maharashtra", city: "Mumbai" },
          { name: "FMS Delhi", link: "https://fms.edu", state: "Delhi", city: "New Delhi" },
          { name: "IIT Bombay", link: "https://www.iitb.ac.in", state: "Maharashtra", city: "Mumbai" },
          { name: "IIT Delhi", link: "https://www.iitd.ac.in", state: "Delhi", city: "New Delhi" },
          { name: "IIM Lucknow", link: "https://www.iiml.ac.in", state: "Uttar Pradesh", city: "Lucknow" }
        ]
      },
      {
        title: "Digital Marketer",
        description: "Manage online campaigns, social media, and brand presence.",
        qualifications: "B.A. in Marketing, Mass Communication + certifications",
        skills: ["SEO/SEM", "Social Media", "Analytics", "Content Creation"],
        salary: "₹3-12 LPA",
        growth: "Booming field with remote opportunities",
        colleges: [
          { name: "SIMC Pune", link: "https://www.simc.edu", state: "Maharashtra", city: "Pune" },
          { name: "MIT School of Distance Education", link: "https://www.mitsde.com", state: "Maharashtra", city: "Pune" },
          { name: "NMIMS Mumbai", link: "https://www.nmims.edu", state: "Maharashtra", city: "Mumbai" },
          { name: "IIM Bangalore", link: "https://www.iimb.ac.in", state: "Karnataka", city: "Bangalore" },
          { name: "Christ University", link: "https://christuniversity.in", state: "Karnataka", city: "Bangalore" },
          { name: "Symbiosis Institute of Media & Communication", link: "https://www.simc.edu", state: "Maharashtra", city: "Pune" },
          { name: "Jamia Millia Islamia", link: "https://www.jmi.ac.in", state: "Delhi", city: "New Delhi" },
          { name: "Delhi University", link: "https://www.du.ac.in", state: "Delhi", city: "New Delhi" },
          { name: "IIT Delhi", link: "https://www.iitd.ac.in", state: "Delhi", city: "New Delhi" },
          { name: "IIT Bombay", link: "https://www.iitb.ac.in", state: "Maharashtra", city: "Mumbai" }
        ]
      },
      {
        title: "Economist",
        description: "Study economic data and trends to advise on policy and business.",
        qualifications: "B.A. Economics, M.A., PhD",
        skills: ["Data Analysis", "Research", "Statistics", "Policy Analysis"],
        salary: "₹5-20 LPA",
        growth: "Steady demand in government and private sectors",
        colleges: [
          { name: "Delhi School of Economics", link: "https://dse.ac.in", state: "Delhi", city: "New Delhi" },
          { name: "Jawaharlal Nehru University", link: "https://www.jnu.ac.in", state: "Delhi", city: "New Delhi" },
          { name: "Madras School of Economics", link: "https://www.mse.ac.in", state: "Tamil Nadu", city: "Chennai" },
          { name: "IIM Bangalore", link: "https://www.iimb.ac.in", state: "Karnataka", city: "Bangalore" },
          { name: "IIT Delhi", link: "https://www.iitd.ac.in", state: "Delhi", city: "New Delhi" },
          { name: "IIT Bombay", link: "https://www.iitb.ac.in", state: "Maharashtra", city: "Mumbai" },
          { name: "Jawaharlal Nehru Technological University", link: "https://www.jntuh.ac.in", state: "Telangana", city: "Hyderabad" },
          { name: "University of Calcutta", link: "https://www.caluniv.ac.in", state: "West Bengal", city: "Kolkata" },
          { name: "Banaras Hindu University", link: "https://www.bhu.ac.in", state: "Uttar Pradesh", city: "Varanasi" },
          { name: "IIT Kanpur", link: "https://www.iitk.ac.in", state: "Uttar Pradesh", city: "Kanpur" }
        ]
      }
    ],
    arts: [
      {
        title: "Graphic Designer",
        description: "Create visual content to communicate messages effectively.",
        qualifications: "B.Des, Diploma in Graphic Design",
        skills: ["Adobe Photoshop", "Illustrator", "Creativity", "Typography"],
        salary: "₹3-12 LPA",
        growth: "Growing demand in advertising and media",
        colleges: [
          { name: "MIT Institute of Design", link: "https://www.mitid.edu.in", state: "Maharashtra", city: "Pune" },
          { name: "Symbiosis Institute of Design", link: "https://www.sid.edu.in", state: "Maharashtra", city: "Pune" },
          { name: "National Institute of Design", link: "https://www.nid.edu", state: "Gujarat", city: "Ahmedabad" },
          { name: "Srishti Institute of Art, Design and Technology", link: "https://www.srishti.ac.in", state: "Karnataka", city: "Bangalore" },
          { name: "Pearl Academy", link: "https://pearlacademy.com", state: "Delhi", city: "New Delhi" },
          { name: "DJ Academy of Design", link: "https://djad.in", state: "Maharashtra", city: "Mumbai" },
          { name: "IIT Guwahati", link: "https://www.iitg.ac.in", state: "Assam", city: "Guwahati" },
          { name: "IIT Bombay", link: "https://www.iitb.ac.in", state: "Maharashtra", city: "Mumbai" },
          { name: "IIT Delhi", link: "https://www.iitd.ac.in", state: "Delhi", city: "New Delhi" },
          { name: "IIT Kanpur", link: "https://www.iitk.ac.in", state: "Uttar Pradesh", city: "Kanpur" }
        ]
      },
      {
        title: "Journalist",
        description: "Report news and create content for media outlets.",
        qualifications: "B.A. Journalism, Mass Communication",
        skills: ["Writing", "Research", "Communication", "Ethics"],
        salary: "₹3-10 LPA",
        growth: "Growing with digital media expansion",
        colleges: [
          { name: "Symbiosis Institute of Media & Communication", link: "https://www.simc.edu", state: "Maharashtra", city: "Pune" },
          { name: "Indian Institute of Mass Communication", link: "https://www.iimc.gov.in", state: "Delhi", city: "New Delhi" },
          { name: "Jamia Millia Islamia", link: "https://www.jmi.ac.in", state: "Delhi", city: "New Delhi" },
          { name: "Delhi University", link: "https://www.du.ac.in", state: "Delhi", city: "New Delhi" },
          { name: "Christ University", link: "https://christuniversity.in", state: "Karnataka", city: "Bangalore" },
          { name: "IIT Bombay", link: "https://www.iitb.ac.in", state: "Maharashtra", city: "Mumbai" },
          { name: "IIT Delhi", link: "https://www.iitd.ac.in", state: "Delhi", city: "New Delhi" },
          { name: "IIT Kanpur", link: "https://www.iitk.ac.in", state: "Uttar Pradesh", city: "Kanpur" },
          { name: "IIT Madras", link: "https://www.iitm.ac.in", state: "Tamil Nadu", city: "Chennai" },
          { name: "IIT Kharagpur", link: "https://www.iitkgp.ac.in", state: "West Bengal", city: "Kharagpur" }
        ]
      },
      {
        title: "Psychologist",
        description: "Study human behavior and provide counseling and therapy.",
        qualifications: "B.A. + M.A./M.Phil in Psychology, RCI license",
        skills: ["Counseling", "Empathy", "Active Listening", "Research"],
        salary: "₹3-10 LPA",
        growth: "Increasing awareness about mental health",
        colleges: [
          { name: "Fergusson College", link: "https://www.fergusson.edu", state: "Maharashtra", city: "Pune" },
          { name: "Symbiosis College", link: "https://www.symbiosisartscommerce.org", state: "Maharashtra", city: "Pune" },
          { name: "University of Delhi", link: "https://www.du.ac.in", state: "Delhi", city: "New Delhi" },
          { name: "Jamia Millia Islamia", link: "https://www.jmi.ac.in", state: "Delhi", city: "New Delhi" },
          { name: "Tata Institute of Social Sciences", link: "https://www.tiss.edu", state: "Maharashtra", city: "Mumbai" },
          { name: "IIT Bombay", link: "https://www.iitb.ac.in", state: "Maharashtra", city: "Mumbai" },
          { name: "IIT Delhi", link: "https://www.iitd.ac.in", state: "Delhi", city: "New Delhi" },
          { name: "IIT Kanpur", link: "https://www.iitk.ac.in", state: "Uttar Pradesh", city: "Kanpur" },
          { name: "IIT Madras", link: "https://www.iitm.ac.in", state: "Tamil Nadu", city: "Chennai" },
          { name: "IIT Kharagpur", link: "https://www.iitkgp.ac.in", state: "West Bengal", city: "Kharagpur" }
        ]
      },
      {
        title: "Fashion Designer",
        description: "Design clothing and accessories, create fashion collections.",
        qualifications: "B.Des in Fashion Design, Diploma courses",
        skills: ["Creativity", "Sewing", "Textile Knowledge", "Trend Analysis"],
        salary: "₹3-15 LPA",
        growth: "Growing fashion industry with new opportunities",
        colleges: [
          { name: "National Institute of Fashion Technology (NIFT)", link: "https://www.nift.ac.in", state: "Delhi", city: "New Delhi" },
          { name: "Pearl Academy", link: "https://pearlacademy.com", state: "Delhi", city: "New Delhi" },
          { name: "Symbiosis Institute of Design", link: "https://www.sid.edu.in", state: "Maharashtra", city: "Pune" },
          { name: "MIT Institute of Design", link: "https://www.mitid.edu.in", state: "Maharashtra", city: "Pune" },
          { name: "JD Institute of Fashion Technology", link: "https://www.jdinstitute.com", state: "Maharashtra", city: "Mumbai" },
          { name: "IIT Delhi", link: "https://www.iitd.ac.in", state: "Delhi", city: "New Delhi" },
          { name: "IIT Bombay", link: "https://www.iitb.ac.in", state: "Maharashtra", city: "Mumbai" },
          { name: "IIT Kanpur", link: "https://www.iitk.ac.in", state: "Uttar Pradesh", city: "Kanpur" },
          { name: "IIT Madras", link: "https://www.iitm.ac.in", state: "Tamil Nadu", city: "Chennai" },
          { name: "IIT Kharagpur", link: "https://www.iitkgp.ac.in", state: "West Bengal", city: "Kharagpur" }
        ]
      },
      {
        title: "Social Worker",
        description: "Work to improve communities and support vulnerable populations.",
        qualifications: "B.A. Social Work, M.A. Social Work",
        skills: ["Empathy", "Communication", "Organizational Skills", "Problem Solving"],
        salary: "₹2-8 LPA",
        growth: "Growing need in NGOs and government programs",
        colleges: [
          { name: "Tata Institute of Social Sciences", link: "https://www.tiss.edu", state: "Maharashtra", city: "Mumbai" },
          { name: "Delhi University", link: "https://www.du.ac.in", state: "Delhi", city: "New Delhi" },
          { name: "Jamia Millia Islamia", link: "https://www.jmi.ac.in", state: "Delhi", city: "New Delhi" },
          { name: "IGNOU", link: "https://www.ignou.ac.in", state: "Delhi", city: "New Delhi" },
          { name: "Christ University", link: "https://christuniversity.in", state: "Karnataka", city: "Bangalore" },
          { name: "Fergusson College", link: "https://www.fergusson.edu", state: "Maharashtra", city: "Pune" },
          { name: "IIT Bombay", link: "https://www.iitb.ac.in", state: "Maharashtra", city: "Mumbai" },
          { name: "IIT Delhi", link: "https://www.iitd.ac.in", state: "Delhi", city: "New Delhi" },
          { name: "IIT Kanpur", link: "https://www.iitk.ac.in", state: "Uttar Pradesh", city: "Kanpur" },
          { name: "IIT Madras", link: "https://www.iitm.ac.in", state: "Tamil Nadu", city: "Chennai" }
        ]
      }
    ]
  };

  const streams = [
    { id: "science" as Stream, name: "Science", icon: Microscope, color: "from-blue-500 to-cyan-500" },
    { id: "commerce" as Stream, name: "Commerce", icon: TrendingUp, color: "from-green-500 to-emerald-500" },
    { id: "arts" as Stream, name: "Arts", icon: Palette, color: "from-purple-500 to-pink-500" }
  ];

  const handleStateChange = (state: string) => {
    setSelectedState(state);
    setSelectedCity("All Cities");
  };

  const filterColleges = (colleges: any[]) => {
    if (selectedState === "All India" && selectedCity === "All Cities") {
      return colleges;
    }
    if (selectedState !== "All India" && selectedCity === "All Cities") {
      return colleges.filter(c => c.state === selectedState);
    }
    if (selectedCity !== "All Cities") {
      return colleges.filter(c => c.city === selectedCity);
    }
    return colleges;
  };

  const streamTestQuestions = [
    { question: "Which subjects interest you the most?", options: ["Physics, Chemistry, Biology, Mathematics", "Accounting, Business Studies, Economics", "History, Psychology, Literature, Arts", "All of them equally"] },
    { question: "What kind of problems do you enjoy solving?", options: ["Technical and scientific problems", "Financial and business challenges", "Creative and social issues", "I enjoy all types"] },
    { question: "Your dream job involves:", options: ["Lab work, research, or engineering", "Managing businesses or finances", "Creating art, writing, or social work", "Not sure yet"] },
    { question: "Which activity sounds most appealing?", options: ["Building a robot or conducting experiments", "Starting a business or analyzing markets", "Painting, writing, or performing", "I like variety"] },
    { question: "How do you prefer to learn?", options: ["Through experiments and logical reasoning", "Through case studies and real-world scenarios", "Through discussion, creativity, and expression", "All methods work for me"] },
    { question: "What type of career excites you?", options: ["Doctor, Engineer, Scientist", "CA, Businessman, Financial Analyst", "Designer, Writer, Psychologist", "Still exploring options"] },
    { question: "Which environment suits you best?", options: ["Laboratories, hospitals, tech companies", "Corporate offices, banks, startups", "Studios, NGOs, media houses", "Any professional setting"] },
    { question: "Your strength lies in:", options: ["Analytical and logical thinking", "Strategic planning and decision-making", "Creativity and communication", "I'm good at multiple things"] },
    { question: "Which subject did you score best in?", options: ["Mathematics or Science", "Commerce or Economics", "Languages or Social Studies", "Equal in all subjects"] },
    { question: "What motivates you most?", options: ["Innovation and discovery", "Financial success and growth", "Making an impact on society", "Personal satisfaction"] },
    { question: "You prefer tasks that are:", options: ["Structured with clear right/wrong answers", "Strategic with multiple solutions", "Open-ended and creative", "Varies by situation"] },
    { question: "In group projects, you usually:", options: ["Handle technical or analytical parts", "Manage planning and resources", "Lead creative or presentation work", "Adapt to any role"] },
    { question: "Which extracurricular interests you?", options: ["Science club, Math Olympiad, Robotics", "Business club, Debate, MUN", "Art, Drama, Literature, Music", "Mix of different activities"] },
    { question: "Your ideal work involves:", options: ["Research, data, and problem-solving", "Strategy, management, and deals", "Design, storytelling, and people", "Combination of all"] },
    { question: "What's most important in a career?", options: ["Job security and prestige", "High income potential", "Creative freedom and fulfillment", "All are equally important"] }
  ];

  const getStreamTestResult = () => {
    const counts = [0, 0, 0, 0];
    answers.forEach(ans => counts[ans]++);
    
    const maxCount = Math.max(...counts);
    const dominantIndex = counts.indexOf(maxCount);
    
    if (dominantIndex === 3 || counts[3] > 5) {
      return {
        stream: null,
        message: "You have diverse interests! Explore all three streams to find what excites you most.",
        science: Math.round((counts[0] / 15) * 100),
        commerce: Math.round((counts[1] / 15) * 100),
        arts: Math.round((counts[2] / 15) * 100)
      };
    }
    
    const streamNames = ["Science", "Commerce", "Arts"];
    const streamValues: Stream[] = ["science", "commerce", "arts"];
    
    return {
      stream: streamValues[dominantIndex],
      message: `Based on your answers, ${streamNames[dominantIndex]} stream aligns best with your interests and strengths!`,
      science: Math.round((counts[0] / 15) * 100),
      commerce: Math.round((counts[1] / 15) * 100),
      arts: Math.round((counts[2] / 15) * 100)
    };
  };

  const startTest = () => {
    setShowTest(true);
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

  const closeTest = () => {
    setShowTest(false);
    setCurrentQuestion(0);
    setAnswers([]);
    setTestComplete(false);
  };

  const selectStreamFromTest = (stream: Stream) => {
    setSelectedStream(stream);
    closeTest();
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <GuestBanner />
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-primary/10 rounded-full">
            <GraduationCap className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-primary">Career Path Finder</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Discover Your Perfect Career
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
            Choose your stream to explore career opportunities tailored for you
          </p>
          <Button onClick={startTest} size="lg" className="mt-4">
            Not sure? Take the Stream Assessment Test
          </Button>
        </div>

        {/* Stream Selection */}
        {!selectedStream ? (
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
            {streams.map((stream) => {
              const Icon = stream.icon;
              return (
                <Card
                  key={stream.id}
                  className="p-8 cursor-pointer hover:shadow-lg transition-all hover:-translate-y-1 group"
                  onClick={() => setSelectedStream(stream.id)}
                >
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${stream.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{stream.name}</h3>
                  <p className="text-muted-foreground">
                    Explore {stream.name.toLowerCase()} career paths
                  </p>
                </Card>
              );
            })}
          </div>
        ) : (
          <>
            {/* Back Button */}
            <Button
              variant="outline"
              onClick={() => setSelectedStream(null)}
              className="mb-6"
            >
              ← Back to Streams
            </Button>

            {/* State and City Selector */}
            <div className="flex flex-wrap items-center gap-4 mb-8 max-w-4xl mx-auto">
              <MapPin className="w-5 h-5 text-primary" />
              <label className="font-medium">Select your state:</label>
              <select
                value={selectedState}
                onChange={(e) => handleStateChange(e.target.value)}
                className="px-4 py-2 rounded-lg border bg-background"
              >
                {states.map((state) => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>

              <label className="font-medium">Select your city:</label>
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="px-4 py-2 rounded-lg border bg-background"
              >
                {(citiesByState[selectedState] || ["All Cities"]).map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>

            {/* Career Cards */}
            <div className="space-y-6 max-w-4xl mx-auto">
              {careers[selectedStream]?.map((career, index) => (
                <Card key={index} className="p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">{career.title}</h3>
                      <p className="text-muted-foreground">{career.description}</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div>
                        <h4 className="font-semibold mb-1">Qualifications</h4>
                        <p className="text-sm text-muted-foreground">{career.qualifications}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Key Skills</h4>
                        <div className="flex flex-wrap gap-2">
                          {career.skills.map((skill, i) => (
                            <span key={i} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <h4 className="font-semibold mb-1">Expected Salary</h4>
                        <p className="text-sm text-muted-foreground">{career.salary}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1">Career Growth</h4>
                        <p className="text-sm text-muted-foreground">{career.growth}</p>
                      </div>
                    </div>
                  </div>

                  {/* Colleges */}
                  <div className="mt-6 pt-6 border-t">
                    <h4 className="font-semibold mb-3">Top Colleges in {selectedCity === "All Cities" ? selectedState === "All India" ? "India" : selectedState : selectedCity}</h4>
                    <div className="flex flex-wrap gap-3">
                      {filterColleges(career.colleges).map((college, i) => (
                        <a
                          key={i}
                          href={college.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent rounded-lg hover:bg-accent/20 transition-colors"
                        >
                          {college.name}
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      ))}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </>
        )}

        {/* Illustration */}
        {!selectedStream && (
          <div className="max-w-lg mx-auto mt-16">
            <img src={careerPathsImg} alt="Career Paths" className="w-full rounded-2xl shadow-lg" />
          </div>
        )}
      </main>

      {/* Stream Test Modal */}
      <Dialog open={showTest} onOpenChange={closeTest}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl">Career Stream Assessment</DialogTitle>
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
                {streamTestQuestions[currentQuestion].question}
              </h3>
              
              <div className="space-y-3">
                {streamTestQuestions[currentQuestion].options.map((option, i) => (
                  <Button
                    key={i}
                    variant="outline"
                    className="w-full justify-start text-left h-auto py-4 px-4"
                    onClick={() => handleAnswer(i)}
                  >
                    <span className="text-sm">{option}</span>
                  </Button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">Assessment Complete! 🎉</h3>
              </div>
              
              {(() => {
                const result = getStreamTestResult();
                return (
                  <div className="space-y-6">
                    <div className="p-6 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-lg border-2 border-secondary/30">
                      <p className="text-center text-lg">{result.message}</p>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-bold text-center mb-4">Your Interest Breakdown:</h4>
                      <div className="space-y-3">
                        <div className="p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-semibold">Science</span>
                            <span className="text-2xl font-bold text-blue-600">{result.science}%</span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div className="h-full bg-blue-600" style={{ width: `${result.science}%` }} />
                          </div>
                        </div>
                        
                        <div className="p-4 bg-green-500/10 rounded-lg border border-green-500/20">
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-semibold">Commerce</span>
                            <span className="text-2xl font-bold text-green-600">{result.commerce}%</span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div className="h-full bg-green-600" style={{ width: `${result.commerce}%` }} />
                          </div>
                        </div>
                        
                        <div className="p-4 bg-purple-500/10 rounded-lg border border-purple-500/20">
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-semibold">Arts</span>
                            <span className="text-2xl font-bold text-purple-600">{result.arts}%</span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div className="h-full bg-purple-600" style={{ width: `${result.arts}%` }} />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 pt-4">
                      {result.stream && (
                        <Button onClick={() => selectStreamFromTest(result.stream)} className="w-full">
                          Explore {result.stream.charAt(0).toUpperCase() + result.stream.slice(1)} Careers
                        </Button>
                      )}
                      <Button onClick={closeTest} variant="outline" className="w-full">
                        {result.stream ? "Explore All Streams" : "Close"}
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

export default CareerPath;
