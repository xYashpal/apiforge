import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const SYSTEM_PROMPT = `You are an expert REST API architect. When given a description, respond ONLY with a raw JSON object — no markdown, no code fences, no explanation text.

Return exactly this JSON structure:
{
  "title": "Short API name",
  "description": "One line description",
  "baseUrl": "/api/v1",
  "endpoints": [
    {
      "method": "GET",
      "path": "/resource",
      "description": "What it does",
      "requestBody": null,
      "responseBody": "{ \\"id\\": 1, \\"name\\": \\"example\\" }"
    }
  ],
  "schema": "Full SQL CREATE TABLE statements",
  "sampleJSON": "A realistic JSON object or array",
  "backendCode": "Complete Express.js app with all routes, middleware, error handling and CRUD"
}

Rules:
- Generate exactly 6-8 endpoints covering full CRUD
- schema must have all tables with proper foreign keys
- backendCode must be a complete working Express.js app (not just snippets)
- sampleJSON must be realistic with 3-4 sample records
- Return ONLY the JSON object, nothing else`;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { prompt } = req.body;
  if (!prompt || typeof prompt !== "string" || prompt.trim().length < 5) {
    return res.status(400).json({ error: "Please provide a valid API description." });
  }

  if (!process.env.GROQ_API_KEY) {
    return res.status(500).json({ error: "GROQ_API_KEY is not set. Add it to your .env.local file." });
  }

  try {
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      max_tokens: 4096,
      temperature: 0.3,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: `Generate a complete REST API for: ${prompt.trim()}` },
      ],
    });

    let raw = completion.choices[0]?.message?.content?.trim() || "";

    // Strip markdown fences if model wraps output anyway
    const fenceMatch = raw.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (fenceMatch) raw = fenceMatch[1].trim();
    const objMatch = raw.match(/\{[\s\S]*\}/);
    if (objMatch) raw = objMatch[0];

    const data = JSON.parse(raw);
    return res.status(200).json({ success: true, data });
  } catch (err) {
    console.error("Groq API error:", err);
    if (err instanceof SyntaxError) {
      return res.status(500).json({ error: "AI returned invalid JSON. Please try again." });
    }
    return res.status(500).json({ error: err.message || "Generation failed. Please try again." });
  }
}
