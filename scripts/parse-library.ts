/**
 * Parses THE_COMPLETE_MASTER_ANGLE_LIBRARY.md into structured JSON data
 * Run with: npx tsx scripts/parse-library.ts
 */

import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { join } from "path";

const SOURCE = join(__dirname, "../../THE_COMPLETE_MASTER_ANGLE_LIBRARY.md");
const OUT_DIR = join(__dirname, "../src/data");

interface AngleEntry {
  slug: string;
  name: string;
  familySlug: string;
  family: string;
  definition: string;
  psychologicalMechanism: string;
  whoItWorksFor: string;
  platformFit: string;
  hookFormula: string;
  hookExamples: string[];
  contentStructureNote: string;
  primaryEngagementOutput: string;
  whenToUse: string;
  whenNotToUse: string;
  rotationNote: string;
}

interface Family {
  slug: string;
  number: number;
  name: string;
  description: string;
  angles: AngleEntry[];
}

interface OperationalSection {
  slug: string;
  title: string;
  partNumber: number;
  content: string;
}

interface TaxonomyFamily {
  number: number;
  name: string;
  description: string;
  variants: string[];
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function parseTaxonomy(lines: string[], endLine: number): TaxonomyFamily[] {
  const families: TaxonomyFamily[] = [];
  let current: TaxonomyFamily | null = null;

  for (let i = 0; i < endLine; i++) {
    const line = lines[i];

    // Match family headers like "### 1. CONTRARIAN ANGLES"
    const familyMatch = line.match(
      /^###\s+(\d+)\.\s+(.+?)(?:\s+ANGLES?)?\s*$/i
    );
    if (familyMatch) {
      if (current) families.push(current);
      current = {
        number: parseInt(familyMatch[1]),
        name: familyMatch[2].replace(/\s+ANGLES?$/i, "").trim(),
        description: "",
        variants: [],
      };
      continue;
    }

    if (!current) continue;

    // Description line (starts with >)
    if (line.startsWith(">") && !current.description) {
      current.description = line.replace(/^>\s*/, "").trim();
      continue;
    }

    // Variant lines (numbered list)
    const variantMatch = line.match(/^\d+\.\s+(.+)/);
    if (variantMatch && current) {
      current.variants.push(variantMatch[1].trim());
    }
  }

  if (current) families.push(current);
  return families;
}

function parseAngleBlock(
  blockLines: string[],
  familySlug: string,
  familyName: string
): AngleEntry | null {
  const text = blockLines.join("\n");

  const name =
    blockLines
      .find((l) => l.startsWith("### "))
      ?.replace(/^###\s+/, "")
      .trim() || "";
  if (!name) return null;

  const getField = (label: string): string => {
    const regex = new RegExp(
      `\\*\\*${label}:?\\*\\*:?\\s*(.+?)(?=\\n\\*\\*[A-Z]|\\n###|$)`,
      "s"
    );
    const match = text.match(regex);
    return match ? match[1].trim() : "";
  };

  const getMultilineField = (label: string): string => {
    // Find the label line and capture everything until the next bold label
    const lines = text.split("\n");
    let capturing = false;
    let result: string[] = [];

    for (const line of lines) {
      if (
        line.match(
          new RegExp(`^\\*\\*${label}`, "i")
        )
      ) {
        capturing = true;
        // Get content after the label on the same line
        const afterLabel = line.replace(
          new RegExp(`^\\*\\*${label}:?\\*\\*:?\\s*`, "i"),
          ""
        );
        if (afterLabel) result.push(afterLabel);
        continue;
      }
      if (capturing) {
        // Stop at next bold field header
        if (line.match(/^\*\*[A-Z][a-zA-Z\s&]+:?\*\*/)) {
          break;
        }
        result.push(line);
      }
    }
    return result.join("\n").trim();
  };

  const hookExamplesRaw = getMultilineField("Live Hook Examples");
  const hookExamples = hookExamplesRaw
    .split("\n")
    .filter((l) => l.match(/^\d+\.\s+/))
    .map((l) => l.replace(/^\d+\.\s+/, "").replace(/^[""]|[""]$/g, "").trim());

  return {
    slug: slugify(name),
    name,
    familySlug,
    family: familyName,
    definition: getField("One-Line Definition"),
    psychologicalMechanism: getMultilineField("Psychological Mechanism"),
    whoItWorksFor: getMultilineField("Who It Works For"),
    platformFit: getMultilineField("Platform Fit"),
    hookFormula: getField("Hook Formula"),
    hookExamples,
    contentStructureNote: getMultilineField("Content Structure Note"),
    primaryEngagementOutput: getMultilineField("Primary Engagement Output"),
    whenToUse: getMultilineField("When to Use"),
    whenNotToUse: getMultilineField("When NOT to Use"),
    rotationNote: getMultilineField("Rotation Note"),
  };
}

function main() {
  const raw = readFileSync(SOURCE, "utf-8");
  const lines = raw.split("\n");

  // Find section boundaries
  const part2Line =
    lines.findIndex((l) =>
      l.match(/^##?\s+PART 2/)
    ) || 296;
  const part3Line = lines.findIndex((l) => l.match(/^#\s+PART 3/));
  const part4Line = lines.findIndex((l) => l.match(/^#\s+PART 4/));
  const part5Line = lines.findIndex((l) => l.match(/^#\s+PART 5/));
  const part6Line = lines.findIndex((l) => l.match(/^#\s+PART 6/));

  // Parse taxonomy (Part 1)
  const taxonomy = parseTaxonomy(lines.slice(0, part2Line), part2Line);

  // Parse families and angles (Part 2)
  const familyHeaders: { line: number; name: string }[] = [];
  for (let i = part2Line; i < part3Line; i++) {
    const match = lines[i].match(
      /^#\s+FAMILY\s+\d+\s*[-—–]+\s*(.+?)(?:\s+ANGLES?)?\s*$/i
    );
    if (!match) {
      const match2 = lines[i].match(
        /^##\s+FAMILY\s+\d+\s*[-—–]+\s*(.+?)(?:\s+ANGLES?)?\s*$/i
      );
      if (match2) {
        familyHeaders.push({ line: i, name: match2[1].trim() });
      }
    } else {
      familyHeaders.push({ line: i, name: match[1].trim() });
    }
  }

  const families: Family[] = [];

  for (let f = 0; f < familyHeaders.length; f++) {
    const startLine = familyHeaders[f].line;
    const endLine =
      f < familyHeaders.length - 1 ? familyHeaders[f + 1].line : part3Line;
    const familyName = familyHeaders[f].name
      .replace(/\s+ANGLES?$/i, "")
      .trim();
    const familySlug = slugify(familyName);

    // Find description - look for intro paragraph or > blockquote
    let description = "";
    for (let i = startLine + 1; i < Math.min(startLine + 10, endLine); i++) {
      if (lines[i].startsWith(">")) {
        description = lines[i].replace(/^>\s*/, "").trim();
        break;
      }
      if (
        lines[i].trim() &&
        !lines[i].startsWith("#") &&
        !lines[i].startsWith("---") &&
        !lines[i].startsWith("**")
      ) {
        description = lines[i].trim();
        break;
      }
    }

    // Find angle blocks (### headers)
    const angleStarts: number[] = [];
    for (let i = startLine; i < endLine; i++) {
      if (lines[i].startsWith("### ")) {
        angleStarts.push(i);
      }
    }

    const angles: AngleEntry[] = [];
    for (let a = 0; a < angleStarts.length; a++) {
      const aStart = angleStarts[a];
      const aEnd = a < angleStarts.length - 1 ? angleStarts[a + 1] : endLine;
      const blockLines = lines.slice(aStart, aEnd);
      const angle = parseAngleBlock(blockLines, familySlug, familyName);
      if (angle) angles.push(angle);
    }

    families.push({
      slug: familySlug,
      number: f + 1,
      name: familyName,
      description,
      angles,
    });
  }

  // Parse operational sections (Parts 3-6)
  const operationalSections: OperationalSection[] = [];

  const sectionBounds = [
    { start: part3Line, end: part4Line, num: 3 },
    { start: part4Line, end: part5Line, num: 4 },
    { start: part5Line, end: part6Line, num: 5 },
    { start: part6Line, end: lines.length, num: 6 },
  ];

  for (const { start, end, num } of sectionBounds) {
    if (start < 0) continue;
    const title = lines[start]
      .replace(/^#+\s*/, "")
      .replace(/^PART\s+\d+\s*[-—–]+\s*/i, "")
      .trim();
    const content = lines
      .slice(start + 1, end)
      .join("\n")
      .trim();

    operationalSections.push({
      slug: slugify(title),
      title,
      partNumber: num,
      content,
    });
  }

  // Write output
  mkdirSync(OUT_DIR, { recursive: true });

  writeFileSync(
    join(OUT_DIR, "taxonomy.json"),
    JSON.stringify(taxonomy, null, 2)
  );
  writeFileSync(
    join(OUT_DIR, "families.json"),
    JSON.stringify(families, null, 2)
  );
  writeFileSync(
    join(OUT_DIR, "operational.json"),
    JSON.stringify(operationalSections, null, 2)
  );

  // Summary
  console.log(`Parsed:`);
  console.log(`  ${taxonomy.length} taxonomy families`);
  console.log(`  ${families.length} angle families`);
  console.log(
    `  ${families.reduce((sum, f) => sum + f.angles.length, 0)} total angle entries`
  );
  console.log(`  ${operationalSections.length} operational sections`);

  for (const f of families) {
    console.log(`  Family: ${f.name} (${f.angles.length} angles)`);
  }
}

main();
