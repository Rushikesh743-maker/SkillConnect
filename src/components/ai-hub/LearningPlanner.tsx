import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Download,
  CheckCircle,
  BookOpen,
  Clock,
  Loader2,
  Target,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface WeekPlan {
  week: number;
  title: string;
  tasks: string[];
  resources: string[];
  milestone: string;
}

interface LearningPlanData {
  totalWeeks: number;
  plan: WeekPlan[];
  tips: string[];
}

export const LearningPlanner = () => {
  const [goal, setGoal] = useState("");
  const [hoursPerWeek, setHoursPerWeek] = useState("");
  const [plan, setPlan] = useState<LearningPlanData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const generatePlan = async () => {
    if (!goal.trim() || !hoursPerWeek || isLoading) {
      toast({
        title: "Missing Info",
        description: "Fill all fields first",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setPlan(null);

    try {
      const apiKey = import.meta.env.VITE_GROQ_API_KEY;

      if (!apiKey) throw new Error("Missing GROQ API Key");

      const prompt = `
Create a structured learning plan.

Return ONLY valid JSON:

{
  "totalWeeks": number,
  "plan": [
    {
      "week": number,
      "title": string,
      "tasks": string[],
      "resources": string[],
      "milestone": string
    }
  ],
  "tips": string[]
}

Goal: ${goal}
Time: ${hoursPerWeek} hours per week

Make it practical, beginner friendly, and structured week by week.
`;

      const res = await fetch(
        "https://api.groq.com/openai/v1/chat/completions",
        {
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
                  "You are a strict planner AI. Always return ONLY valid JSON.",
              },
              { role: "user", content: prompt },
            ],
            temperature: 0.3,
          }),
        }
      );

      const data = await res.json();

      console.log("GROQ RESPONSE:", data);

      if (!res.ok) {
        throw new Error(data?.error?.message || "Groq API failed");
      }

      const content = data?.choices?.[0]?.message?.content || "";

      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error("Invalid AI response format");

      const parsed: LearningPlanData = JSON.parse(jsonMatch[0]);
      setPlan(parsed);

      toast({
        title: "Plan Generated 🎓",
        description: `${parsed.totalWeeks}-week roadmap created`,
      });
    } catch (e) {
      console.error(e);
      toast({
        title: "AI Error",
        description: e instanceof Error ? e.message : "Failed to generate plan",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const downloadPlan = () => {
    if (!plan) return;

    const text = `Learning Plan: ${goal}
Time: ${hoursPerWeek} hours/week

${plan.plan
  .map(
    (w) =>
      `Week ${w.week}: ${w.title}
Milestone: ${w.milestone}
Tasks:
${w.tasks.map((t) => "• " + t).join("\n")}
Resources: ${w.resources.join(", ")}
`
  )
  .join("\n")}

Tips:
${plan.tips.map((t) => "• " + t).join("\n")}
`;

    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `learning-plan-${goal.replace(/\s+/g, "-")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          AI Learning Planner (Groq)
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        <Input
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="Your learning goal"
          disabled={isLoading}
        />

        <Input
          value={hoursPerWeek}
          onChange={(e) => setHoursPerWeek(e.target.value)}
          placeholder="Hours per week (e.g. 10)"
          disabled={isLoading}
        />

        <Button
          onClick={generatePlan}
          className="w-full"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Calendar className="h-4 w-4 mr-2" />
              Generate Plan
            </>
          )}
        </Button>

        {plan && (
          <div className="space-y-4">
            <div className="flex justify-between">
              <h3 className="font-bold">
                {plan.totalWeeks}-Week Learning Plan
              </h3>
              <Button variant="outline" onClick={downloadPlan}>
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
            </div>

            {plan.plan.map((w, i) => (
              <Card key={i} className="p-4">
                <h4 className="font-semibold">
                  Week {w.week}: {w.title}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {w.milestone}
                </p>

                <ul className="text-sm mt-2">
                  {w.tasks.map((t, j) => (
                    <li key={j}>• {t}</li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
