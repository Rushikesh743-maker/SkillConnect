import { useState } from "react";
import Navigation from "@/components/Navigation";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sparkles, Bot } from "lucide-react";
import { AIChat } from "@/components/ai-hub/AIChat";
import { ConceptExplainer } from "@/components/ai-hub/ConceptExplainer";
import { ResumeReviewer } from "@/components/ai-hub/ResumeReviewer";
import { LearningPlanner } from "@/components/ai-hub/LearningPlanner";
import { SkillComparison } from "@/components/ai-hub/SkillComparison";

const Recommendations = () => {
  const [activeTab, setActiveTab] = useState("chat");

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container mx-auto px-4 py-6 md:py-8">
        {/* Header */}
        <div className="mb-6 md:mb-8">
          <div className="flex flex-col md:flex-row md:items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center animate-float">
              <Bot className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                AI Learning & Guidance Hub
              </h1>
              <p className="text-muted-foreground text-sm md:text-lg mt-1">
                Your intelligent assistant for career guidance, skill development, and personalized learning
              </p>
            </div>
            <Sparkles className="hidden md:block h-8 w-8 text-primary animate-float-delayed" />
          </div>
        </div>

        {/* AI Hub Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="w-full justify-start overflow-x-auto flex-wrap h-auto gap-2 bg-muted/50 p-2">
            <TabsTrigger value="chat" className="flex-shrink-0">
              💬 AI Assistant
            </TabsTrigger>
            <TabsTrigger value="explainer" className="flex-shrink-0">
              💡 Concept Explainer
            </TabsTrigger>
            <TabsTrigger value="resume" className="flex-shrink-0">
              📄 Resume Reviewer
            </TabsTrigger>
            <TabsTrigger value="planner" className="flex-shrink-0">
              📅 Learning Planner
            </TabsTrigger>
            <TabsTrigger value="comparison" className="flex-shrink-0">
              ⚖️ Skill Comparison
            </TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="space-y-4">
            <AIChat />
          </TabsContent>

          <TabsContent value="explainer" className="space-y-4">
            <ConceptExplainer />
          </TabsContent>

          <TabsContent value="resume" className="space-y-4">
            <ResumeReviewer />
          </TabsContent>

          <TabsContent value="planner" className="space-y-4">
            <LearningPlanner />
          </TabsContent>

          <TabsContent value="comparison" className="space-y-4">
            <SkillComparison />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Recommendations;
