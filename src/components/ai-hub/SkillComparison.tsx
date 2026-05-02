import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  GitCompare,
  TrendingUp,
  Clock,
  DollarSign,
  Loader2,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface SkillAnalysis {
  difficulty: number;
  jobDemand: number;
  learningTime: string;
  avgSalary: string;
  description: string;
  pros: string[];
  cons: string[];
}

interface ComparisonData {
  skill1: SkillAnalysis;
  skill2: SkillAnalysis;
  recommendation: string;
  synergy: string;
}

export const SkillComparison = () => {
  const [skill1, setSkill1] = useState("");
  const [skill2, setSkill2] = useState("");
  const [comparison, setComparison] = useState<ComparisonData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const compareSkills = async () => {
    if (!skill1.trim() || !skill2.trim() || isLoading) return;

    setIsLoading(true);
    setComparison(null);

    try {
      const apiKey = import.meta.env.VITE_GROQ_API_KEY;
      if (!apiKey) throw new Error("Missing GROQ API Key");

      const prompt = `
Compare these two skills:

Skill 1: ${skill1}
Skill 2: ${skill2}

Return ONLY valid JSON:

{
  "skill1": {
    "difficulty": number,
    "jobDemand": number,
    "learningTime": "string",
    "avgSalary": "string",
    "description": "string",
    "pros": [],
    "cons": []
  },
  "skill2": { same structure },
  "recommendation": "string",
  "synergy": "string"
}
`;

      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile", // ✅ FIXED MODEL
          messages: [
            {
              role: "system",
              content: "Return ONLY valid JSON. No explanation.",
            },
            { role: "user", content: prompt },
          ],
          temperature: 0.3,
        }),
      });

      const data = await res.json();
      console.log("GROQ RESPONSE:", data);

      if (!res.ok) {
        throw new Error(data?.error?.message || "Groq API failed");
      }

      const content = data?.choices?.[0]?.message?.content || "";

      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error("Invalid response format");

      const parsed: ComparisonData = JSON.parse(jsonMatch[0]);
      setComparison(parsed);

    } catch (e) {
      console.error("Comparison error:", e);
      toast({
        title: "AI Error",
        description: e instanceof Error ? e.message : "Failed to compare skills",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const ComparisonMetric = ({
    icon: Icon,
    label,
    value1,
    value2,
    isProgress = false,
  }: any) => (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm font-medium">
        <Icon className="h-4 w-4 text-primary" />
        {label}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          {isProgress ? (
            <>
              <Progress value={Number(value1)} />
              <p className="text-sm text-muted-foreground">{value1}</p>
            </>
          ) : (
            <p className="text-sm font-semibold">{value1}</p>
          )}
        </div>

        <div>
          {isProgress ? (
            <>
              <Progress value={Number(value2)} />
              <p className="text-sm text-muted-foreground">{value2}</p>
            </>
          ) : (
            <p className="text-sm font-semibold">{value2}</p>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <GitCompare className="h-5 w-5" />
          AI Skill Comparison Tool (Groq)
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="grid md:grid-cols-2 gap-4">
          <Input
            value={skill1}
            onChange={(e) => setSkill1(e.target.value)}
            placeholder="First skill"
            disabled={isLoading}
          />
          <Input
            value={skill2}
            onChange={(e) => setSkill2(e.target.value)}
            placeholder="Second skill"
            disabled={isLoading}
          />
        </div>

        <Button
          onClick={compareSkills}
          className="w-full"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Comparing...
            </>
          ) : (
            <>
              <GitCompare className="h-4 w-4 mr-2" />
              Compare Skills
            </>
          )}
        </Button>

        {comparison && (
          <div className="space-y-6">
            <div className="border rounded-lg p-6 space-y-6">
              <ComparisonMetric
                icon={TrendingUp}
                label="Difficulty"
                value1={comparison.skill1.difficulty}
                value2={comparison.skill2.difficulty}
                isProgress
              />

              <ComparisonMetric
                icon={TrendingUp}
                label="Job Demand"
                value1={comparison.skill1.jobDemand}
                value2={comparison.skill2.jobDemand}
                isProgress
              />

              <ComparisonMetric
                icon={Clock}
                label="Learning Time"
                value1={comparison.skill1.learningTime}
                value2={comparison.skill2.learningTime}
              />

              <ComparisonMetric
                icon={DollarSign}
                label="Salary"
                value1={comparison.skill1.avgSalary}
                value2={comparison.skill2.avgSalary}
              />
            </div>

            <div className="bg-muted/50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Recommendation</h4>
              <p className="text-sm text-muted-foreground">
                {comparison.recommendation}
              </p>
            </div>

            {comparison.synergy && (
              <div className="bg-primary/5 p-4 rounded-lg border border-primary/20">
                <h4 className="font-semibold mb-2">Synergy</h4>
                <p className="text-sm text-muted-foreground">
                  {comparison.synergy}
                </p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
