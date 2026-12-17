// Robot Bake Bread — writes the bundled 1024x1024 picture to the output dir.
// The image ships in this repository as entry.png; this program validates the
// competition gate (whole PNG/JPEG, exactly 1024x1024, at most 1 MiB) before
// copying it out, so a corrupt or oversized asset fails loudly instead of
// silently producing an invalid entry.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576; // 1 MiB gate
const SIDE = 1024;

function pngDimensions(buf: Buffer): { width: number; height: number } | null {
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (buf.length < 24 || signature.some((b, i) => buf[i] !== b)) return null;
  if (buf.toString("ascii", 12, 16) !== "IHDR") return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function jpegDimensions(buf: Buffer): { width: number; height: number } | null {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 9 < buf.length) {
    if (buf[offset] !== 0xff) return null;
    const marker = buf[offset + 1];
    const length = buf.readUInt16BE(offset + 2);
    // SOF0/SOF2 carry the frame size.
    if (marker === 0xc0 || marker === 0xc2) {
      return { height: buf.readUInt16BE(offset + 5), width: buf.readUInt16BE(offset + 7) };
    }
    offset += 2 + length;
  }
  return null;
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const source = join(here, "entry.png");
  const bytes = readFileSync(source);
  const size = statSync(source).size;
  if (size > MAX_BYTES) {
    throw new Error(`entry.png is ${size} bytes, over the ${MAX_BYTES}-byte gate`);
  }
  const dims = pngDimensions(bytes) ?? jpegDimensions(bytes);
  if (!dims) throw new Error("entry.png is neither a whole PNG nor a JPEG");
  // A truncated PNG still has a valid IHDR, so confirm the IEND trailer too.
  if (pngDimensions(bytes) && bytes.toString("ascii", bytes.length - 8, bytes.length - 4) !== "IEND") {
    throw new Error("entry.png is truncated: missing IEND chunk");
  }
  if (dims.width !== SIDE || dims.height !== SIDE) {
    throw new Error(`entry.png is ${dims.width}x${dims.height}, gate needs ${SIDE}x${SIDE}`);
  }
  const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  copyFileSync(source, join(outDir, "entry.png"));
  console.log(`wrote ${join(outDir, "entry.png")} (${dims.width}x${dims.height}, ${size} bytes)`);
}

main();
