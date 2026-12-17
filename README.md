# AI Nhà Hàng

> **EN:** Design restaurant menus and calculate food costs | **VI:** Tạo thực đơn và tính giá vốn món ăn
> **Target Users / Đối tượng:** Restaurant Owners / Chủ nhà hàng | **Group:** Việt Nam | **Categories:** `New Skills, Business, Made for Vietnam`

Design restaurant menus and calculate food costs. Tạo thực đơn và tính giá vốn món ăn.

---

## When to Use / Khi nào sử dụng

- Khi mở quán mới hoặc làm mới thực đơn (menu revamp) cần chốt danh sách món, định giá bán và kiểm soát biên lợi nhuận gộp.
- Khi giá nguyên liệu đầu vào biến động (thịt, hải sản, rau củ, gia vị) khiến tỷ lệ Food Cost tăng vượt ngưỡng an toàn và cần tính lại giá bán hoặc điều chỉnh định lượng.
- Khi cần phân tích dữ liệu bán hàng hiện tại để biết món nào đang "kéo lãi" (**Stars**), món nào bán chạy nhưng lãi mỏng (**Plowhorses**), món lãi cao nhưng ít người gọi (**Puzzles**) và món cần cắt bỏ (**Dogs**).
- Khi cần viết lại mô tả món ăn trên menu/app giao đồ ăn (ShopeeFood, GrabFood) và thiết kế combo/upsell để nâng **AOV (Average Order Value)**.
- Khi cần kiểm tra chênh lệch chi phí giữa bán tại chỗ (dine-in) và bán mang đi/app giao hàng (bao bì + chiết khấu sàn).

## Workflow / Quy trình thực hiện

1. Chuẩn hóa Định lượng & Tính Hao hụt Sơ chế (BOM & Yield %)
2. Tính Giá vốn Món ăn (Food Cost %) & Định giá Bán
3. Phân tích Ma trận Menu Engineering (4 Nhóm Món)
4. Viết Mô tả Món & Thiết kế Combo Tăng AOV
5. Ngưỡng Tham chiếu Food Cost % Theo Phân khúc F&B Việt Nam
6. Quy tắc Tâm lý Giá & Trình bày Thực đơn

## Inside This Skill / Tài liệu bên trong

- [skills/ai-nha-hang/SKILL.md](./skills/ai-nha-hang/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-nha-hang/references/templates.md](./skills/ai-nha-hang/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-nha-hang.git
```

### Antigravity (Plugin)
Copy `ai-nha-hang/` into your plugins directory / Chép thư mục `ai-nha-hang/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-nha-hang\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-nha-hang/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-nha-hang/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-nha-hang/SKILL.md` and bilingual templates in `skills/ai-nha-hang/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Khi mở quán mới hoặc làm mới thực đơn (menu revamp) cần chốt danh sách món, định giá bán và kiểm soát biên lợi nhuận gộp"*
- *"Khi giá nguyên liệu đầu vào biến động (thịt, hải sản, rau củ, gia vị) khiến tỷ lệ Food Cost tăng vượt ngưỡng an toàn và cần tính lại giá bán hoặc điều chỉnh định lượng"*
- *"Khi cần phân tích dữ liệu bán hàng hiện tại để biết món nào đang "kéo lãi" (Stars), món nào bán chạy nhưng lãi mỏng (Plowhorses), món lãi cao nhưng ít người gọi (Puzzles) và món cần cắt bỏ (Dogs)"*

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
