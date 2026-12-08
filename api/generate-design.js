/* eslint-env node */

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.AI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "AI_API_KEY is not configured" });
  }

  const { content, counts } = req.body || {};
  if (!content || !counts || typeof counts !== "object") {
    return res.status(400).json({ error: "Missing content or counts" });
  }

  const baseUrl = (process.env.AI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
  const model = process.env.AI_MODEL || "gpt-4o-mini";

  const system = [
    "You are a design planner for a developer portfolio.",
    "Choose one existing section variant for each section.",
    "Return only a JSON object. No markdown, no explanation.",
  ].join(" ");

  const user = [
    "Content summary:",
    JSON.stringify(content),
    "",
    "Available variant counts by section:",
    JSON.stringify(counts),
    "",
    "Return JSON with exactly these keys: nav, hero, skills, practice, experience, projects, contact, footer.",
    "Each value must be an integer from 0 to its count minus 1.",
    "Choose a coherent, readable layout that fits the content. Prefer variety without making the page feel disjointed.",
  ].join("\n");

  try {
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.7,
        max_tokens: 240,
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      throw new Error(`AI request failed: ${response.status} ${detail.slice(0, 200)}`);
    }

    const data = await response.json();
    const text = data?.choices?.[0]?.message?.content || "";
    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");
    if (start === -1 || end === -1 || end <= start) {
      throw new Error("AI response did not contain JSON");
    }

    const parsed = JSON.parse(text.slice(start, end + 1));
    const selection = {};

    for (const [section, count] of Object.entries(counts)) {
      const value = parsed?.[section];
      if (!Number.isInteger(value) || value < 0 || value >= count) {
        throw new Error(`Invalid variant for ${section}`);
      }
      selection[section] = value;
    }

    return res.status(200).json({ selection });
  } catch (error) {
    return res.status(502).json({ error: error.message || "Generation failed" });
  }
}