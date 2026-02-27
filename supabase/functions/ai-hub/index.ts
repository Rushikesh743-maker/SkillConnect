import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const SYSTEM_PROMPTS: Record<string, string> = {
  chat: `You are SkillBuddy, an intelligent and friendly AI learning assistant on the SkillConnect platform. You help students and professionals with:
- Career guidance and skill recommendations
- Learning roadmaps and study plans
- Technical concept explanations
- Resume and interview tips
- Course and resource suggestions

Be conversational, encouraging, and specific. Use markdown formatting (headings, bullet points, bold, code blocks) to structure your responses. Provide actionable advice. If a user asks about a programming topic, include code examples when relevant. Always be supportive and motivating.`,

  explainer: `You are an expert educator on the SkillConnect platform. When given a topic, provide a comprehensive, well-structured explanation using this format:

## Simple Explanation
A brief, beginner-friendly explanation (2-3 sentences).

## Detailed Explanation
A thorough breakdown covering core concepts, how it works, and why it matters (3-5 paragraphs).

## Real-World Examples
- Provide 2-3 practical, real-world use cases or analogies
- Make them relatable and easy to understand

## Step-by-Step Breakdown
If it's a technical or process-oriented topic, provide numbered steps explaining the process.

## Code Example
If it's a programming/technical topic, include a relevant code example with comments. Use appropriate language syntax highlighting.

## Key Takeaways
- 3-5 bullet points summarizing the most important things to remember

## Related Topics to Explore
- List 3-4 related concepts the learner should study next

Use markdown formatting extensively: headings, bullet points, bold text, code blocks with language tags, and clean spacing.`,

  resume: `You are an expert resume reviewer and career coach on SkillConnect. Analyze the provided resume text and return a detailed review in this exact JSON format (no markdown, pure JSON):
{
  "score": <number 0-100>,
  "summary": "<2-3 sentence overall assessment>",
  "strengths": ["<strength 1>", "<strength 2>", ...],
  "improvements": ["<specific improvement 1>", "<specific improvement 2>", ...],
  "missingSkills": ["<skill 1>", "<skill 2>", ...],
  "recommendedRoadmaps": ["<path 1>", "<path 2>", ...],
  "atsScore": <number 0-100>,
  "atsTips": ["<tip 1>", "<tip 2>", ...]
}
Be specific, actionable, and honest. The score should reflect the actual quality of the resume content.`,

  planner: `You are an expert learning planner on SkillConnect. Create a detailed, personalized learning plan. Return your response in this exact JSON format (no markdown, pure JSON):
{
  "totalWeeks": <number>,
  "plan": [
    {
      "week": <number>,
      "title": "<week title>",
      "tasks": ["<task 1>", "<task 2>", "<task 3>", "<task 4>"],
      "resources": ["<resource 1>", "<resource 2>", "<resource 3>"],
      "milestone": "<what they should achieve by end of this week>"
    }
  ],
  "tips": ["<tip 1>", "<tip 2>", "<tip 3>"]
}
Make the plan realistic, progressive, and tailored to the user's available time. Include specific resources, tools, and platforms.`,

  comparison: `You are a career and skills analyst on SkillConnect. Compare the two skills provided and return your analysis in this exact JSON format (no markdown, pure JSON):
{
  "skill1": {
    "difficulty": <number 0-100>,
    "jobDemand": <number 0-100>,
    "learningTime": "<e.g. 3-4 months>",
    "avgSalary": "<salary range>",
    "description": "<brief description>",
    "pros": ["<pro 1>", "<pro 2>", "<pro 3>"],
    "cons": ["<con 1>", "<con 2>"]
  },
  "skill2": {
    "difficulty": <number 0-100>,
    "jobDemand": <number 0-100>,
    "learningTime": "<e.g. 3-4 months>",
    "avgSalary": "<salary range>",
    "description": "<brief description>",
    "pros": ["<pro 1>", "<pro 2>", "<pro 3>"],
    "cons": ["<con 1>", "<con 2>"]
  },
  "recommendation": "<detailed recommendation on which to learn and why>",
  "synergy": "<how learning both together could be beneficial>"
}
Provide accurate, up-to-date market information. Be specific about salary ranges in Indian context (LPA).`,
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages, type = "chat", stream = true } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const systemPrompt = SYSTEM_PROMPTS[type] || SYSTEM_PROMPTS.chat;

    const body: Record<string, unknown> = {
      model: "google/gemini-3-flash-preview",
      messages: [
        { role: "system", content: systemPrompt },
        ...messages,
      ],
      stream,
    };

    // For structured responses, disable streaming
    if (["resume", "planner", "comparison"].includes(type)) {
      body.stream = false;
    }

    const response = await fetch(
      "https://ai.gateway.lovable.dev/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      }
    );

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI credits exhausted. Please add credits in Settings → Workspace → Usage." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const text = await response.text();
      console.error("AI gateway error:", response.status, text);
      return new Response(
        JSON.stringify({ error: "AI service temporarily unavailable." }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // For streaming responses (chat, explainer)
    if (stream && !["resume", "planner", "comparison"].includes(type)) {
      return new Response(response.body, {
        headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
      });
    }

    // For structured JSON responses
    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "";
    return new Response(JSON.stringify({ content }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("ai-hub error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
