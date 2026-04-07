import Link from "next/link";
import { notFound } from "next/navigation";
import families from "@/data/families.json";

export function generateStaticParams() {
  return families.map((f) => ({ slug: f.slug }));
}

export default async function FamilyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const family = families.find((f) => f.slug === slug);
  if (!family) notFound();

  const familyIndex = families.findIndex((f) => f.slug === slug);
  const prevFamily = familyIndex > 0 ? families[familyIndex - 1] : null;
  const nextFamily =
    familyIndex < families.length - 1 ? families[familyIndex + 1] : null;

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted mb-8">
        <Link href="/" className="hover:text-accent transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/families" className="hover:text-accent transition-colors">
          Families
        </Link>
        <span>/</span>
        <span className="text-foreground">{family.name}</span>
      </div>

      {/* Header */}
      <div className="mb-12">
        <div className="text-sm font-mono text-accent mb-2">
          FAMILY {String(family.number).padStart(2, "0")}
        </div>
        <h1 className="text-4xl font-bold mb-3">{family.name}</h1>
        <p className="text-lg text-muted">{family.description}</p>
        <div className="mt-4 text-sm text-muted">
          {family.angles.length} angle variants
        </div>
      </div>

      {/* Angles List */}
      <div className="space-y-3 mb-16">
        {family.angles.map((angle, i) => (
          <Link
            key={angle.slug}
            href={`/families/${family.slug}/${angle.slug}`}
            className="group block p-5 rounded-xl border border-border bg-surface hover:bg-surface-hover hover:border-accent/30 transition-all"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-xs font-mono text-accent shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-semibold text-foreground group-hover:text-accent transition-colors">
                    {angle.name}
                  </h2>
                </div>
                <p className="text-sm text-muted line-clamp-2 pl-8">
                  {angle.definition}
                </p>
                {angle.hookExamples.length > 0 && (
                  <p className="text-sm text-muted/60 mt-2 pl-8 italic line-clamp-1">
                    &ldquo;{angle.hookExamples[0]}&rdquo;
                  </p>
                )}
              </div>
              <span className="text-muted group-hover:text-accent transition-colors mt-1 shrink-0">
                &rarr;
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Prev/Next Navigation */}
      <div className="flex justify-between items-center border-t border-border pt-8">
        {prevFamily ? (
          <Link
            href={`/families/${prevFamily.slug}`}
            className="text-sm text-muted hover:text-accent transition-colors"
          >
            &larr; {prevFamily.name}
          </Link>
        ) : (
          <div />
        )}
        {nextFamily ? (
          <Link
            href={`/families/${nextFamily.slug}`}
            className="text-sm text-muted hover:text-accent transition-colors"
          >
            {nextFamily.name} &rarr;
          </Link>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
}
