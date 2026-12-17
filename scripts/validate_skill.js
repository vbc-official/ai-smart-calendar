#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
