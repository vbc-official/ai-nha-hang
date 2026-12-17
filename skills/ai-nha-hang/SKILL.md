---
name: ai-nha-hang
description: Tạo thực đơn nhà hàng/F&B, định lượng công thức chuẩn (BOM), tính giá vốn món ăn (Food Cost % mục tiêu 28-35% có xử lý hao hụt Yield %), phân tích ma trận Menu Engineering (Stars, Plowhorses, Puzzles, Dogs), viết mô tả món kích thích vị giác và thiết kế combo tăng AOV.
metadata:
  code: AI-33
  title: "AI Nhà Hàng"
  group: "Việt Nam"
  priority: null
  target_users: "Chủ nhà hàng"
  menu_categories: ["New Skills", "Business", "Made for Vietnam"]
  version: "1.0.0"
---

# AI Nhà Hàng

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Kỹ năng này giúp chủ nhà hàng, quán ăn, bếp trưởng và quản lý F&B xây dựng thực đơn có lợi nhuận cao: chuẩn hóa định lượng nguyên liệu (**BOM**), tính chính xác **giá vốn món ăn (Food Cost %)** sau khi tính **hao hụt sơ chế (Yield %)**, phân loại danh mục theo **Menu Engineering Matrix**, viết mô tả món ăn hấp dẫn và thiết kế combo tăng giá trị đơn hàng trung bình (**AOV**).

## Khi nào kích hoạt (When to Use)

- Khi mở quán mới hoặc làm mới thực đơn (menu revamp) cần chốt danh sách món, định giá bán và kiểm soát biên lợi nhuận gộp.
- Khi giá nguyên liệu đầu vào biến động (thịt, hải sản, rau củ, gia vị) khiến tỷ lệ Food Cost tăng vượt ngưỡng an toàn và cần tính lại giá bán hoặc điều chỉnh định lượng.
- Khi cần phân tích dữ liệu bán hàng hiện tại để biết món nào đang "kéo lãi" (**Stars**), món nào bán chạy nhưng lãi mỏng (**Plowhorses**), món lãi cao nhưng ít người gọi (**Puzzles**) và món cần cắt bỏ (**Dogs**).
- Khi cần viết lại mô tả món ăn trên menu/app giao đồ ăn (ShopeeFood, GrabFood) và thiết kế combo/upsell để nâng **AOV (Average Order Value)**.
- Khi cần kiểm tra chênh lệch chi phí giữa bán tại chỗ (dine-in) và bán mang đi/app giao hàng (bao bì + chiết khấu sàn).

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Thu thập 5 thông tin đầu vào; nếu người dùng chưa có đủ, áp dụng **Smart Defaults** phù hợp thị trường F&B Việt Nam và nêu rõ giả định:

1. **Mô hình & Phân khúc quán** *(Bắt buộc)*: Cơm văn phòng, bún/phở, lẩu nướng, nhậu bình dân, nhà hàng gia đình, café/bistro...
2. **Danh sách món & Nguyên liệu chính** *(Bắt buộc)*: Tên món, giá nhập nguyên liệu thô (VNĐ/kg hoặc lít) và giá bán dự kiến (nếu có).
3. **Mục tiêu Food Cost %** *(Default: 28%-35% cho món ăn; 18%-25% cho đồ uống/tráng miệng)*: Ngưỡng chuẩn giúp quán gánh được chi phí mặt bằng, nhân sự và marketing.
4. **Dữ liệu bán hàng (nếu phân tích Menu Engineering)** *(Default: Chưa có dữ liệu thực tế → phân tích giả định theo cấu trúc giá vốn & sức hấp dẫn dự kiến)*.
5. **Kênh bán chính** *(Default: Ăn tại chỗ kết hợp Giao hàng qua app; lưu ý phí sàn ~20%-28% nếu bán qua app để tính giá riêng hoặc bao bì)*.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

### Bước 1: Chuẩn hóa Định lượng & Tính Hao hụt Sơ chế (BOM & Yield %)
- Lập **Bill of Materials (BOM)** cho từng món gồm: Nguyên liệu chính, nguyên liệu phụ, gia vị/nước sốt (tính theo % hoặc định mức chuẩn) và bao bì (nếu mang đi).
- Tính đúng **tỷ lệ thu hồi sau sơ chế (Yield %)** để không bị "lỗ ảo" khi nhập nguyên liệu tươi sống:
  $$\text{Giá vốn thực tế (Actual Cost)} = \frac{\text{Giá mua thô (AP Price)}}{\text{Yield \%}}$$
  *(Ví dụ: Cá lóc mua 85.000đ/kg, làm sạch thu hồi 65% → giá vốn thịt cá thực tế là 130.769đ/kg).*
- Ghi rõ định lượng **Net (sau sơ chế)** khi ra món để bếp cân đong đồng nhất, tránh thất thoát khẩu phần.

### Bước 2: Tính Giá vốn Món ăn (Food Cost %) & Định giá Bán
- Áp dụng công thức chuẩn:
  $$\text{Food Cost \%} = \frac{\text{Tổng giá vốn 1 phần ăn (Cost)}}{\text{Giá bán chưa VAT (Selling Price)}} \times 100\%$$
- Đề xuất giá bán mục tiêu nằm trong dải **Food Cost 28%-35%** (làm tròn theo tâm lý giá Việt Nam: `.000đ`, `.900đ`, hoặc mốc chẵn chục).
- Nếu món vượt ngưỡng 35%, đề xuất 3 phương án xử lý:
  1. Tăng giá bán tương ứng hoặc nâng cấp trải nghiệm trình bày.
  2. Giảm nhẹ định lượng nguyên liệu đắt (ví dụ: giảm 10-15% thịt/hải sản) nhưng tăng phần rau/nước sốt để giữ cảm nhận đầy đặn.
  3. Ghép món đó vào Combo cùng đồ uống lãi cao để kéo Food Cost tổng đơn xuống dưới 35%.

### Bước 3: Phân tích Ma trận Menu Engineering (4 Nhóm Món)
Phân loại danh mục dựa trên 2 trục: **Biên lợi nhuận gộp (Contribution Margin = Giá bán − Giá vốn)** và **Độ phổ biến (Số lượng bán)**:
1. **Stars (Lãi cao - Bán chạy)**: Giữ nguyên công thức, đặt ở vị trí "điểm vàng" trên menu (khung viền/góc trên bên phải), dùng làm món chữ ký (Signature).
2. **Plowhorses (Lãi thấp - Bán chạy)**: Kéo khách nhưng ăn mòn biên lãi → tối ưu lại BOM, tăng giá nhẹ 5-8% hoặc bán kèm đồ uống/món phụ lãi cao.
3. **Puzzles (Lãi cao - Bán chậm)**: Cần đẩy truyền thông, viết lại mô tả hấp dẫn hơn, chụp ảnh lại, đưa vào combo hoặc đào tạo nhân viên upsell.
4. **Dogs (Lãi thấp - Bán chậm)**: Xem xét loại bỏ khỏi menu để giảm tồn kho hỏng hóc, giảm áp lực bếp và tránh lãng phí nguyên liệu.

### Bước 4: Viết Mô tả Món & Thiết kế Combo Tăng AOV
- Viết mô tả ngắn gọn (15-25 từ/món) đánh vào **5 giác quan** (hương thơm, độ giòn/mềm, nhiệt độ, nguồn gốc địa phương, phương pháp chế biến: *áp chảo, ninh chậm, nướng than hoa, kho tộ đất...*).
- Thiết kế **2-3 Combo** (Combo Cá nhân/Trưa, Combo Cặp đôi, Combo Nhóm 4 người) ghép món **Stars/Puzzles** với đồ uống lãi cao để tăng AOV thêm **15%-30%** mà khách vẫn thấy tiết kiệm so với gọi lẻ.

### Ngưỡng Tham chiếu Food Cost % Theo Phân khúc F&B Việt Nam

| Phân khúc / Nhóm sản phẩm | Food Cost % mục tiêu | Ghi chú vận hành |
|---|---|---|
| **Món ăn chính (Cơm, Bún/Phở, Món mặn)** | 28% - 35% | Cân đối nguyên liệu đắt (thịt/hải sản) với tinh bột và rau củ |
| **Lẩu & Nướng (Set/Combo)** | 32% - 38% | Chấp nhận biên mỏng hơn một chút để bù bằng đồ uống và món gọi thêm |
| **Đồ uống (Trà, Nước ép, Cà phê)** | 18% - 25% | Động lực kéo lãi gộp chính cho hóa đơn, nên ghép vào Combo |
| **Kênh App giao hàng (ShopeeFood, GrabFood)** | 22% - 28% (giá vốn món) | Phải cộng thêm chi phí hộp/túi (3.000-6.000đ) và chiết khấu sàn 20%-28% |

### Quy tắc Tâm lý Giá & Trình bày Thực đơn
- Tránh xếp cột giá thẳng hàng dọc (giúp khách chú ý vào mô tả món thay vì so sánh giá thuần túy).
- Đặt món **Stars** ở vùng mắt nhìn đầu tiên (góc trên bên phải hoặc khung đóng viền) và dùng món giá cao làm "mỏ neo giá" (Price Anchoring).

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Xuất bộ tài liệu vận hành thực đơn gồm 4 phần:

1. **Bảng Định lượng (BOM) & Tính Giá vốn Chi tiết** (có cột Giá thô, Yield %, Giá thực tế, Định lượng net, Thành tiền Cost, Giá bán đề xuất, Food Cost %, Lãi gộp VNĐ).
2. **Báo cáo Menu Engineering Matrix & Khuyến nghị Điều chỉnh** (phân nhóm Stars / Plowhorses / Puzzles / Dogs kèm hành động cụ thể).
3. **Bản thảo Thực đơn & Mô tả Kích thích Vị giác** (chia theo nhóm món: Khai vị, Món chính, Lẩu/Nướng, Đồ uống).
4. **Bộ Combo Chiến lược Tăng AOV** (cơ cấu món, giá lẻ vs. giá combo, Food Cost % và lãi gộp tuyệt đối của cả combo).

> **Lưu ý vận hành bếp:** Mỗi công thức chuẩn nên gắn kèm ảnh chụp thành phẩm mẫu và định lượng muỗng/vá/chén chuẩn để nhân viên mới dễ thực hiện đồng nhất.
> Khi giá nguyên liệu đầu vào biến động trên 10%, cần chạy lại bảng BOM để cập nhật Food Cost % kịp thời.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Trước khi bàn giao, đối chiếu mẫu chuẩn tại [references/templates.md](./references/templates.md) và kiểm tra:

- [ ] **Tính đủ Yield %**: Các nguyên liệu tươi sống (thịt, cá, hải sản, rau củ) đều đã quy đổi hao hụt sơ chế trước khi nhân định lượng.
- [ ] **Đúng công thức Food Cost**: Kiểm tra phép chia $\text{Cost} / \text{Selling Price}$ và đảm bảo không nhầm lẫn giữa Food Cost % và Margin %.
- [ ] **Mục tiêu lợi nhuận hợp lý**: Các món chủ lực nằm trong ngưỡng 28%-35% (hoặc giải thích rõ nếu là món mồi/Plowhorse cố ý để 38%-42%).
- [ ] **Combo thực sự có lãi**: Tổng lãi gộp tuyệt đối (VNĐ) của Combo phải cao hơn lãi gộp trung bình của một đơn gọi lẻ thông thường.
- [ ] **Ngôn ngữ thực đơn chuẩn**: Mô tả món tự nhiên, súc tích, không sáo rỗng, phù hợp phân khúc khách hàng mục tiêu.
- [ ] **Đồng bộ đơn vị tính (g / ml / kg)**: Toàn bộ bảng BOM phải quy về cùng một đơn vị (gram hoặc ml) khi tính thành tiền để tránh sai số gấp 1.000 lần.
- [ ] **Tách biệt giá tại chỗ và giá app**: Nếu quán bán trên ShopeeFood/GrabFood, phải kiểm tra biên lãi sau khi trừ chiết khấu sàn (20%-28%) và chi phí hộp/bao bì.
- [ ] **Có hướng dẫn xử lý tồn kho chéo**: Ưu tiên tái sử dụng nguyên liệu tươi (rau thơm, nước dùng, thịt cắt tỉa) qua nhiều món để giảm hao hụt cuối ngày.
