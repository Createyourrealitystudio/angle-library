import Link from "next/link";
import families from "@/data/families.json";
import operational from "@/data/operational.json";

const FAMILY_COLORS: Record<string, string> = {
  contrarian: "from-red-500/20 to-red-900/10 border-red-500/30",
  "counterintuitive-insight":
    "from-purple-500/20 to-purple-900/10 border-purple-500/30",
  "mistake-warning": "from-orange-500/20 to-orange-900/10 border-orange-500/30",
  story: "from-blue-500/20 to-blue-900/10 border-blue-500/30",
  "framework-system":
    "from-emerald-500/20 to-emerald-900/10 border-emerald-500/30",
  "behind-the-scenes": "from-cyan-500/20 to-cyan-900/10 border-cyan-500/30",
  "identity-tribe": "from-pink-500/20 to-pink-900/10 border-pink-500/30",
  "myth-busting": "from-amber-500/20 to-amber-900/10 border-amber-500/30",
  reframe: "from-violet-500/20 to-violet-900/10 border-violet-500/30",
  "data-research": "from-teal-500/20 to-teal-900/10 border-teal-500/30",
  aspiration: "from-yellow-500/20 to-yellow-900/10 border-yellow-500/30",
  relatability: "from-rose-500/20 to-rose-900/10 border-rose-500/30",
  "objection-handling":
    "from-indigo-500/20 to-indigo-900/10 border-indigo-500/30",
  "social-proof": "from-lime-500/20 to-lime-900/10 border-lime-500/30",
  "curiosity-open-loop":
    "from-fuchsia-500/20 to-fuchsia-900/10 border-fuchsia-500/30",
  "authority-expertise":
    "from-sky-500/20 to-sky-900/10 border-sky-500/30",
  "humor-pattern-interrupt":
    "from-green-500/20 to-green-900/10 border-green-500/30",
  "trend-cultural-moment":
    "from-red-400/20 to-red-800/10 border-red-400/30",
  "comparison-contrast":
    "from-blue-400/20 to-blue-800/10 border-blue-400/30",
  "challenge-provocation":
    "from-orange-400/20 to-orange-800/10 border-orange-400/30",
  "hybrid-combination":
    "from-gradient-500/20 to-gradient-900/10 border-purple-400/30",
  "confession-vulnerability":
    "from-rose-400/20 to-rose-800/10 border-rose-400/30",
  "permission-reassurance":
    "from-emerald-400/20 to-emerald-800/10 border-emerald-400/30",
  "prediction-future-casting":
    "from-cyan-400/20 to-cyan-800/10 border-cyan-400/30",
  "curation-resource":
    "from-amber-400/20 to-amber-800/10 border-amber-400/30",
  "teaching-education":
    "from-violet-400/20 to-violet-800/10 border-violet-400/30",
};

function getFamilyColor(slug: string) {
  return (
    FAMILY_COLORS[slug] ||
    "from-neutral-500/20 to-neutral-900/10 border-neutral-500/30"
  );
}

const SYSTEM_ICONS: Record<number, string> = {
  3: "Target",
  4: "Repeat",
  5: "Monitor",
  6: "Lightbulb",
};

const SYSTEM_DESCRIPTIONS: Record<number, string> = {
  3: "5-question diagnostic to select the right angle for any piece of content",
  4: "Track usage, identify fatigue, and rotate angles like top performers",
  5: "Top and bottom angles for every major platform",
  6: "Mine comments, competitors, and sales calls for new angles",
};

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-6">
          The Master
          <span className="text-accent"> Angle </span>
          Library
        </h1>
        <p className="text-lg text-muted max-w-2xl mx-auto mb-8">
          197 distinct content angles across 26 families. Every hook formula,
          psychological mechanism, and platform strategy — organized so you never
          start from a blank angle again.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link
            href="/families"
            className="px-6 py-3 bg-accent text-black font-semibold rounded-lg hover:bg-accent/90 transition-colors"
          >
            Browse All Angles
          </Link>
          <Link
            href="/search"
            className="px-6 py-3 border border-border text-foreground rounded-lg hover:bg-surface-hover transition-colors"
          >
            Search the Library
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-20">
        {[
          { num: "26", label: "Angle Families" },
          { num: "197", label: "Distinct Angles" },
          { num: "591", label: "Hook Examples" },
          { num: "8", label: "Platforms Covered" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="text-center p-6 rounded-xl border border-border bg-surface"
          >
            <div className="text-3xl font-bold text-accent">{stat.num}</div>
            <div className="text-sm text-muted mt-1">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Families Grid */}
      <section className="mb-20">
        <div className="flex items-baseline justify-between mb-8">
          <h2 className="text-2xl font-bold">Angle Families</h2>
          <Link
            href="/families"
            className="text-sm text-accent hover:underline"
          >
            View all &rarr;
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {families.map((family) => (
            <Link
              key={family.slug}
              href={`/families/${family.slug}`}
              className={`group p-5 rounded-xl border bg-gradient-to-br ${getFamilyColor(family.slug)} hover:scale-[1.02] transition-all duration-200`}
            >
              <div className="flex items-baseline justify-between mb-2">
                <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors">
                  {family.name}
                </h3>
                <span className="text-xs text-muted">
                  {family.angles.length} angles
                </span>
              </div>
              <p className="text-sm text-muted line-clamp-2">
                {family.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Operational Systems */}
      <section>
        <h2 className="text-2xl font-bold mb-8">Operational Systems</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {operational.map((section) => (
            <Link
              key={section.slug}
              href={`/systems/${section.slug}`}
              className="group p-6 rounded-xl border border-border bg-surface hover:bg-surface-hover transition-all"
            >
              <div className="text-xs text-accent font-mono mb-2">
                PART {section.partNumber}
              </div>
              <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors mb-2">
                {section.title}
              </h3>
              <p className="text-sm text-muted">
                {SYSTEM_DESCRIPTIONS[section.partNumber] || ""}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
