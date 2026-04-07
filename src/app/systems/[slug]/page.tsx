import Link from "next/link";
import { notFound } from "next/navigation";
import operational from "@/data/operational.json";

export function generateStaticParams() {
  return operational.map((s) => ({ slug: s.slug }));
}

function renderMarkdown(content: string) {
  // Simple markdown to HTML conversion for operational sections
  const lines = content.split("\n");
  const html: string[] = [];
  let inList = false;
  let listType: "ul" | "ol" = "ul";

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      if (inList) {
        html.push(listType === "ul" ? "</ul>" : "</ol>");
        inList = false;
      }
      continue;
    }

    // Headers
    if (trimmed.startsWith("#### ")) {
      if (inList) {
        html.push(listType === "ul" ? "</ul>" : "</ol>");
        inList = false;
      }
      html.push(`<h4>${processInline(trimmed.slice(5))}</h4>`);
      continue;
    }
    if (trimmed.startsWith("### ")) {
      if (inList) {
        html.push(listType === "ul" ? "</ul>" : "</ol>");
        inList = false;
      }
      html.push(`<h3>${processInline(trimmed.slice(4))}</h3>`);
      continue;
    }
    if (trimmed.startsWith("## ")) {
      if (inList) {
        html.push(listType === "ul" ? "</ul>" : "</ol>");
        inList = false;
      }
      html.push(`<h2>${processInline(trimmed.slice(3))}</h2>`);
      continue;
    }

    // Horizontal rule
    if (trimmed === "---" || trimmed === "***") {
      if (inList) {
        html.push(listType === "ul" ? "</ul>" : "</ol>");
        inList = false;
      }
      html.push("<hr />");
      continue;
    }

    // Blockquote
    if (trimmed.startsWith("> ")) {
      if (inList) {
        html.push(listType === "ul" ? "</ul>" : "</ol>");
        inList = false;
      }
      html.push(`<blockquote>${processInline(trimmed.slice(2))}</blockquote>`);
      continue;
    }

    // Unordered list
    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      if (!inList || listType !== "ul") {
        if (inList) html.push(listType === "ul" ? "</ul>" : "</ol>");
        html.push("<ul>");
        inList = true;
        listType = "ul";
      }
      html.push(`<li>${processInline(trimmed.slice(2))}</li>`);
      continue;
    }

    // Ordered list
    const olMatch = trimmed.match(/^(\d+)\.\s+(.*)/);
    if (olMatch) {
      if (!inList || listType !== "ol") {
        if (inList) html.push(listType === "ul" ? "</ul>" : "</ol>");
        html.push("<ol>");
        inList = true;
        listType = "ol";
      }
      html.push(`<li>${processInline(olMatch[2])}</li>`);
      continue;
    }

    // Table
    if (trimmed.startsWith("|")) {
      if (inList) {
        html.push(listType === "ul" ? "</ul>" : "</ol>");
        inList = false;
      }
      // Collect all table lines
      const tableLines: string[] = [trimmed];
      while (i + 1 < lines.length && lines[i + 1].trim().startsWith("|")) {
        i++;
        tableLines.push(lines[i].trim());
      }
      html.push(renderTable(tableLines));
      continue;
    }

    // Regular paragraph
    if (inList) {
      html.push(listType === "ul" ? "</ul>" : "</ol>");
      inList = false;
    }
    html.push(`<p>${processInline(trimmed)}</p>`);
  }

  if (inList) {
    html.push(listType === "ul" ? "</ul>" : "</ol>");
  }

  return html.join("\n");
}

function processInline(text: string): string {
  // Bold
  text = text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  // Italic
  text = text.replace(/\*(.+?)\*/g, "<em>$1</em>");
  // Inline code
  text = text.replace(/`(.+?)`/g, "<code>$1</code>");
  return text;
}

function renderTable(lines: string[]): string {
  const rows = lines
    .filter((l) => !l.match(/^\|[\s-:|]+\|$/))
    .map((l) =>
      l
        .split("|")
        .filter((c) => c.trim())
        .map((c) => c.trim())
    );

  if (rows.length === 0) return "";

  let html = "<table><thead><tr>";
  for (const cell of rows[0]) {
    html += `<th>${processInline(cell)}</th>`;
  }
  html += "</tr></thead><tbody>";

  for (let i = 1; i < rows.length; i++) {
    html += "<tr>";
    for (const cell of rows[i]) {
      html += `<td>${processInline(cell)}</td>`;
    }
    html += "</tr>";
  }

  html += "</tbody></table>";
  return html;
}

export default async function SystemPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const section = operational.find((s) => s.slug === slug);
  if (!section) notFound();

  const sectionIndex = operational.findIndex((s) => s.slug === slug);
  const prevSection = sectionIndex > 0 ? operational[sectionIndex - 1] : null;
  const nextSection =
    sectionIndex < operational.length - 1
      ? operational[sectionIndex + 1]
      : null;

  const htmlContent = renderMarkdown(section.content);

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted mb-8">
        <Link href="/" className="hover:text-accent transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/systems" className="hover:text-accent transition-colors">
          Systems
        </Link>
        <span>/</span>
        <span className="text-foreground">Part {section.partNumber}</span>
      </div>

      {/* Header */}
      <div className="mb-10">
        <div className="text-sm font-mono text-accent mb-2">
          PART {section.partNumber}
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold">{section.title}</h1>
      </div>

      {/* Content */}
      <div
        className="prose-operational"
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />

      {/* Prev/Next Navigation */}
      <div className="flex justify-between items-center border-t border-border pt-8 mt-12">
        {prevSection ? (
          <Link
            href={`/systems/${prevSection.slug}`}
            className="text-sm text-muted hover:text-accent transition-colors"
          >
            &larr; Part {prevSection.partNumber}: {prevSection.title}
          </Link>
        ) : (
          <div />
        )}
        {nextSection ? (
          <Link
            href={`/systems/${nextSection.slug}`}
            className="text-sm text-muted hover:text-accent transition-colors"
          >
            Part {nextSection.partNumber}: {nextSection.title} &rarr;
          </Link>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}
