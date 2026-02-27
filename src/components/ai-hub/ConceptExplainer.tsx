import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Lightbulb, Search, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import ReactMarkdown from "react-markdown";

const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-hub`;

export const ConceptExplainer = () => {
  const [topic, setTopic] = useState("");
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const explainConcept = async () => {
    const trimmed = topic.trim();
    if (!trimmed || isLoading) return;
    if (trimmed.length > 200) {
      toast({ title: "Topic too long", description: "Please keep the topic under 200 characters.", variant: "destructive" });
      return;
    }

    setIsLoading(true);
    setResult("");

    try {
      const resp = await fetch(CHAT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
         messages: [{
  role: "user",
  content: `
Explain the topic "${trimmed}" in a very detailed and structured way.

Follow this structure strictly:

1. Introduction (Simple explanation in easy words)
2. Core Concept (In-depth technical explanation)
3. How It Works (Step-by-step breakdown if applicable)
4. Real-world Example
5. Advantages and Disadvantages (if applicable)
6. Code Example (if topic is programming-related)
7. Common Mistakes or Misconceptions
8. Conclusion (Short summary)

Make the explanation beginner-friendly but also technically deep.
Use headings and proper formatting.
`
}],
          type: "explainer",
          stream: true,
        }),
      });

      if (!resp.ok) {
        const err = await resp.json().catch(() => ({ error: "AI service error" }));
        throw new Error(err.error || `Error ${resp.status}`);
      }

      if (!resp.body) throw new Error("No response stream");

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let content = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        let newlineIdx: number;
        while ((newlineIdx = buffer.indexOf("\n")) !== -1) {
          let line = buffer.slice(0, newlineIdx);
          buffer = buffer.slice(newlineIdx + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (!line.startsWith("data: ")) continue;
          const jsonStr = line.slice(6).trim();
          if (jsonStr === "[DONE]") break;
          try {
            const parsed = JSON.parse(jsonStr);
            const delta = parsed.choices?.[0]?.delta?.content;
            if (delta) {
              content += delta;
              setResult(content);
            }
          } catch {
            // partial
          }
        }
      }

      if (!content) {
        setResult("Sorry, I couldn't generate an explanation. Please try again.");
      }
    } catch (e) {
      console.error("Explainer error:", e);
      toast({
        title: "AI Error",
        description: e instanceof Error ? e.message : "Failed to explain concept",
        variant: "destructive",
      });
      setResult("⚠️ An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5" />
          AI Concept Explainer
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex gap-2">
          <Input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && explainConcept()}
            placeholder="Enter a topic (e.g., Recursion, Machine Learning, Blockchain)"
            className="flex-1"
            disabled={isLoading}
            maxLength={200}
          />
          <Button onClick={explainConcept} disabled={isLoading || !topic.trim()}>
            {isLoading ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Search className="h-4 w-4 mr-2" />
            )}
            {isLoading ? "Explaining..." : "Explain"}
          </Button>
        </div>

        {(result || isLoading) && (
          <div className="animate-fade-in">
            {isLoading && !result && (
              <div className="flex items-center gap-3 justify-center py-8 text-muted-foreground">
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Generating detailed explanation...</span>
              </div>
            )}
            {result && (
              <div className="prose prose-sm dark:prose-invert max-w-none bg-muted/30 rounded-lg p-6 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
                <ReactMarkdown>{result}</ReactMarkdown>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
