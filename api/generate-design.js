/* eslint-env node */

const MAX_TEXT = 220;

function cleanText(value, fallback = "") {
  if (typeof value !== "string") return fallback;
  return value.replace(/\s+/g, " ").trim().slice(0, MAX_TEXT);
}

function cleanArray(value, allowed, limit = 6) {
  if (!Array.isArray(value)) return [];
  const allowedSet = new Set(allowed);
  return [...new Set(value.filter((item) => typeof item === "string" && allowedSet.has(item)))].slice(0, limit);
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.AI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "AI_API_KEY is not configured" });
  }

  const { content } = req.body || {};
  if (!content || typeof content !== "object") {
    return res.status(400).json({ error: "Missing content" });
  }

  const projectSlugs = Array.isArray(content.projects)
    ? content.projects.map((project) => project.title).filter(Boolean)
    : [];
  const skillNames = Array.isArray(content.skills)
    ? content.skills.flatMap((group) => (Array.isArray(group.items) ? group.items : []))
    : [];
  const companies = Array.isArray(content.experience)
    ? content.experience.map((item) => item.company).filter(Boolean)
    : [];

  const baseUrl = (process.env.AI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
  const model = process.env.AI_MODEL || "gpt-4o-mini";

  const system = [
    "You are generating a portfolio website plan from a developer's configured content.",
    "Return only valid JSON. No markdown and no explanation.",
    "Write concise, professional copy.",
    "Only reference project titles, skill names, and companies that exist in the content.",
  ].join(" ");

  const user = [
    "Content:",
    JSON.stringify(content),
    "",
    "Return JSON with this shape:",
    "{",
    '  "hero": { "eyebrow": string, "title": string, "subtitle": string, "ctaPrimary": string, "ctaSecondary": string },',
    '  "about": string,',
    '  "skills": { "title": string, "intro": string, "featured": string[] },',
    '  "projects": { "title": string, "intro": string, "featuredSlugs": string[] },',
    '  "experience": { "title": string, "intro": string, "featuredCompanies": string[] },',
    '  "contact": { "title": string, "message": string, "cta": string }',
    "}",
    "",
    "featuredSlugs must be project titles from the content.",
    "featured must be skill names from the content.",
    "featuredCompanies must be company names from the content.",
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
        max_tokens: 700,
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

    const plan = {
      hero: {
        eyebrow: cleanText(parsed?.hero?.eyebrow, "Generated portfolio"),
        title: cleanText(parsed?.hero?.title, "Latrell Marable"),
        subtitle: cleanText(parsed?.hero?.subtitle, "Backend developer building Laravel systems with security, testing, and production reliability in mind."),
        ctaPrimary: cleanText(parsed?.hero?.ctaPrimary, "View projects"),
        ctaSecondary: cleanText(parsed?.hero?.ctaSecondary, "Contact"),
      },
      about: cleanText(parsed?.about, ""),
      skills: {
        title: cleanText(parsed?.skills?.title, "Skills"),
        intro: cleanText(parsed?.skills?.intro, ""),
        featured: cleanArray(parsed?.skills?.featured, skillNames),
      },
      projects: {
        title: cleanText(parsed?.projects?.title, "Projects"),
        intro: cleanText(parsed?.projects?.intro, ""),
        featuredSlugs: cleanArray(parsed?.projects?.featuredSlugs, projectSlugs),
      },
      experience: {
        title: cleanText(parsed?.experience?.title, "Experience"),
        intro: cleanText(parsed?.experience?.intro, ""),
        featuredCompanies: cleanArray(parsed?.experience?.featuredCompanies, companies),
      },
      contact: {
        title: cleanText(parsed?.contact?.title, "Contact"),
        message: cleanText(parsed?.contact?.message, ""),
        cta: cleanText(parsed?.contact?.cta, "Email me"),
      },
    };

    return res.status(200).json({ plan });
  } catch (error) {
    return res.status(502).json({ error: error.message || "Generation failed" });
  }
}