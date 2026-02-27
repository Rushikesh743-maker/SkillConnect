import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { 
  User, 
  MapPin, 
  Mail, 
  LogOut, 
  Trash2, 
  FileText, 
  Target, 
  TrendingUp, 
  Lightbulb, 
  BookOpen, 
  Video,
  GraduationCap,
  Edit
} from "lucide-react";
import { toast } from "sonner";

interface Profile {
  full_name: string;
  email: string;
  city: string;
}

interface Resume {
  id: string;
  file_url: string;
  score: number;
  created_at: string;
}

interface SkillTest {
  id: string;
  recommended_skill: string;
  score: number;
  date_taken: string;
}

interface LearningProgress {
  id: string;
  skill_name: string;
  completed_steps: number;
  total_steps: number;
  progress_percent: number;
}

interface SavedVideo {
  id: string;
  title: string;
  video_id: string;
  category: string;
}

const Dashboard = () => {
  const { user, signOut, loading } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [skillTests, setSkillTests] = useState<SkillTest[]>([]);
  const [learningProgress, setLearningProgress] = useState<LearningProgress[]>([]);
  const [savedVideos, setSavedVideos] = useState<SavedVideo[]>([]);
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (user) {
      fetchUserData();
    }
  }, [user]);

  const fetchUserData = async () => {
    try {
      setDataLoading(true);

      // Fetch profile
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user!.id)
        .single();
      
      if (profileData) setProfile(profileData);

      // Fetch resumes
      const { data: resumesData } = await supabase
        .from('resumes')
        .select('*')
        .eq('user_id', user!.id)
        .order('created_at', { ascending: false });
      
      if (resumesData) setResumes(resumesData);

      // Fetch skill tests
      const { data: testsData } = await supabase
        .from('skill_tests')
        .select('*')
        .eq('user_id', user!.id)
        .order('date_taken', { ascending: false });
      
      if (testsData) setSkillTests(testsData);

      // Fetch learning progress
      const { data: progressData } = await supabase
        .from('learning_progress')
        .select('*')
        .eq('user_id', user!.id)
        .order('updated_at', { ascending: false });
      
      if (progressData) setLearningProgress(progressData);

      // Fetch saved videos
      const { data: videosData } = await supabase
        .from('saved_videos')
        .select('*')
        .eq('user_id', user!.id)
        .order('created_at', { ascending: false });
      
      if (videosData) setSavedVideos(videosData);

    } catch (error: any) {
      toast.error('Failed to load dashboard data');
    } finally {
      setDataLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      toast.error('Account deletion requires admin approval. Please contact support.');
    }
  };

  if (loading || dataLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-8 flex items-center justify-center min-h-[calc(100vh-80px)]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Loading your dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!user || !profile) return null;

  const initials = profile.full_name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container mx-auto px-4 py-6 md:py-8">
        {/* User Profile Header */}
        <Card className="mb-6 border-border/50 shadow-lg">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <Avatar className="h-24 w-24 border-4 border-primary/20">
                <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-2xl font-bold">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-3xl font-bold mb-2">{profile.full_name}</h1>
                <div className="flex flex-col md:flex-row gap-4 text-muted-foreground mb-4">
                  <span className="flex items-center gap-2 justify-center md:justify-start">
                    <Mail className="h-4 w-4" />
                    {profile.email}
                  </span>
                  <span className="flex items-center gap-2 justify-center md:justify-start">
                    <MapPin className="h-4 w-4" />
                    {profile.city}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  <Button variant="outline" size="sm" onClick={() => navigate('/profile/edit')}>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                  <Button variant="outline" size="sm" onClick={signOut}>
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </Button>
                  <Button variant="destructive" size="sm" onClick={handleDeleteAccount}>
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete Account
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Dashboard Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="w-full justify-start overflow-x-auto flex-wrap h-auto gap-2 bg-muted/50 p-2">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="resumes">Resumes</TabsTrigger>
            <TabsTrigger value="tests">Skill Tests</TabsTrigger>
            <TabsTrigger value="progress">Learning Progress</TabsTrigger>
            <TabsTrigger value="videos">Saved Videos</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="border-border/50">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Resumes</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{resumes.length}</div>
                </CardContent>
              </Card>
              <Card className="border-border/50">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Skill Tests</CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{skillTests.length}</div>
                </CardContent>
              </Card>
              <Card className="border-border/50">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Skills</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{learningProgress.length}</div>
                </CardContent>
              </Card>
              <Card className="border-border/50">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Saved Videos</CardTitle>
                  <Video className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{savedVideos.length}</div>
                </CardContent>
              </Card>
            </div>

            {skillTests.length > 0 && (
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-primary" />
                    Recent Recommendations
                  </CardTitle>
                  <CardDescription>Based on your latest skill test</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {skillTests.slice(0, 3).map((test) => (
                      <div key={test.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <GraduationCap className="h-5 w-5 text-primary" />
                          <div>
                            <p className="font-medium">{test.recommended_skill}</p>
                            <p className="text-sm text-muted-foreground">
                              Score: {test.score}% • {new Date(test.date_taken).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                        <Button size="sm" onClick={() => navigate('/roadmap')}>
                          View Roadmap
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="resumes" className="space-y-4">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Your Resumes
                </CardTitle>
                <CardDescription>
                  All resumes you've created and reviewed
                </CardDescription>
              </CardHeader>
              <CardContent>
                {resumes.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <FileText className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>No resumes yet</p>
                    <Button className="mt-4" onClick={() => navigate('/resume')}>
                      Create Your First Resume
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {resumes.map((resume) => (
                      <div key={resume.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                        <div>
                          <p className="font-medium">Resume #{resume.id.slice(0, 8)}</p>
                          <p className="text-sm text-muted-foreground">
                            Score: {resume.score || 'N/A'}% • Created {new Date(resume.created_at).toLocaleDateString()}
                          </p>
                        </div>
                        {resume.file_url && (
                          <Button size="sm" variant="outline" onClick={() => window.open(resume.file_url, '_blank')}>
                            Download
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tests" className="space-y-4">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Skill Test Results
                </CardTitle>
                <CardDescription>
                  Track your skill assessments and recommendations
                </CardDescription>
              </CardHeader>
              <CardContent>
                {skillTests.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Target className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>No skill tests taken yet</p>
                    <Button className="mt-4" onClick={() => navigate('/skill-hub')}>
                      Take Your First Test
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {skillTests.map((test) => (
                      <div key={test.id} className="p-4 bg-muted/50 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
                            {test.recommended_skill}
                          </Badge>
                          <span className="text-sm text-muted-foreground">
                            {new Date(test.date_taken).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-muted rounded-full h-2">
                            <div
                              className="bg-primary h-2 rounded-full transition-all"
                              style={{ width: `${test.score}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium">{test.score}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="progress" className="space-y-4">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Learning Progress
                </CardTitle>
                <CardDescription>
                  Track your progress across different skills
                </CardDescription>
              </CardHeader>
              <CardContent>
                {learningProgress.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <BookOpen className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>No learning progress yet</p>
                    <Button className="mt-4" onClick={() => navigate('/roadmap')}>
                      Start Learning
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {learningProgress.map((progress) => (
                      <div key={progress.id} className="p-4 bg-muted/50 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-medium">{progress.skill_name}</h4>
                          <span className="text-sm text-muted-foreground">
                            {progress.completed_steps} / {progress.total_steps} steps
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-muted rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all"
                              style={{ width: `${progress.progress_percent}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium">{progress.progress_percent}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="videos" className="space-y-4">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Video className="h-5 w-5" />
                  Saved Videos
                </CardTitle>
                <CardDescription>
                  Videos you've bookmarked for later
                </CardDescription>
              </CardHeader>
              <CardContent>
                {savedVideos.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Video className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>No saved videos yet</p>
                    <Button className="mt-4" onClick={() => navigate('/videos')}>
                      Browse Videos
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {savedVideos.map((video) => (
                      <div key={video.id} className="p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors">
                        <Badge className="mb-2" variant="outline">{video.category}</Badge>
                        <h4 className="font-medium mb-1">{video.title}</h4>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="w-full mt-2"
                          onClick={() => window.open(`https://youtube.com/watch?v=${video.video_id}`, '_blank')}
                        >
                          Watch Video
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;