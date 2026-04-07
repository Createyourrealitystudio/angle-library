import Link from "next/link";
import operational from "@/data/operational.json";

export default function SystemsPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="mb-12">
        <Link
          href="/"
          className="text-sm text-muted hover:text-accent transition-colors"
        >
          &larr; Home
        </Link>
        <h1 className="text-4xl font-bold mt-4 mb-2">Operational Systems</h1>
        <p className="text-muted">
          The frameworks and processes that make the angle library usable in
          production.
        </p>
      </div>

      <div className="space-y-4">
        {operational.map((section) => (
          <Link
            key={section.slug}
            href={`/systems/${section.slug}`}
            className="group block p-6 rounded-xl border border-border bg-surface hover:bg-surface-hover hover:border-accent/30 transition-all"
          >
            <div className="text-xs font-mono text-accent mb-2">
              PART {section.partNumber}
            </div>
            <h2 className="text-xl font-semibold text-foreground group-hover:text-accent transition-colors mb-2">
              {section.title}
            </h2>
            <p className="text-sm text-muted line-clamp-3">
              {section.content.substring(0, 200).replace(/[#*\n]+/g, " ").trim()}
              ...
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
