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
