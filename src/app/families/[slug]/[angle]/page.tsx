import Link from "next/link";
import { notFound } from "next/navigation";
import families from "@/data/families.json";

export function generateStaticParams() {
  const params: { slug: string; angle: string }[] = [];
  for (const family of families) {
    for (const angle of family.angles) {
      params.push({ slug: family.slug, angle: angle.slug });
    }
  }
  return params;
}

function Section({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="py-5 border-b border-border">
      <h3 className="text-xs font-mono text-accent uppercase tracking-wider mb-3">
        {label}
      </h3>
      <div className="text-[15px] leading-relaxed text-neutral-300">
        {children}
      </div>
    </div>
  );
}

function PlatformFit({ text }: { text: string }) {
  const lines = text.split("\n").filter((l) => l.trim());
  return (
    <div className="space-y-3">
      {lines.map((line, i) => {
        const match = line.match(
          /\*?\*?([^*:]+?)\*?\*?:\s*(.*)/
        );
        if (match) {
          return (
            <div key={i}>
              <span className="font-semibold text-foreground">
                {match[1].replace(/^-\s*/, "").trim()}:
              </span>{" "}
              <span className="text-neutral-400">{match[2].trim()}</span>
            </div>
          );
        }
        return (
          <div key={i} className="text-neutral-400">
            {line}
          </div>
        );
      })}
    </div>
  );
}

export default async function AnglePage({
  params,
}: {
  params: Promise<{ slug: string; angle: string }>;
}) {
  const { slug, angle: angleSlug } = await params;
  const family = families.find((f) => f.slug === slug);
  if (!family) notFound();

  const angleIndex = family.angles.findIndex((a) => a.slug === angleSlug);
  const angle = family.angles[angleIndex];
  if (!angle) notFound();

  const prevAngle = angleIndex > 0 ? family.angles[angleIndex - 1] : null;
  const nextAngle =
    angleIndex < family.angles.length - 1
      ? family.angles[angleIndex + 1]
      : null;

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted mb-8 flex-wrap">
        <Link href="/" className="hover:text-accent transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/families" className="hover:text-accent transition-colors">
          Families
        </Link>
        <span>/</span>
        <Link
          href={`/families/${family.slug}`}
          className="hover:text-accent transition-colors"
        >
          {family.name}
        </Link>
        <span>/</span>
        <span className="text-foreground">{angle.name}</span>
      </div>

      {/* Header */}
      <div className="mb-8">
        <div className="text-sm font-mono text-accent mb-2">
          {family.name} &middot; ANGLE{" "}
          {String(angleIndex + 1).padStart(2, "0")}
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold mb-4">{angle.name}</h1>
        <p className="text-lg text-neutral-300 leading-relaxed">
          {angle.definition}
        </p>
      </div>

      {/* Main Content */}
      <div className="divide-y divide-border">
        <Section label="Psychological Mechanism">
          <p className="whitespace-pre-line">{angle.psychologicalMechanism}</p>
        </Section>

        <Section label="Who It Works For">
          <p className="whitespace-pre-line">{angle.whoItWorksFor}</p>
        </Section>

        <Section label="Platform Fit">
          <PlatformFit text={angle.platformFit} />
        </Section>

        <Section label="Hook Formula">
          <div className="bg-surface border border-border rounded-lg p-4 font-mono text-sm text-accent">
            {angle.hookFormula}
          </div>
        </Section>

        <Section label="Live Hook Examples">
          <div className="space-y-3">
            {angle.hookExamples.map((hook, i) => (
              <div
                key={i}
                className="flex gap-3 p-4 rounded-lg bg-surface border border-border"
              >
                <span className="text-accent font-mono text-sm shrink-0 mt-0.5">
                  {i + 1}.
                </span>
                <p className="text-neutral-300 italic">&ldquo;{hook}&rdquo;</p>
              </div>
            ))}
          </div>
        </Section>

        <Section label="Content Structure Note">
          <p className="whitespace-pre-line">{angle.contentStructureNote}</p>
        </Section>

        <Section label="Primary Engagement Output">
          <p className="whitespace-pre-line">
            {angle.primaryEngagementOutput}
          </p>
        </Section>

        <div className="grid sm:grid-cols-2 gap-0 sm:gap-6">
          <Section label="When to Use">
            <p className="whitespace-pre-line">{angle.whenToUse}</p>
          </Section>
          <Section label="When NOT to Use">
            <p className="whitespace-pre-line">{angle.whenNotToUse}</p>
          </Section>
        </div>

        <Section label="Rotation Note">
          <p className="whitespace-pre-line">{angle.rotationNote}</p>
        </Section>
      </div>

      {/* Prev/Next Navigation */}
      <div className="flex justify-between items-center border-t border-border pt-8 mt-8">
        {prevAngle ? (
          <Link
            href={`/families/${family.slug}/${prevAngle.slug}`}
            className="text-sm text-muted hover:text-accent transition-colors"
          >
            &larr; {prevAngle.name}
          </Link>
        ) : (
          <Link
            href={`/families/${family.slug}`}
            className="text-sm text-muted hover:text-accent transition-colors"
          >
            &larr; Back to {family.name}
          </Link>
        )}
        {nextAngle ? (
          <Link
            href={`/families/${family.slug}/${nextAngle.slug}`}
            className="text-sm text-muted hover:text-accent transition-colors"
          >
            {nextAngle.name} &rarr;
          </Link>
        ) : (
          <Link
            href={`/families/${family.slug}`}
            className="text-sm text-muted hover:text-accent transition-colors"
          >
            Back to {family.name} &rarr;
          </Link>
        )}
      </div>
    </div>
  );
}
