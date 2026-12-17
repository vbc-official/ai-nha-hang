#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-nha-hang",
  "title": "AI Nhà Hàng - Design restaurant menus and calculate food costs | Tạo thực đơn và tính giá vốn món ăn",
  "description": "Design restaurant menus and calculate food costs. Tạo thực đơn và tính giá vốn món ăn. Target: Restaurant Owners / Chủ nhà hàng.",
  "prompts": [
    "Khi mở quán mới hoặc làm mới thực đơn (menu revamp) cần chốt danh sách món, định giá bán và kiểm soát biên lợi nhuận gộp",
    "Khi giá nguyên liệu đầu vào biến động (thịt, hải sản, rau củ, gia vị) khiến tỷ lệ Food Cost tăng vượt ngưỡng an toàn và cần tính lại giá bán hoặc điều chỉnh định lượng",
    "Khi cần phân tích dữ liệu bán hàng hiện tại để biết món nào đang \"kéo lãi\" (Stars), món nào bán chạy nhưng lãi mỏng (Plowhorses), món lãi cao nhưng ít người gọi (Puzzles) và món cần cắt bỏ (Dogs)"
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
