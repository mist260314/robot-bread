// One Image: A Friendly Robot Trying to Bake Bread
//
// The entry is the picture itself, stored beside this file as
// entry.png. A round white-and-teal robot stands in a sunny
// kitchen, beaming with pride in the middle of a baking disaster:
// sticky dough draped over its head like a lopsided chef hat and
// dripping between its glowing eyes, a flour cloud erupting from
// the mixing bowl at its feet, one arm raised in triumph with a
// rolling pin while the other hand is glued into stretching dough,
// and a golden loaf risen so huge it is ballooning out of the open
// oven. Croissants, a baguette and a cracked egg finish the scene.
// There is no text anywhere in the frame; the joke reads at
// thumbnail size from the dough hat and the oversized loaf alone.
//
// This program is just the delivery step. It checks that the
// shipped picture is a real PNG inside the competition gate (at
// most 1 MiB, at most 1024 pixels on either side), copies it byte
// for byte into MAKEFUN_OUTPUT_DIR (default /output), then reads
// the copy back and compares hashes so the frame that gets judged
// is exactly the frame in this repository, on every run.
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const SOURCE = join(HERE, "entry.png");
const TARGET = join(OUT_DIR, "entry.png");

const MAX_BYTES = 1_048_576; // the 1 MiB gate
const MAX_SIDE = 1024; // pixels, either side
const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

function fail(reason: string): never {
  throw new Error(`robot-bread: ${reason}`);
}

function sha256(bytes: Buffer): string {
  return createHash("sha256").update(bytes).digest("hex");
}

function main(): void {
  const bytes = readFileSync(SOURCE);
  if (bytes.length === 0) fail("entry.png is empty");
  if (bytes.length > MAX_BYTES) {
    fail(`entry.png is ${bytes.length} bytes, over the 1 MiB gate`);
  }
  if (bytes.length < 24) fail("entry.png is too short to be a PNG");
  for (let i = 0; i < PNG_MAGIC.length; i++) {
    if (bytes[i] !== PNG_MAGIC[i]) fail("entry.png is not a PNG");
  }
  // IHDR comes first in a PNG, so width and height are the
  // big-endian 32-bit integers at byte offsets 16 and 20.
  // The first chunk must actually be IHDR; a signature alone could
  // front a truncated or hand-assembled file whose "dimensions"
  // are really some other chunk's payload.
  if (bytes.toString("ascii", 12, 16) !== "IHDR") {
    fail("entry.png first chunk is not IHDR");
  }
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width === 0 || height === 0) fail("entry.png has a zero side");
  if (width > MAX_SIDE || height > MAX_SIDE) {
    fail(`entry.png is ${width}x${height}, over the 1024x1024 gate`);
  }
  // The picture is composed square on purpose: robot centre stage,
  // flour bowl low left, giant loaf in the oven to the right.
  // Refuse a non-square swap-in instead of letting a judge-side
  // crop quietly cut the loaf or the rolling pin out of the joke.
  if (width !== height) {
    fail(`entry.png is ${width}x${height}, expected a square frame`);
  }

  mkdirSync(OUT_DIR, { recursive: true });
  copyFileSync(SOURCE, TARGET);

  const delivered = readFileSync(TARGET);
  if (sha256(delivered) !== sha256(bytes)) {
    fail("delivered entry.png differs from the shipped picture");
  }
  console.log(
    `fresh from the oven: entry.png ${width}x${height}, ` +
      `${bytes.length} bytes, sha256 ${sha256(bytes).slice(0, 12)}`,
  );
}

main();
