# AI Nhà Hàng (`AI-33`)

> **Tạo thực đơn và tính giá vốn món ăn.** — Dành cho **Chủ nhà hàng** | Phân nhóm: **Việt Nam** | Danh mục: `New Skills, Business, Made for Vietnam`

Tạo thực đơn và tính giá vốn món ăn.

---

## Khi nào sử dụng (When to Use)

- Khi mở quán mới hoặc làm mới thực đơn (menu revamp) cần chốt danh sách món, định giá bán và kiểm soát biên lợi nhuận gộp.
- Khi giá nguyên liệu đầu vào biến động (thịt, hải sản, rau củ, gia vị) khiến tỷ lệ Food Cost tăng vượt ngưỡng an toàn và cần tính lại giá bán hoặc điều chỉnh định lượng.
- Khi cần phân tích dữ liệu bán hàng hiện tại để biết món nào đang "kéo lãi" (**Stars**), món nào bán chạy nhưng lãi mỏng (**Plowhorses**), món lãi cao nhưng ít người gọi (**Puzzles**) và món cần cắt bỏ (**Dogs**).
- Khi cần viết lại mô tả món ăn trên menu/app giao đồ ăn (ShopeeFood, GrabFood) và thiết kế combo/upsell để nâng **AOV (Average Order Value)**.
- Khi cần kiểm tra chênh lệch chi phí giữa bán tại chỗ (dine-in) và bán mang đi/app giao hàng (bao bì + chiết khấu sàn).

## Quy trình thực hiện (Workflow)

1. Tăng giá bán tương ứng hoặc nâng cấp trải nghiệm trình bày.
2. Giảm nhẹ định lượng nguyên liệu đắt (ví dụ: giảm 10–15% thịt/hải sản) nhưng tăng phần rau/nước sốt để giữ cảm nhận đầy đặn.
3. Ghép món đó vào Combo cùng đồ uống lãi cao để kéo Food Cost tổng đơn xuống dưới 35%.
4. **Stars (Lãi cao – Bán chạy)**: Giữ nguyên công thức, đặt ở vị trí "điểm vàng" trên menu (khung viền/góc trên bên phải), dùng làm món chữ ký (Signature).
5. **Plowhorses (Lãi thấp – Bán chạy)**: Kéo khách nhưng ăn mòn biên lãi → tối ưu lại BOM, tăng giá nhẹ 5–8% hoặc bán kèm đồ uống/món phụ lãi cao.
6. **Puzzles (Lãi cao – Bán chậm)**: Cần đẩy truyền thông, viết lại mô tả hấp dẫn hơn, chụp ảnh lại, đưa vào combo hoặc đào tạo nhân viên upsell.

## Tài liệu bên trong

- [skills/ai-nha-hang/SKILL.md](./skills/ai-nha-hang/SKILL.md) — Hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và Checklist kiểm chứng.
- [skills/ai-nha-hang/references/templates.md](./skills/ai-nha-hang/references/templates.md) — Biểu mẫu copy-ready & ví dụ thực tế tiếng Việt.

---

## Cài đặt (Installation)

```bash
git clone https://github.com/vbc-official/ai-nha-hang.git
```

### Antigravity (dạng Plugin)
Chép thư mục `ai-nha-hang/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-nha-hang\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-nha-hang/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (dạng Skill độc lập)
Chép thư mục `skills/ai-nha-hang/` vào thư mục skills tương ứng (`~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án).

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** — Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (Cộng đồng Doanh nghiệp Việt Nam).
Thuộc bộ sưu tập [vbc-official/ai-skills](https://github.com/vbc-official/ai-skills).
