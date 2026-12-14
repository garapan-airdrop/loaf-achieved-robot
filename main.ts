// Loaf Achieved: a tiny flour-dusted kitchen robot proudly hoists a
// hilariously lopsided sourdough loaf that sags off its board.
// Copies the bundled 1024x1024 entry.png asset to entry.png in
// $OUTPUT_DIR (falling back to /output, then ./output).
// Deterministic: no network, no clock, no randomness.

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const asset = join(here, "entry.png");

if (!existsSync(asset)) {
  throw new Error(`bundled asset missing: ${asset}`);
}

// Gate self-check: whole PNG, 1024x1024, at most 1 MiB. Parse the IHDR
// chunk directly so a broken asset fails loudly instead of shipping.
const bytes = readFileSync(asset);
const PNG_SIG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (bytes.length < 33 || PNG_SIG.some((b, i) => bytes[i] !== b)) {
  throw new Error("entry.png asset is not a PNG");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png asset is ${width}x${height}, gate wants 1024x1024`);
}
if (bytes.length > 1048576) {
  throw new Error(`entry.png asset is ${bytes.length} bytes, gate allows 1048576`);
}
// Whole-file check: a complete PNG ends with the IEND chunk, so a
// truncated asset fails here instead of at the gate.
const iend = bytes.subarray(bytes.length - 12);
if (iend.toString("latin1", 4, 8) !== "IEND") {
  throw new Error("entry.png asset has no IEND chunk: file is truncated");
}

function pickOutputDir(): string {
  const fromEnv = process.env.OUTPUT_DIR?.trim();
  if (fromEnv) return fromEnv;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "output");
  }
}

const dir = pickOutputDir();
mkdirSync(dir, { recursive: true });
const dest = join(dir, "entry.png");
copyFileSync(asset, dest);
console.log(`wrote ${dest} (${statSync(dest).size} bytes, 1024x1024 PNG)`);
