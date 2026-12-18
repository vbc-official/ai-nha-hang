# AI Nhà Hàng

> **Mô tả:** Tạo thực đơn và tính giá vốn món ăn
> **Đối tượng:** Chủ nhà hàng | **Nhóm:** Việt Nam | **Danh mục:** `New Skills, Business, Made for Vietnam`

Tạo thực đơn và tính giá vốn món ăn.

---

## Khi nào sử dụng

- Khi mở quán mới hoặc làm mới thực đơn (menu revamp) cần chốt danh sách món, định giá bán và kiểm soát biên lợi nhuận gộp.
- Khi giá nguyên liệu đầu vào biến động (thịt, hải sản, rau củ, gia vị) khiến tỷ lệ Food Cost tăng vượt ngưỡng an toàn và cần tính lại giá bán hoặc điều chỉnh định lượng.
- Khi cần phân tích dữ liệu bán hàng hiện tại để biết món nào đang "kéo lãi" (**Stars**), món nào bán chạy nhưng lãi mỏng (**Plowhorses**), món lãi cao nhưng ít người gọi (**Puzzles**) và món cần cắt bỏ (**Dogs**).
- Khi cần viết lại mô tả món ăn trên menu/app giao đồ ăn (ShopeeFood, GrabFood) và thiết kế combo/upsell để nâng **AOV (Average Order Value)**.
- Khi cần kiểm tra chênh lệch chi phí giữa bán tại chỗ (dine-in) và bán mang đi/app giao hàng (bao bì + chiết khấu sàn).

## Quy trình thực hiện

1. Chuẩn hóa Định lượng & Tính Hao hụt Sơ chế (BOM & Yield %)
2. Tính Giá vốn Món ăn (Food Cost %) & Định giá Bán
3. Phân tích Ma trận Menu Engineering (4 Nhóm Món)
4. Viết Mô tả Món & Thiết kế Combo Tăng AOV
5. Ngưỡng Tham chiếu Food Cost % Theo Phân khúc F&B Việt Nam
6. Quy tắc Tâm lý Giá & Trình bày Thực đơn

## Tài liệu bên trong

- [skills/ai-nha-hang/SKILL.md](./skills/ai-nha-hang/SKILL.md) - Tài liệu hướng dẫn vận hành, Smart Defaults, cấu trúc đầu ra và tiêu chuẩn kiểm tra.
- [skills/ai-nha-hang/references/templates.md](./skills/ai-nha-hang/references/templates.md) - Biểu mẫu và ví dụ thực tế sẵn sàng áp dụng.

---

## Hướng dẫn cài đặt

```bash
git clone https://github.com/vbc-official/ai-nha-hang.git
```

### Antigravity (Dạng Plugin)
Chép thư mục `ai-nha-hang/` vào thư mục plugins:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-nha-hang\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-nha-hang/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Dạng Skill độc lập)
Chép thư mục `skills/ai-nha-hang/` vào `~/.gemini/config/skills/`, `~/.claude/skills/`, hoặc `.agents/skills/` trong dự án của bạn.

---

## Chức năng Cốt lõi

1. **Thực thi AI có cấu trúc:** Nạp toàn bộ quy trình vận hành trong `skills/ai-nha-hang/SKILL.md` và biểu mẫu chuẩn tại `skills/ai-nha-hang/references/templates.md`.
2. **Kiểm tra dữ liệu đầu vào:** Xác thực các trường ngữ cảnh bắt buộc (`goal`, `context`, `audience`, `outputFormat`) trước khi thực thi.

### Câu lệnh mẫu
- *"Khi mở quán mới hoặc làm mới thực đơn (menu revamp) cần chốt danh sách món, định giá bán và kiểm soát biên lợi nhuận gộp"*
- *"Khi giá nguyên liệu đầu vào biến động (thịt, hải sản, rau củ, gia vị) khiến tỷ lệ Food Cost tăng vượt ngưỡng an toàn và cần tính lại giá bán hoặc điều chỉnh định lượng"*
- *"Khi cần phân tích dữ liệu bán hàng hiện tại để biết món nào đang "kéo lãi" (Stars), món nào bán chạy nhưng lãi mỏng (Plowhorses), món lãi cao nhưng ít người gọi (Puzzles) và món cần cắt bỏ (Dogs)"*

---

## Giấy phép

Phát hành theo giấy phép **[MIT License](./LICENSE)** - Bản quyền (c) 2026 Công ty TNHH Phát triển Cộng đồng Doanh nghiệp Việt Nam (VBC).
Xuất bản bởi [Công ty TNHH Phát triển Cộng đồng Doanh nghiệp Việt Nam (VBC)](https://github.com/vbc-official).
