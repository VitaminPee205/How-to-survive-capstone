import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";
import GithubSlugger from "github-slugger";

const guidesDirectory = path.join(process.cwd(), "content", "guides");
const outputPath = path.join(process.cwd(), "public", "semantic-index.json");
const MODEL_ID = "Xenova/all-MiniLM-L6-v2";
const DTYPE = "q8";
const DIMS = 384;
const MAX_CHARS = 900;

function stripInlineMarkdown(value) {
  return value
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/[*_~]/g, "")
    .replace(/<[^>]+>/g, "")
    .trim();
}

function cleanSectionText(value) {
  return value
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/~~~[\s\S]*?~~~/g, " ")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/^\s*[-*+]\s+/gm, " ")
    .replace(/^\s*\d+\.\s+/gm, " ")
    .replace(/[#>*_`~|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseSections(content) {
  const slugger = new GithubSlugger();
  const sections = [];
  let current = { headingId: "", headingText: "", lines: [] };
  let insideCodeFence = false;

  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();

    if (line.startsWith("```") || line.startsWith("~~~")) {
      insideCodeFence = !insideCodeFence;
      current.lines.push(rawLine);
      continue;
    }

    if (!insideCodeFence) {
      const match = /^(#{2,3})\s+(.+)$/.exec(line);
      if (match) {
        const text = stripInlineMarkdown(match[2]);
        if (text) {
          if (current.lines.join(" ").trim()) {
            sections.push(current);
          }
          current = {
            headingId: slugger.slug(text),
            headingText: text,
            lines: [],
          };
          continue;
        }
      }
    }

    current.lines.push(rawLine);
  }

  if (current.lines.join(" ").trim()) {
    sections.push(current);
  }

  return sections;
}

function encodeVector(vector) {
  const bytes = Int8Array.from(vector, (value) => {
    const scaled = Math.round(value * 127);
    return Math.max(-127, Math.min(127, scaled));
  });
  return Buffer.from(bytes).toString("base64");
}

async function main() {
  const files = fs
    .readdirSync(guidesDirectory)
    .filter((file) => file.endsWith(".mdx"))
    .sort();

  const chunks = [];

  for (const file of files) {
    const raw = fs.readFileSync(path.join(guidesDirectory, file), "utf8");
    const { data, content } = matter(raw);
    if (data.draft) continue;

    const slug = file.replace(/\.mdx$/, "");
    const sections = parseSections(content);

    for (const section of sections) {
      if (section.headingText.toLowerCase() === "next step") continue;
      const text = cleanSectionText(section.lines.join("\n"));
      if (text.length < 40) continue;

      chunks.push({
        slug,
        title: data.title,
        phase: data.phase,
        pillar: data.pillar,
        headingId: section.headingId,
        headingText: section.headingText,
        snippet: text.slice(0, 220),
        embeddingText: `${data.title}. ${section.headingText}. ${text}`.slice(
          0,
          MAX_CHARS,
        ),
      });
    }
  }

  console.log(`Embedding ${chunks.length} chunks with ${MODEL_ID} (${DTYPE})...`);

  const { pipeline } = await import("@huggingface/transformers");
  const extractor = await pipeline("feature-extraction", MODEL_ID, { dtype: DTYPE });

  const batchSize = 16;
  for (let start = 0; start < chunks.length; start += batchSize) {
    const batch = chunks.slice(start, start + batchSize);
    const output = await extractor(
      batch.map((chunk) => chunk.embeddingText),
      { pooling: "mean", normalize: true },
    );
    const vectors = output.tolist();

    batch.forEach((chunk, index) => {
      const vector = vectors[index];
      if (vector.length !== DIMS) {
        throw new Error(`Unexpected embedding size ${vector.length}`);
      }
      delete chunk.embeddingText;
      chunk.vector = encodeVector(vector);
    });

    console.log(`  ${Math.min(start + batchSize, chunks.length)}/${chunks.length}`);
  }

  fs.writeFileSync(
    outputPath,
    JSON.stringify({ model: MODEL_ID, dtype: DTYPE, dims: DIMS, chunks }),
  );

  const size = fs.statSync(outputPath).size;
  console.log(`Wrote ${outputPath} (${(size / 1024).toFixed(1)} KB)`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
