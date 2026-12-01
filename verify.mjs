// Local check: run main.ts and verify /output/entry.txt is one line, 1-200 chars.
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";

execSync("node main.ts", { stdio: "inherit" });
const entry = readFileSync("/output/entry.txt", "utf8");
if (entry.length < 1 || entry.length > 200) {
  throw new Error("entry length out of gate: " + entry.length);
}
if (entry.trim() !== entry) throw new Error("entry has leading/trailing whitespace");
console.log("OK", entry.length, "chars:", entry);
