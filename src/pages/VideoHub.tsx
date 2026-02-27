import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { GuestBanner } from "@/components/GuestBanner";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Play, Clock, Plus, Heart, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { VideoModal } from "@/components/VideoModal";

interface Video {
  id: string;
  title: string;
  duration: string;
  description: string;
  thumbnail: string;
  category: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  url: string;
}

const VIDEO_DATA: Video[] = [
  // Programming & Tech
  {
    id: "1",
    title: "Web Development Complete Course 2025",
    duration: "12:30:00",
    description: "Learn HTML, CSS, and JavaScript from scratch with modern best practices",
    thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400",
    category: "Programming",
    difficulty: "Beginner",
    url: "https://www.youtube.com/watch?v=zJSY8tbf_ys"
  },
  {
    id: "2",
    title: "Python for Data Science",
    duration: "8:45:00",
    description: "Master Python programming for data analysis and visualization",
    thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400",
    category: "Programming",
    difficulty: "Intermediate",
    url: "https://www.youtube.com/watch?v=LHBE6Q9XlzI"
  },
  {
    id: "3",
    title: "React & Next.js Full Stack Development",
    duration: "15:20:00",
    description: "Build modern web applications with React, Next.js, and TypeScript",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400",
    category: "Programming",
    difficulty: "Advanced",
    url: "https://www.youtube.com/watch?v=ZVnjOPwW4ZA"
  },
  {
    id: "4",
    title: "Backend Development with Node.js",
    duration: "10:15:00",
    description: "Learn to build RESTful APIs and microservices with Node.js",
    thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400",
    category: "Programming",
    difficulty: "Intermediate",
    url: "https://www.youtube.com/watch?v=Oe421EPjeBE"
  },
  
  // AI & Machine Learning
  {
    id: "5",
    title: "Machine Learning A-Z",
    duration: "15:40:00",
    description: "Deep dive into ML algorithms and AI applications with hands-on projects",
    thumbnail: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400",
    category: "AI & ML",
    difficulty: "Advanced",
    url: "https://www.youtube.com/watch?v=7eh4d6sabA0"
  },
  {
    id: "6",
    title: "Deep Learning with TensorFlow",
    duration: "11:30:00",
    description: "Build neural networks and deep learning models from scratch",
    thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400",
    category: "AI & ML",
    difficulty: "Advanced",
    url: "https://www.youtube.com/watch?v=tpCFfeUEGs8"
  },
  {
    id: "7",
    title: "Natural Language Processing Fundamentals",
    duration: "9:20:00",
    description: "Learn NLP techniques for text analysis and chatbot development",
    thumbnail: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=400",
    category: "AI & ML",
    difficulty: "Intermediate",
    url: "https://www.youtube.com/watch?v=fLvJ8VdHLA0"
  },
  {
    id: "8",
    title: "Computer Vision with OpenCV",
    duration: "8:50:00",
    description: "Master image processing and object detection techniques",
    thumbnail: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=400",
    category: "AI & ML",
    difficulty: "Intermediate",
    url: "https://www.youtube.com/watch?v=oXlwWbU8l2o"
  },

  // Design
  {
    id: "9",
    title: "UI/UX Design Fundamentals",
    duration: "6:20:00",
    description: "Learn design principles and create stunning user interfaces",
    thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400",
    category: "Design",
    difficulty: "Beginner",
    url: "https://www.youtube.com/watch?v=c9Wg6Cb_YlU"
  },
  {
    id: "10",
    title: "Graphic Design with Adobe Suite",
    duration: "9:00:00",
    description: "Master Photoshop, Illustrator, and InDesign for professional design",
    thumbnail: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400",
    category: "Design",
    difficulty: "Intermediate",
    url: "https://www.youtube.com/watch?v=Gu_1S77XkiM"
  },
  {
    id: "11",
    title: "Figma for UI Design",
    duration: "7:30:00",
    description: "Complete Figma course for interface and prototype design",
    thumbnail: "https://images.unsplash.com/photo-1545665225-b23b99e4d45e?w=400",
    category: "Design",
    difficulty: "Beginner",
    url: "https://www.youtube.com/watch?v=jwCmIBJ8Jtc"
  },
  {
    id: "12",
    title: "Motion Graphics & Animation",
    duration: "10:40:00",
    description: "Create stunning animations with After Effects and Blender",
    thumbnail: "https://images.unsplash.com/photo-1551650992-c1d38d41117e?w=400",
    category: "Design",
    difficulty: "Advanced",
    url: "https://www.youtube.com/watch?v=RUBIvlTz6FE"
  },

  // Digital Marketing
  {
    id: "13",
    title: "Digital Marketing Masterclass",
    duration: "10:15:00",
    description: "Complete guide to SEO, social media, and content marketing strategies",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400",
    category: "Business",
    difficulty: "Intermediate",
    url: "https://www.youtube.com/watch?v=nU-IIXBWlS4"
  },
  {
    id: "14",
    title: "Social Media Marketing 2025",
    duration: "8:25:00",
    description: "Master Instagram, TikTok, and YouTube marketing strategies",
    thumbnail: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400",
    category: "Business",
    difficulty: "Beginner",
    url: "https://www.youtube.com/watch?v=r_OE6s4QvZY"
  },
  {
    id: "15",
    title: "Content Creation & Storytelling",
    duration: "6:50:00",
    description: "Learn to create engaging content that converts",
    thumbnail: "https://images.unsplash.com/photo-1542435503-956c469947f6?w=400",
    category: "Business",
    difficulty: "Beginner",
    url: "https://www.youtube.com/watch?v=YLyhLGdgNmI"
  },
  {
    id: "16",
    title: "Google Ads & Facebook Ads Mastery",
    duration: "9:30:00",
    description: "Run profitable ad campaigns on major platforms",
    thumbnail: "https://images.unsplash.com/photo-1557838923-2985c318be48?w=400",
    category: "Business",
    difficulty: "Intermediate",
    url: "https://www.youtube.com/watch?v=WRPiZDgQzGI"
  },

  // Communication & Soft Skills
  {
    id: "17",
    title: "Public Speaking & Communication",
    duration: "4:30:00",
    description: "Improve your communication and presentation skills dramatically",
    thumbnail: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=400",
    category: "Communication",
    difficulty: "Beginner",
    url: "https://www.youtube.com/watch?v=Unzc731iCUY"
  },
  {
    id: "18",
    title: "Leadership & Team Management",
    duration: "7:45:00",
    description: "Develop essential leadership skills for career growth",
    thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400",
    category: "Communication",
    difficulty: "Intermediate",
    url: "https://www.youtube.com/watch?v=eOwbQZwEfy8"
  },
  {
    id: "19",
    title: "Emotional Intelligence Masterclass",
    duration: "5:20:00",
    description: "Master EQ skills for better relationships and success",
    thumbnail: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400",
    category: "Communication",
    difficulty: "Beginner",
    url: "https://www.youtube.com/watch?v=Y7m9eNoB3NU"
  },
  {
    id: "20",
    title: "Negotiation & Persuasion Skills",
    duration: "6:10:00",
    description: "Learn advanced negotiation tactics for business and life",
    thumbnail: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400",
    category: "Communication",
    difficulty: "Intermediate",
    url: "https://www.youtube.com/watch?v=9tHgJYGgDRg"
  },

  // Data Science & Analytics
  {
    id: "21",
    title: "Data Science Complete Bootcamp",
    duration: "16:30:00",
    description: "From beginner to job-ready data scientist",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400",
    category: "Data Science",
    difficulty: "Intermediate",
    url: "https://www.youtube.com/watch?v=ua-CiDNNj30"
  },
  {
    id: "22",
    title: "SQL for Data Analysis",
    duration: "8:15:00",
    description: "Master SQL queries for data extraction and analysis",
    thumbnail: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400",
    category: "Data Science",
    difficulty: "Beginner",
    url: "https://www.youtube.com/watch?v=HXV3zeQKqGY"
  },
  {
    id: "23",
    title: "Data Visualization with Tableau",
    duration: "7:40:00",
    description: "Create stunning dashboards and visual analytics",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400",
    category: "Data Science",
    difficulty: "Intermediate",
    url: "https://www.youtube.com/watch?v=6xv1W2eC84U"
  },
  {
    id: "24",
    title: "Big Data with Apache Spark",
    duration: "10:20:00",
    description: "Process and analyze massive datasets efficiently",
    thumbnail: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=400",
    category: "Data Science",
    difficulty: "Advanced",
    url: "https://www.youtube.com/watch?v=_C8kWso4ne4"
  },

  // Entrepreneurship & Startups
  {
    id: "25",
    title: "Startup Fundamentals",
    duration: "9:30:00",
    description: "From idea to launch - complete startup guide",
    thumbnail: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400",
    category: "Entrepreneurship",
    difficulty: "Beginner",
    url: "https://www.youtube.com/watch?v=UFJaKPu2gW0"
  },
  {
    id: "26",
    title: "Lean Startup Methodology",
    duration: "6:50:00",
    description: "Build and validate your startup efficiently",
    thumbnail: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400",
    category: "Entrepreneurship",
    difficulty: "Intermediate",
    url: "https://www.youtube.com/watch?v=RSaIOCHbuYw"
  },
  {
    id: "27",
    title: "Fundraising & Investor Pitching",
    duration: "7:20:00",
    description: "Secure funding and pitch like a pro",
    thumbnail: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400",
    category: "Entrepreneurship",
    difficulty: "Advanced",
    url: "https://www.youtube.com/watch?v=Y1FCYAZjmwI"
  },
  {
    id: "28",
    title: "Product Management Essentials",
    duration: "8:40:00",
    description: "Learn to build products users love",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400",
    category: "Entrepreneurship",
    difficulty: "Intermediate",
    url: "https://www.youtube.com/watch?v=2VP2T0-GTa4"
  },

  // Cybersecurity & Cloud
  {
    id: "29",
    title: "Cybersecurity Fundamentals",
    duration: "11:30:00",
    description: "Learn ethical hacking and security best practices",
    thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400",
    category: "Cybersecurity",
    difficulty: "Intermediate",
    url: "https://www.youtube.com/watch?v=U_P23SqJaDc"
  },
  {
    id: "30",
    title: "AWS Cloud Practitioner",
    duration: "9:45:00",
    description: "Master Amazon Web Services from basics to advanced",
    thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400",
    category: "Cybersecurity",
    difficulty: "Beginner",
    url: "https://www.youtube.com/watch?v=SOTamWNgDKc"
  },
  {
    id: "31",
    title: "Network Security & Penetration Testing",
    duration: "12:10:00",
    description: "Advanced security testing and vulnerability assessment",
    thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400",
    category: "Cybersecurity",
    difficulty: "Advanced",
    url: "https://www.youtube.com/watch?v=3Kq1MIfTWCE"
  },
  {
    id: "32",
    title: "DevOps & CI/CD Pipeline",
    duration: "10:30:00",
    description: "Automate deployment with Docker, Kubernetes, Jenkins",
    thumbnail: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=400",
    category: "Cybersecurity",
    difficulty: "Advanced",
    url: "https://www.youtube.com/watch?v=j5Zsa_eOXeY"
  },

  // Creative Fields
  {
    id: "33",
    title: "Video Editing with Premiere Pro",
    duration: "8:30:00",
    description: "Professional video editing from beginner to pro",
    thumbnail: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400",
    category: "Creative",
    difficulty: "Beginner",
    url: "https://www.youtube.com/watch?v=Hls3Tp7JS8E"
  },
  {
    id: "34",
    title: "Music Production & Sound Design",
    duration: "11:20:00",
    description: "Create professional music with Ableton and FL Studio",
    thumbnail: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400",
    category: "Creative",
    difficulty: "Intermediate",
    url: "https://www.youtube.com/watch?v=ObAAFFGPQTU"
  },
  {
    id: "35",
    title: "3D Modeling with Blender",
    duration: "13:40:00",
    description: "Master 3D modeling, animation, and rendering",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400",
    category: "Creative",
    difficulty: "Advanced",
    url: "https://www.youtube.com/watch?v=nIoXOplUvAw"
  },
  {
    id: "36",
    title: "Photography Masterclass",
    duration: "9:15:00",
    description: "From camera basics to professional photography",
    thumbnail: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400",
    category: "Creative",
    difficulty: "Beginner",
    url: "https://www.youtube.com/watch?v=LxO-6rlihSg"
  },

  // Business & Finance
  {
    id: "37",
    title: "Financial Literacy & Investment",
    duration: "7:20:00",
    description: "Learn personal finance and smart investment strategies",
    thumbnail: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=400",
    category: "Business",
    difficulty: "Beginner",
    url: "https://www.youtube.com/watch?v=3_WwhtzLq1Q"
  },
  {
    id: "38",
    title: "Stock Market Trading",
    duration: "10:50:00",
    description: "Technical analysis and trading strategies for beginners",
    thumbnail: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400",
    category: "Business",
    difficulty: "Intermediate",
    url: "https://www.youtube.com/watch?v=p7HKvqRI_Bo"
  },
  {
    id: "39",
    title: "Excel for Business Analysis",
    duration: "8:35:00",
    description: "Advanced Excel skills for data analysis and reporting",
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400",
    category: "Business",
    difficulty: "Intermediate",
    url: "https://www.youtube.com/watch?v=Vl0H-qTclOg"
  },
  {
    id: "40",
    title: "Business Strategy & Planning",
    duration: "9:10:00",
    description: "Strategic planning for business growth and success",
    thumbnail: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400",
    category: "Business",
    difficulty: "Advanced",
    url: "https://www.youtube.com/watch?v=Tz9pkmOVgW0"
  },
];

const VideoHub = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [savedVideos, setSavedVideos] = useState<string[]>([]);
  const [completedVideos, setCompletedVideos] = useState<string[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const { toast } = useToast();

  const categories = [
    "All",
    "Programming",
    "AI & ML",
    "Design",
    "Business",
    "Communication",
    "Data Science",
    "Entrepreneurship",
    "Cybersecurity",
    "Creative"
  ];

  // Load saved and completed videos from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("savedVideos");
    const completed = localStorage.getItem("completedVideos");
    if (saved) setSavedVideos(JSON.parse(saved));
    if (completed) setCompletedVideos(JSON.parse(completed));
  }, []);

  const filteredVideos = VIDEO_DATA.filter(video => {
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         video.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || video.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleSaveVideo = (videoId: string, title: string) => {
    const newSaved = savedVideos.includes(videoId)
      ? savedVideos.filter(id => id !== videoId)
      : [...savedVideos, videoId];
    
    setSavedVideos(newSaved);
    localStorage.setItem("savedVideos", JSON.stringify(newSaved));
    
    toast({
      title: savedVideos.includes(videoId) ? "Removed from saved" : "Video saved! 💾",
      description: savedVideos.includes(videoId) ? undefined : `"${title}" saved to your collection`,
    });
  };

  const toggleCompleteVideo = (videoId: string, title: string) => {
    const newCompleted = completedVideos.includes(videoId)
      ? completedVideos.filter(id => id !== videoId)
      : [...completedVideos, videoId];
    
    setCompletedVideos(newCompleted);
    localStorage.setItem("completedVideos", JSON.stringify(newCompleted));
    
    toast({
      title: completedVideos.includes(videoId) ? "Marked as incomplete" : "Completed! ✅",
      description: completedVideos.includes(videoId) ? undefined : `Great job completing "${title}"!`,
    });
  };

  const addToRoadmap = (video: Video) => {
    toast({
      title: "Added to Roadmap! 📚",
      description: `"${video.title}" added to your learning path`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container mx-auto px-4 py-6 md:py-8">
        <GuestBanner />
        <div className="mb-6 md:mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Video Learning Hub
          </h1>
          <p className="text-muted-foreground text-sm md:text-lg mb-4 md:mb-6">
            Curated video tutorials to accelerate your learning journey
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search videos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </div>

        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-6 md:mb-8">
          <TabsList className="w-full justify-start overflow-x-auto flex-wrap h-auto gap-2">
            {categories.map(cat => (
              <TabsTrigger key={cat} value={cat} className="flex-shrink-0">{cat}</TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {filteredVideos.map(video => (
            <Card key={video.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div 
                className="relative aspect-video bg-muted cursor-pointer group"
                onClick={() => setSelectedVideo(video)}
              >
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Play className="h-8 w-8 text-white" />
                  </div>
                </div>
                <Badge className="absolute top-2 right-2 bg-background/90 text-foreground">
                  {video.difficulty}
                </Badge>
              </div>
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-lg line-clamp-2">{video.title}</CardTitle>
                </div>
                <CardDescription className="line-clamp-2">
                  {video.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {video.duration}
                    </div>
                    <Badge variant="outline">{video.category}</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant={savedVideos.includes(video.id) ? "default" : "outline"}
                      size="sm"
                      className="flex-1"
                      onClick={() => toggleSaveVideo(video.id, video.title)}
                    >
                      <Heart className={`h-4 w-4 mr-1 ${savedVideos.includes(video.id) ? 'fill-current' : ''}`} />
                      {savedVideos.includes(video.id) ? 'Saved' : 'Save'}
                    </Button>
                    <Button
                      variant={completedVideos.includes(video.id) ? "default" : "outline"}
                      size="sm"
                      className="flex-1"
                      onClick={() => toggleCompleteVideo(video.id, video.title)}
                    >
                      <CheckCircle2 className={`h-4 w-4 mr-1 ${completedVideos.includes(video.id) ? 'fill-current' : ''}`} />
                      {completedVideos.includes(video.id) ? 'Done' : 'Complete'}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => addToRoadmap(video)}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredVideos.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-sm md:text-lg text-muted-foreground">No videos found. Try a different search.</p>
            </CardContent>
          </Card>
        )}
      </div>

      <VideoModal
        isOpen={!!selectedVideo}
        onClose={() => setSelectedVideo(null)}
        videoUrl={selectedVideo?.url || ""}
        title={selectedVideo?.title || ""}
      />
    </div>
  );
};

export default VideoHub;
