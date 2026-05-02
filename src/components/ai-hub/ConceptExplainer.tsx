import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Lightbulb, Search, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import ReactMarkdown from "react-markdown";

export const ConceptExplainer = () => {
  const [topic, setTopic] = useState("");
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const explainConcept = async () => {
    const trimmed = topic.trim();
    if (!trimmed || isLoading) return;

    if (trimmed.length > 200) {
      toast({
        title: "Topic too long",
        description: "Keep it under 200 characters.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setResult("");

    try {
      const apiKey = import.meta.env.VITE_GROQ_API_KEY;

      if (!apiKey) {
        throw new Error("Missing GROQ API key");
      }

      const prompt = `
Explain the topic "${trimmed}" in a very detailed and structured way.

Follow this structure strictly:

1. Introduction (Simple explanation)
2. Core Concept (Technical depth)
3. How It Works (Step-by-step)
4. Real-world Example
5. Advantages and Disadvantages
6. Code Example (if applicable)
7. Common Mistakes
8. Conclusion

Make it beginner-friendly but technically strong.
Use proper markdown formatting.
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
            model: "llama-3.3-70b-versatile",
            messages: [
              {
                role: "system",
                content:
                  "You are a strict educational assistant. Always follow formatting instructions exactly.",
              },
              {
                role: "user",
                content: prompt,
              },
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

      const text = data?.choices?.[0]?.message?.content;

      if (!text) {
        throw new Error("Empty response from AI");
      }

      setResult(text);
    } catch (e) {
      console.error("Explainer error:", e);
      toast({
        title: "AI Error",
        description:
          e instanceof Error ? e.message : "Failed to explain concept",
        variant: "destructive",
      });

      setResult("⚠️ Failed to generate explanation. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-5 w-5" />
          AI Concept Explainer (Groq)
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="flex gap-2">
          <Input
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && explainConcept()}
            placeholder="e.g. Recursion, AI, Blockchain"
            disabled={isLoading}
          />

          <Button
            onClick={explainConcept}
            disabled={isLoading || !topic.trim()}
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Search className="h-4 w-4" />
            )}
            {isLoading ? "Explaining..." : "Explain"}
          </Button>
        </div>

        {(result || isLoading) && (
          <div className="prose prose-sm dark:prose-invert max-w-none bg-muted/30 rounded-lg p-6">
            {isLoading && !result ? (
              <div className="flex items-center gap-2 text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" />
                Generating explanation...
              </div>
            ) : (
              <ReactMarkdown>{result}</ReactMarkdown>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
