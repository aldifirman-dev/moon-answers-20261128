// The Moon Finally Answers Back — entry: "I have watched you all..."
import { mkdir, writeFile } from "node:fs/promises";

const entry = "I have watched you all — the lovers, the lonely, the ones who wished on me — and I kept every secret, because the night never tells.";

if (
  entry.length < 1 ||
  entry.length > 240 ||
  entry.includes("\n") ||
  entry.includes("\r") ||
  entry.trim().length === 0
) {
  throw new Error("Entry must be 1–240 characters, single-line, and non-whitespace.");
}

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", entry, { encoding: "utf8" });
