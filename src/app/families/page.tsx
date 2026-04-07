import Link from "next/link";
import families from "@/data/families.json";

export default function FamiliesPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <div className="mb-12">
        <Link
          href="/"
          className="text-sm text-muted hover:text-accent transition-colors"
        >
          &larr; Home
        </Link>
        <h1 className="text-4xl font-bold mt-4 mb-2">All Angle Families</h1>
        <p className="text-muted">
          26 families containing 197 distinct content angles. Select a family to
          explore its variants.
        </p>
      </div>

      <div className="space-y-3">
        {families.map((family) => (
          <Link
            key={family.slug}
            href={`/families/${family.slug}`}
            className="group flex items-center justify-between p-5 rounded-xl border border-border bg-surface hover:bg-surface-hover hover:border-accent/30 transition-all"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline gap-3 mb-1">
                <span className="text-xs font-mono text-accent">
                  {String(family.number).padStart(2, "0")}
                </span>
                <h2 className="font-semibold text-foreground group-hover:text-accent transition-colors truncate">
                  {family.name}
                </h2>
              </div>
              <p className="text-sm text-muted line-clamp-1 pl-8">
                {family.description}
              </p>
            </div>
            <div className="flex items-center gap-3 ml-4 shrink-0">
              <span className="text-sm text-muted">
                {family.angles.length} angles
              </span>
              <span className="text-muted group-hover:text-accent transition-colors">
                &rarr;
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
