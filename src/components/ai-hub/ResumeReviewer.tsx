import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  FileText,
  Upload,
  CheckCircle,
  AlertCircle,
  Lightbulb,
  TrendingUp,
  Loader2,
  Shield,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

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
      toast({
        title: "Resume too short",
        description: "Please paste more resume content.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setAnalysis(null);

    try {
      const apiKey = import.meta.env.VITE_GROQ_API_KEY;

      if (!apiKey) {
        throw new Error("Missing GROQ API Key");
      }

      const prompt = `
You are an expert ATS resume reviewer.

Analyze the resume and return ONLY valid JSON in this format:

{
  "score": number,
  "summary": string,
  "strengths": string[],
  "improvements": string[],
  "missingSkills": string[],
  "recommendedRoadmaps": string[],
  "atsScore": number,
  "atsTips": string[]
}

Resume:
${trimmed}
`;

      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "llama-3.1-70b-versatile",
          messages: [
            {
              role: "system",
              content:
                "You are a strict JSON generator. Always return only valid JSON.",
            },
            {
              role: "user",
              content: prompt,
            },
          ],
          temperature: 0.2,
        }),
      });

      const data = await res.json();

      console.log("GROQ RESPONSE:", data);

      if (!res.ok) {
        throw new Error(data?.error?.message || "Groq API failed");
      }

      const content = data?.choices?.[0]?.message?.content || "";

      // extract JSON safely
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error("Invalid AI response format");

      const parsed: Analysis = JSON.parse(jsonMatch[0]);
      setAnalysis(parsed);
    } catch (err) {
      console.error(err);
      toast({
        title: "AI Error",
        description: err instanceof Error ? err.message : "Something went wrong",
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
          AI Resume Reviewer (Groq)
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        <Textarea
          value={resumeText}
          onChange={(e) => setResumeText(e.target.value)}
          placeholder="Paste your resume..."
          className="min-h-[200px] font-mono text-sm"
        />

        <Button
          onClick={analyzeResume}
          className="w-full"
          disabled={isLoading || !resumeText.trim()}
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Upload className="h-4 w-4 mr-2" />
              Analyze Resume
            </>
          )}
        </Button>

        {analysis && (
          <div className="space-y-6">
            <div className="text-center p-4 bg-muted rounded-lg">
              <div className="text-4xl font-bold text-primary">
                {analysis.score}/100
              </div>
              <p className="text-sm">{analysis.summary}</p>
              <Progress value={analysis.score} />
            </div>

            <div>
              <h3 className="font-semibold text-green-600 flex gap-2">
                <CheckCircle /> Strengths
              </h3>
              <ul className="text-sm space-y-1">
                {analysis.strengths.map((s, i) => (
                  <li key={i}>• {s}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-orange-600 flex gap-2">
                <AlertCircle /> Improvements
              </h3>
              <ul className="text-sm space-y-1">
                {analysis.improvements.map((s, i) => (
                  <li key={i}>• {s}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold flex gap-2">
                <Lightbulb /> Missing Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {analysis.missingSkills.map((s, i) => (
                  <Badge key={i}>{s}</Badge>
                ))}
              </div>
            </div>

            <Button className="w-full" onClick={() => navigate("/resume")}>
              Go to Resume Builder
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
