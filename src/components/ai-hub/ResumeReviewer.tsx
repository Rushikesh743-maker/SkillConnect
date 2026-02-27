import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { FileText, Upload, CheckCircle, AlertCircle, Lightbulb, TrendingUp, Loader2, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-hub`;

interface Analysis {
  score: number;
  summary: string;
  strengths: string[];
  improvements: string[];
  missingSkills: string[];
  recommendedRoadmaps: string[];
  atsScore: number;
  atsTips: string[];
}

export const ResumeReviewer = () => {
  const [resumeText, setResumeText] = useState("");
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const analyzeResume = async () => {
    const trimmed = resumeText.trim();
    if (!trimmed || isLoading) return;
    if (trimmed.length < 50) {
      toast({ title: "Resume too short", description: "Please paste more of your resume content.", variant: "destructive" });
      return;
    }

    setIsLoading(true);
    setAnalysis(null);

    try {
      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          messages: [{ role: "user", content: `Review this resume:\n\n${trimmed}` }],
          type: "resume",
        }),
      });

      if (!resp.ok) {
        const err = await resp.json().catch(() => ({ error: "AI service error" }));
        throw new Error(err.error || `Error ${resp.status}`);
      }

      const data = await resp.json();
      const content = data.content || "";
      
      // Extract JSON from response
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error("Invalid response format");
      
      const parsed: Analysis = JSON.parse(jsonMatch[0]);
      setAnalysis(parsed);
    } catch (e) {
      console.error("Resume review error:", e);
      toast({
        title: "AI Error",
        description: e instanceof Error ? e.message : "Failed to analyze resume",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5" />
          AI Resume Reviewer
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <label className="text-sm font-medium">Paste your resume text</label>
          <Textarea
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            placeholder="Paste your resume content here..."
            className="min-h-[200px] font-mono text-sm"
            disabled={isLoading}
          />
          <Button onClick={analyzeResume} className="w-full" size="lg" disabled={isLoading || !resumeText.trim()}>
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Analyzing Resume...
              </>
            ) : (
              <>
                <Upload className="h-4 w-4 mr-2" />
                Analyze Resume
              </>
            )}
          </Button>
        </div>

        {analysis && (
          <div className="space-y-6 animate-fade-in">
            <div className="text-center p-6 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg">
              <div className="text-5xl font-bold text-primary mb-2">{analysis.score}/100</div>
              <p className="text-sm text-muted-foreground">Resume Strength Score</p>
              <Progress value={analysis.score} className="mt-4" />
              {analysis.summary && (
                <p className="text-sm text-muted-foreground mt-3">{analysis.summary}</p>
              )}
            </div>

            {analysis.atsScore !== undefined && (
              <div className="p-4 border rounded-lg space-y-2">
                <h3 className="font-semibold flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  ATS Compatibility: {analysis.atsScore}/100
                </h3>
                <Progress value={analysis.atsScore} className="mb-2" />
                {analysis.atsTips?.length > 0 && (
                  <ul className="space-y-1">
                    {analysis.atsTips.map((tip, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-primary">•</span> {tip}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            <div className="space-y-3">
              <h3 className="font-semibold flex items-center gap-2 text-green-600">
                <CheckCircle className="h-5 w-5" />
                Strengths
              </h3>
              <ul className="space-y-2">
                {analysis.strengths.map((strength, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    {strength}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold flex items-center gap-2 text-orange-600">
                <AlertCircle className="h-5 w-5" />
                Areas for Improvement
              </h3>
              <ul className="space-y-2">
                {analysis.improvements.map((improvement, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <AlertCircle className="h-4 w-4 text-orange-600 mt-0.5 flex-shrink-0" />
                    {improvement}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-primary" />
                Missing Skills to Add
              </h3>
              <div className="flex flex-wrap gap-2">
                {analysis.missingSkills.map((skill, idx) => (
                  <Badge key={idx} variant="outline">{skill}</Badge>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Recommended Learning Paths
              </h3>
              <div className="space-y-2">
                {analysis.recommendedRoadmaps.map((roadmap, idx) => (
                  <Button key={idx} variant="outline" className="w-full justify-start" onClick={() => navigate("/roadmap")}>
                    {roadmap}
                  </Button>
                ))}
              </div>
            </div>

            <Button onClick={() => navigate("/resume")} className="w-full" size="lg">
              Go to Resume Builder
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
