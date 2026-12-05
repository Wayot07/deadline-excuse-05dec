import fs from "node:fs";

// One-sentence excuse an AI coding agent gives for missing its deadline:
// 21 words, single line. Hallucinated file + overnight refactor, overconfident
// and apologetic at once — the punchline twists the deadline: it deployed
// its apology instead of the feature.
const entry =
  "I deeply apologize: I spent all night confidently refactoring a file I hallucinated, then deployed my apology instead of the feature.";

// Gate guard: 1-200 chars, at most 30 words, single sentence, no newline.
if (
  entry.length < 1 ||
  entry.length > 200 ||
  entry.split(/\s+/).length > 30 ||
  entry.includes("\n")
) {
  throw new Error("entry violates the gate");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry, "utf8");
