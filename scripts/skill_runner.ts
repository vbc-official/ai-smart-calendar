import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-smart-calendar",
  "title": "AI Smart Calendar - Optimize schedules, time-blocking, time-zone coordination, and meeting buffers | Tối ưu lịch trình, phân bổ khung giờ tập trung và điều phối múi giờ họp",
  "description": "Optimize schedules, time-blocking, time-zone coordination, and meeting buffers. Tối ưu lịch trình, phân bổ khung giờ tập trung và điều phối múi giờ họp. Target: Managers, Knowledge Workers / Quản lý, Cá nhân.",
  "prompts": [
    "Lập lịch tuần / Weekly time-blocking: Converting a messy to-do list and fixed meetings into a structured weekly calendar",
    "Điều phối múi giờ / Cross-timezone scheduling: Finding fair meeting overlaps across Vietnam (GMT+7), US (EST/PST), Europe (CET/GMT), and Japan (JST)",
    "Chống quá tải họp / Meeting audit & batching: Consolidating fragmented 30-minute calls to protect 90-120 minute deep-work blocks"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

export function formatPromptChecklist(): string {
  return SKILL_SPEC.prompts.map((p, i) => `${i + 1}. [ ] ${p}`).join("\n");
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
