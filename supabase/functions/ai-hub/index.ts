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
  return new Response("ok", {
    status: 200,
    headers: corsHeaders,
  });
}

  try {
    const { messages, type = "chat", stream = true } = await req.json();
   const systemPrompt = SYSTEM_PROMPTS[type] || SYSTEM_PROMPTS.chat;

// 🔐 Gemini key
const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY");
if (!GEMINI_API_KEY) throw new Error("GEMINI_API_KEY is not configured");

// Build a single prompt (keeps your current behavior)
const userText = messages.map((m: any) => m.content).join("\n");
const prompt = `${systemPrompt}\n\n${userText}`;

// Decide streaming vs non-streaming
const isStructured = ["resume", "planner", "comparison"].includes(type);

// 🔄 NON-STREAM (for structured JSON responses)
if (isStructured) {
  const resp = await fetch(
    `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
      }),
    }
  );

  if (!resp.ok) {
    const text = await resp.text();
    console.error("Gemini error:", resp.status, text);
    return new Response(
      JSON.stringify({ error: "AI service temporarily unavailable." }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }

  const data = await resp.json();
  const content =
    data.candidates?.[0]?.content?.parts?.[0]?.text || "";

  return new Response(JSON.stringify({ content }), {
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

// 🔄 STREAM (for chat / explainer)
const geminiResp = await fetch(
  `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:streamGenerateContent?key=${GEMINI_API_KEY}`,
  {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    }),
  }
);

if (!geminiResp.ok || !geminiResp.body) {
  const text = await geminiResp.text();
  console.error("Gemini stream error:", text);
  return new Response(
    JSON.stringify({ error: "AI service temporarily unavailable." }),
    { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
  );
}

// Convert Gemini stream → your existing OpenAI-style stream
const encoder = new TextEncoder();
const decoder = new TextDecoder();

const streamOut = new ReadableStream({
  async start(controller) {
    const reader = geminiResp.body!.getReader();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });

      // Gemini streaming sends chunks; try to split by newlines
      let idx: number;
      while ((idx = buffer.indexOf("\n")) !== -1) {
        const line = buffer.slice(0, idx).trim();
        buffer = buffer.slice(idx + 1);

        if (!line) continue;

        try {
          const parsed = JSON.parse(line);
          const text =
            parsed.candidates?.[0]?.content?.parts?.[0]?.text;

          if (text) {
            const formatted = `data: ${JSON.stringify({
              choices: [{ delta: { content: text } }],
            })}\n\n`;

            controller.enqueue(encoder.encode(formatted));
          }
        } catch {
          // ignore partial JSON
        }
      }
    }

    controller.enqueue(encoder.encode("data: [DONE]\n\n"));
    controller.close();
  },
});

return new Response(streamOut, {
  headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
});
  } catch (e) {
    console.error("ai-hub error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
