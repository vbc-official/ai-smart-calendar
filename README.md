# AI Smart Calendar

> **EN:** Optimize schedules, time-blocking, time-zone coordination, and meeting buffers | **VI:** Tối ưu lịch trình, phân bổ khung giờ tập trung và điều phối múi giờ họp
> **Target Users / Đối tượng:** Managers, Knowledge Workers / Quản lý, Cá nhân | **Group:** Global Bilingual | **Categories:** `Automation, Business, Lifestyle`

Optimize schedules, time-blocking, time-zone coordination, and meeting buffers. Tối ưu lịch trình, phân bổ khung giờ tập trung và điều phối múi giờ họp.

---

## When to Use / Khi nào sử dụng

- **Lập lịch tuần / Weekly time-blocking**: Converting a messy to-do list and fixed meetings into a structured weekly calendar.
- **Điều phối múi giờ / Cross-timezone scheduling**: Finding fair meeting overlaps across Vietnam (GMT+7), US (EST/PST), Europe (CET/GMT), and Japan (JST).
- **Chống quá tải họp / Meeting audit & batching**: Consolidating fragmented 30-minute calls to protect 90-120 minute deep-work blocks.
- **Lên lịch đệm / Buffer & travel planning**: Adding prep, transit, lunch, and decompression buffers around back-to-back commitments.
- **Không dùng khi / Out of scope**: Direct OAuth calendar API execution without user confirmation, or medical/sleep therapy scheduling.

## Workflow / Quy trình thực hiện

1. **Audit Fixed Constraints (Kiểm kê lịch cố định & giới hạn)**:
2. **Protect Deep Work Blocks (Bảo vệ khung giờ tập trung sâu)**:
3. **Batch Meetings & Shallow Admin (Gom nhóm họp và việc hành chính)**:
4. **Compute Time-Zone Overlaps (Tính toán khung giờ giao thoa múi giờ)**:
5. **Inject Buffers & Recovery (Chèn khoảng đệm chuyển tiếp)**:
6. **Flag Overbooking & Async Candidates (Cảnh báo quá tải & đề xuất họp bất đồng bộ)**:

## Inside This Skill / Tài liệu bên trong

- [skills/ai-smart-calendar/SKILL.md](./skills/ai-smart-calendar/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-smart-calendar/references/templates.md](./skills/ai-smart-calendar/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-smart-calendar.git
```

### Antigravity (Plugin)
Copy `ai-smart-calendar/` into your plugins directory / Chép thư mục `ai-smart-calendar/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-smart-calendar\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-smart-calendar/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-smart-calendar/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-smart-calendar/SKILL.md` and bilingual templates in `skills/ai-smart-calendar/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Lập lịch tuần / Weekly time-blocking: Converting a messy to-do list and fixed meetings into a structured weekly calendar"*
- *"Điều phối múi giờ / Cross-timezone scheduling: Finding fair meeting overlaps across Vietnam (GMT+7), US (EST/PST), Europe (CET/GMT), and Japan (JST)"*
- *"Chống quá tải họp / Meeting audit & batching: Consolidating fragmented 30-minute calls to protect 90-120 minute deep-work blocks"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
