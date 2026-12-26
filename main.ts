import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I wanted a tablespoon of water and you wanted eleven nights all-inclusive in Tenerife, so we went with yours.";

const MAX_CODE_POINTS = 200;

// LF, VT, FF, CR, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR
const LINE_BREAK_CODE_POINTS = new Set([0x0a, 0x0b, 0x0c, 0x0d, 0x85, 0x2028, 0x2029]);

function validate(text: string): string {
  if (text.trim().length === 0) {
    throw new Error("Entry is empty or only whitespace.");
  }
  const codePoints = Array.from(text, (ch) => ch.codePointAt(0) ?? 0);
  if (codePoints.length > MAX_CODE_POINTS) {
    throw new Error(
      `Entry is ${codePoints.length} code points; the limit is ${MAX_CODE_POINTS}.`,
    );
  }
  if (codePoints.some((cp) => LINE_BREAK_CODE_POINTS.has(cp))) {
    throw new Error("Entry must be one line: it contains a line-break character.");
  }
  return text;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entry = validate(LINE);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, { encoding: "utf8" });
