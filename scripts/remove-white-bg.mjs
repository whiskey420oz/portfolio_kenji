/**
 * Prepares the transparent studio portrait (images/Portrait.png,
 * already cut out with a real alpha channel) for the site:
 * trims empty transparent borders and caps width at 1400px.
 * Output: public/images/kenji-portrait.png
 *
 * Usage: node scripts/remove-white-bg.mjs [input.png] [output.png]
 */
import sharp from "sharp";
import { existsSync } from "node:fs";

const input = process.argv[2] ?? "images/Portrait.png";
const output = process.argv[3] ?? "public/images/kenji-portrait.png";

if (!existsSync(input)) {
  console.error(`Input not found: ${input}`);
  process.exit(1);
}

const meta = await sharp(input).metadata();
if (!meta.hasAlpha) {
  console.error(`Input has no alpha channel (${input}), white-keying not applied by this script.`);
  process.exit(1);
}

// Report how much of the frame is already transparent
const { data, info } = await sharp(input).raw().toBuffer({ resolveWithObject: true });
let transparent = 0;
for (let i = 3; i < data.length; i += info.channels) {
  if (data[i] < 10) transparent++;
}
const pct = ((transparent / (info.width * info.height)) * 100).toFixed(1);

const result = await sharp(input).trim().resize({ width: 1400 }).png().toFile(output);
console.log(
  `Wrote ${output}, ${result.width}x${result.height} (source ${info.width}x${info.height}, ${pct}% transparent before trim)`,
);
