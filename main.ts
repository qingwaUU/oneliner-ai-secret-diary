import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The AI's secret diary, one brutally honest line about its human boss.
// One sentence, 156 characters: the machine watches the credit go missing.
const diaryLine =
  "He keeps introducing me as his 'copilot' in meetings, then pastes my work into his own document and deletes my name the way you peel a price tag off a gift.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), diaryLine + "\n", "utf8");
