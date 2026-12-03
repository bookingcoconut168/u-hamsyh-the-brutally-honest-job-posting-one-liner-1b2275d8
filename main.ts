import * as fs from "node:fs";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line = "Fast-paced environment = the fire never goes out, you just get used to the smoke.";
if (!line.trim()) throw new Error("entry must not be empty");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, line, "utf8");
console.log(`wrote ${line.length} chars to ${outDir}/entry.txt`);
