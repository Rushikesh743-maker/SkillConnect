import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Download, CheckCircle, BookOpen, Clock, Loader2, Target } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-hub`;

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
    if (!goal.trim() || !hoursPerWeek) {
      toast({ title: "Missing Information", description: "Please fill in all fields", variant: "destructive" });
      return;
    }
    if (isLoading) return;

    setIsLoading(true);
    setPlan(null);

    try {
      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          messages: [{ role: "user", content: `Create a learning plan for: ${goal.trim()}. Available time: ${hoursPerWeek} hours per week.` }],
          type: "planner",
        }),
      });

      if (!resp.ok) {
        const err = await resp.json().catch(() => ({ error: "AI service error" }));
        throw new Error(err.error || `Error ${resp.status}`);
      }

      const data = await resp.json();
      const content = data.content || "";
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error("Invalid response format");

      const parsed: LearningPlanData = JSON.parse(jsonMatch[0]);
      setPlan(parsed);
      toast({ title: "Learning Plan Created! 🎓", description: `${parsed.totalWeeks}-week plan generated for ${goal}` });
    } catch (e) {
      console.error("Planner error:", e);
      toast({ title: "AI Error", description: e instanceof Error ? e.message : "Failed to generate plan", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const downloadPlan = () => {
    if (!plan) return;
    const planText = `Learning Plan: ${goal}\nDuration: ${plan.totalWeeks} weeks | ${hoursPerWeek} hours/week\n\n${plan.plan.map(w =>
      `Week ${w.week}: ${w.title}\nMilestone: ${w.milestone}\nTasks:\n${w.tasks.map(t => `  • ${t}`).join('\n')}\nResources: ${w.resources.join(', ')}\n`
    ).join('\n')}\n\nTips:\n${plan.tips?.map(t => `• ${t}`).join('\n') || ''}`;

    const blob = new Blob([planText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `learning-plan-${goal.replace(/\s+/g, '-').toLowerCase()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: "Plan Downloaded! 📥", description: "Your learning plan has been saved" });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          AI Learning Planner
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Your Learning Goal</label>
            <Input
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="e.g., Learn Java, Master Data Science, Become a UI/UX Designer"
              disabled={isLoading}
              maxLength={200}
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">Available Time Per Week</label>
            <Select value={hoursPerWeek} onValueChange={setHoursPerWeek} disabled={isLoading}>
              <SelectTrigger>
                <SelectValue placeholder="Select hours per week" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5 hours/week</SelectItem>
                <SelectItem value="10">10 hours/week</SelectItem>
                <SelectItem value="15">15+ hours/week</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button onClick={generatePlan} className="w-full" size="lg" disabled={isLoading || !goal.trim() || !hoursPerWeek}>
            {isLoading ? (
              <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Generating Plan...</>
            ) : (
              <><Calendar className="h-4 w-4 mr-2" /> Generate Learning Plan</>
            )}
          </Button>
        </div>

        {plan && (
          <div className="space-y-4 animate-fade-in">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-lg">Your {plan.totalWeeks}-Week Plan</h3>
              <Button variant="outline" onClick={downloadPlan}>
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
            </div>

            <div className="space-y-4">
              {plan.plan.map((week, idx) => (
                <Card key={idx} className="border-l-4 border-l-primary">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Clock className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1 space-y-3">
                        <div>
                          <div className="text-sm text-muted-foreground">Week {week.week}</div>
                          <h4 className="font-semibold text-lg">{week.title}</h4>
                        </div>
                        {week.milestone && (
                          <div className="flex items-start gap-2 text-sm bg-primary/5 p-2 rounded">
                            <Target className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-muted-foreground"><strong>Milestone:</strong> {week.milestone}</span>
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-medium mb-2">Tasks:</p>
                          <ul className="space-y-2">
                            {week.tasks.map((task, taskIdx) => (
                              <li key={taskIdx} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                {task}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <BookOpen className="h-4 w-4 text-muted-foreground" />
                          {week.resources.map((resource, resIdx) => (
                            <span key={resIdx} className="text-xs bg-muted px-2 py-1 rounded">{resource}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {plan.tips?.length > 0 && (
              <div className="bg-muted/50 p-4 rounded-lg">
                <h4 className="font-semibold mb-2">💡 Pro Tips</h4>
                <ul className="space-y-1">
                  {plan.tips.map((tip, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-primary">•</span> {tip}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
