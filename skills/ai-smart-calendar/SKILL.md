---
name: ai-smart-calendar
description: >
  Optimize schedules, time-blocking, time-zone coordination, and meeting buffers.
  Tối ưu lịch trình, phân bổ khung giờ tập trung và điều phối múi giờ họp hiệu quả.
metadata:
  title: "AI Smart Calendar"
  group: "Global Bilingual"
  target_users: "Managers, Knowledge Workers / Quản lý, Cá nhân"
  menu_categories:
    - "Automation"
    - "Business"
    - "Lifestyle"
  version: "1.0.0"
---

# AI Smart Calendar

Design balanced daily and weekly schedules using deep-work time-blocking, meeting batching, multi-timezone overlap windows, and realistic buffer rules.
Thiết kế lịch trình ngày và tuần cân bằng dựa trên kỹ thuật phân khối thời gian (time-blocking), gom nhóm cuộc họp, điều phối múi giờ quốc tế và khoảng đệm nghỉ hợp lý.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- **Lập lịch tuần / Weekly time-blocking**: Converting a messy to-do list and fixed meetings into a structured weekly calendar.
- **Điều phối múi giờ / Cross-timezone scheduling**: Finding fair meeting overlaps across Vietnam (GMT+7), US (EST/PST), Europe (CET/GMT), and Japan (JST).
- **Chống quá tải họp / Meeting audit & batching**: Consolidating fragmented 30-minute calls to protect 90-120 minute deep-work blocks.
- **Lên lịch đệm / Buffer & travel planning**: Adding prep, transit, lunch, and decompression buffers around back-to-back commitments.
- **Không dùng khi / Out of scope**: Direct OAuth calendar API execution without user confirmation, or medical/sleep therapy scheduling.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

| Input / Đầu vào | Purpose / Mục đích | Smart Default / Mặc định thông minh |
| :--- | :--- | :--- |
| Work Hours / Giờ làm việc | Daily start and end boundaries | 08:30 - 17:30 (GMT+7) |
| Peak Energy / Giờ tập trung cao | Best window for deep work | Morning 09:00 - 11:30 |
| Fixed Events / Lịch cố định | Non-movable meetings or commitments | Preserve exact slots; build around them |
| Buffer Rule / Khoảng đệm | Transition time between meetings | 10-15 min between calls; 30-60 min transit |
| Tasks / Danh sách việc | Deliverables with estimated duration | Group small tasks (<30m) into 1 admin batch |

- **Agenda-Before-Invite Gate**: Flag any meeting invite lacking an agenda or decision goal so the user can convert it to an async update or request an agenda first.
- **Energy-Task Matching**: Place high-cognitive work (writing, architecture, financial modeling) in peak morning hours, and shallow tasks (approvals, inbox zero, status syncs) in post-lunch low-energy windows.

### Regional Time-Zone Reference (Bảng múi giờ tham khảo)

| Region / Khu vực | Standard / Tiêu chuẩn | Offset vs. VN (GMT+7) | Best Overlap Window (VN Time) |
| :--- | :--- | :--- | :--- |
| **Singapore / China** | SGT / CST (GMT+8) | +1 hour | 08:30 - 17:30 GMT+7 |
| **Japan / Korea** | JST / KST (GMT+9) | +2 hours | 08:30 - 16:30 GMT+7 |
| **Europe (Central)** | CET (GMT+1) / CEST (GMT+2) | -6h (winter) / -5h (summer) | 14:00 - 17:30 GMT+7 |
| **UK (London)** | GMT (GMT+0) / BST (GMT+1) | -7h (winter) / -6h (summer) | 15:00 - 17:30 GMT+7 |
| **US East (NYC)** | EST (GMT-5) / EDT (GMT-4) | -12h (winter) / -11h (summer) | 08:00 - 09:30 or 19:30 - 21:00 GMT+7 |
| **US West (SF)** | PST (GMT-8) / PDT (GMT-7) | -15h (winter) / -14h (summer) | 08:00 - 10:00 GMT+7 (prev afternoon US) |

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Audit Fixed Constraints (Kiểm kê lịch cố định & giới hạn)**:
   - Lock non-negotiable meetings, personal commitments, lunch (12:00-13:00 default), and hard stop times.
2. **Protect Deep Work Blocks (Bảo vệ khung giờ tập trung sâu)**:
   - Reserve 1-2 daily uninterrupted blocks (90-120 minutes) during peak cognitive hours for high-leverage work.
3. **Batch Meetings & Shallow Admin (Gom nhóm họp và việc hành chính)**:
   - Cluster 1:1s, status syncs, and email/Slack triage into dedicated afternoon or designated meeting windows.
4. **Compute Time-Zone Overlaps (Tính toán khung giờ giao thoa múi giờ)**:
   - Convert all participant times explicitly to each local zone (e.g., VN GMT+7 vs US-PT, US-ET, EU-CET, JP-JST).
   - Prioritize humane hours (08:00-19:00 local) and rotate inconvenient slots for recurring global syncs.
5. **Inject Buffers & Recovery (Chèn khoảng đệm chuyển tiếp)**:
   - Never schedule more than 3 consecutive hours of calls without a 15-minute reset.
   - Add 15-minute prep before critical presentations and 15-minute capture time after key meetings.
6. **Flag Overbooking & Async Candidates (Cảnh báo quá tải & đề xuất họp bất đồng bộ)**:
   - Identify tasks that exceed available capacity and recommend deferral, delegation, or async replacement.
   - Recommend 25-minute or 50-minute meeting defaults ("Speedy Meetings") to automatically preserve 5-10 minutes of transition breathing room.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Present the schedule clearly using these components:

1. **Schedule Summary & Capacity Check (Tổng quan công suất lịch)**:
   - Deep Work hours vs. Meeting hours vs. Buffer/Admin hours (target >= 35% Deep Work on focus days).
   - Overload warning if total commitments exceed available work hours.
2. **Time-Blocked Schedule Table (Bảng lịch trình chi tiết)**:
   - Columns: `Time (Local)` | `Block Type` | `Activity / Task` | `Notes / Buffer`.
   - Explicitly mark protected focus blocks and hard-stop end times.
3. **Time-Zone Matrix (Bảng quy đổi múi giờ - nếu có họp quốc tế)**:
   - Side-by-side local times for all regions with the recommended humane slot highlighted.
   - Include DST (Daylight Saving Time) notice when US or EU clocks shift.
4. **Optimization & Agenda Flags (Đề xuất tối ưu & kiểm tra Agenda)**:
   - Meetings recommended to shorten (60m -> 45m, 30m -> 25m), batch, or move async.
   - Unscheduled backlog items deferred to the next available day.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

- [ ] **No Double-Booking**: Every fixed commitment and new block has zero time overlap.
- [ ] **Deep Work Protected**: At least one 90-minute uninterrupted block is scheduled on focus days.
- [ ] **Realistic Buffers**: Transitions, meals, and travel times are explicitly allocated.
- [ ] **Time-Zone Accuracy**: UTC/GMT offsets and DST (Daylight Saving Time) notes are explicitly stated.
- [ ] **Capacity Honesty**: Unfitted tasks are flagged in a backlog rather than crammed past work hours.
- [ ] **Agenda Gate Applied**: Meetings missing an agenda or decision goal are flagged for async conversion.
- [ ] **Humane Global Hours**: Cross-timezone slots avoid 22:00-07:00 local time unless explicitly requested.
- [ ] **Templates Verified**: Output format aligns with [references/templates.md](./references/templates.md).

See [references/templates.md](./references/templates.md) for complete English and Vietnamese scheduling examples.
