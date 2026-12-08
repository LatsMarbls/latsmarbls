import { DESIGN_SECTIONS, DESIGN_VARIANTS } from "./registry";
import { profile, meta } from "../content/site";
import { skillGroups } from "../content/skills";
import { projects } from "../content/projects";
import { experience } from "../content/history";
import { practices } from "../content/practice";

export const AI_CACHE_KEY = "lm-design-ai-v1";

export const VARIANT_COUNTS = Object.fromEntries(
  DESIGN_SECTIONS.map((section) => [section, DESIGN_VARIANTS[section]?.length || 1])
);

function hashString(value) {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return `h${Math.abs(hash).toString(36)}`;
}

export function getContentSummary() {
  return {
    profile: {
      role: profile.role,
      location: profile.location,
      intro: profile.intro,
      availability: profile.availability,
    },
    meta,
    skills: skillGroups.map((group) => ({
      category: group.category,
      items: group.items,
    })),
    projects: projects.map((project) => ({
      title: project.title,
      summary: project.summary,
      highlights: project.highlights,
      stack: project.stack,
      kind: project.kind,
    })),
    experience: experience.map((item) => ({
      company: item.company,
      role: item.role,
      period: item.period,
      summary: item.summary,
      stack: item.stack,
    })),
    practice: practices.map((item) => ({
      title: item.title,
      body: item.body,
    })),
  };
}

export function contentHash(summary) {
  return hashString(JSON.stringify(summary));
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

export function isValidPlan(plan) {
  if (!plan || typeof plan !== "object") return false;
  if (!plan.hero || typeof plan.hero !== "object") return false;
  if (!isNonEmptyString(plan.hero.title)) return false;
  if (!isNonEmptyString(plan.hero.subtitle)) return false;
  if (plan.about !== undefined && typeof plan.about !== "string") return false;
  if (!plan.skills || typeof plan.skills !== "object") return false;
  if (!plan.projects || typeof plan.projects !== "object") return false;
  if (!plan.experience || typeof plan.experience !== "object") return false;
  if (!plan.contact || typeof plan.contact !== "object") return false;
  return true;
}

export function readCachedPlan(hash) {
  try {
    const raw = localStorage.getItem(AI_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.hash !== hash) return null;
    if (!isValidPlan(parsed.plan)) return null;
    return parsed.plan;
  } catch {
    return null;
  }
}

export function writeCachedPlan(hash, plan) {
  try {
    localStorage.setItem(
      AI_CACHE_KEY,
      JSON.stringify({ hash, plan, createdAt: Date.now() })
    );
  } catch {
    // Ignore storage errors.
  }
}

export async function fetchGeneratedPlan(content, hash, { timeout = 12000 } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch("/api/generate-design", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
      signal: controller.signal,
    });

    if (!response.ok) return null;

    const data = await response.json();
    if (!isValidPlan(data?.plan)) return null;

    writeCachedPlan(hash, data.plan);
    return data.plan;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

// Backwards-compatible aliases for the previous variant-plan flow.
export const readCachedSelection = readCachedPlan;
export const writeCachedSelection = writeCachedPlan;
export const fetchGeneratedSelection = fetchGeneratedPlan;
export function isValidGeneratedSelection(plan) {
  return isValidPlan(plan);
}