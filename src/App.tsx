import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import CareerPath from "./pages/CareerPath";
import SkillHub from "./pages/SkillHub";
import ResumeBuilder from "./pages/ResumeBuilder";
import LearningRoadmap from "./pages/LearningRoadmap";
import VideoHub from "./pages/VideoHub";
import Recommendations from "./pages/Recommendations";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/career-path" element={<CareerPath />} />
            <Route path="/skill-hub" element={<SkillHub />} />
            <Route path="/roadmap" element={<LearningRoadmap />} />
            <Route path="/videos" element={<VideoHub />} />
            <Route path="/recommendations" element={<Recommendations />} />
            <Route path="/resume" element={<ResumeBuilder />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
