"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import families from "@/data/families.json";

interface SearchResult {
  type: "family" | "angle";
  familySlug: string;
  familyName: string;
  angleSlug?: string;
  angleName?: string;
  definition?: string;
  hookExample?: string;
  matchField: string;
}

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    if (query.length < 2) return [];
    const q = query.toLowerCase();
    const matches: SearchResult[] = [];

    for (const family of families) {
      // Search family name/description
      if (
        family.name.toLowerCase().includes(q) ||
        family.description.toLowerCase().includes(q)
      ) {
        matches.push({
          type: "family",
          familySlug: family.slug,
          familyName: family.name,
          definition: family.description,
          matchField: "family",
        });
      }

      // Search angles
      for (const angle of family.angles) {
        const searchable = [
          angle.name,
          angle.definition,
          angle.psychologicalMechanism,
          angle.hookFormula,
          angle.whoItWorksFor,
          angle.platformFit,
          angle.contentStructureNote,
          angle.primaryEngagementOutput,
          angle.whenToUse,
          angle.whenNotToUse,
          ...angle.hookExamples,
        ]
          .join(" ")
          .toLowerCase();

        if (searchable.includes(q)) {
          let matchField = "content";
          if (angle.name.toLowerCase().includes(q)) matchField = "name";
          else if (angle.definition.toLowerCase().includes(q))
            matchField = "definition";
          else if (angle.hookFormula.toLowerCase().includes(q))
            matchField = "hook formula";
          else if (angle.hookExamples.some((h) => h.toLowerCase().includes(q)))
            matchField = "hook example";
          else if (angle.psychologicalMechanism.toLowerCase().includes(q))
            matchField = "psychology";
          else if (angle.platformFit.toLowerCase().includes(q))
            matchField = "platform fit";

          matches.push({
            type: "angle",
            familySlug: family.slug,
            familyName: family.name,
            angleSlug: angle.slug,
            angleName: angle.name,
            definition: angle.definition,
            hookExample: angle.hookExamples[0],
            matchField,
          });
        }
      }
    }

    return matches.slice(0, 50);
  }, [query]);

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="mb-8">
        <Link
          href="/"
          className="text-sm text-muted hover:text-accent transition-colors"
        >
          &larr; Home
        </Link>
        <h1 className="text-4xl font-bold mt-4 mb-2">Search Angles</h1>
        <p className="text-muted">
          Search across all 197 angles by name, definition, hook formula,
          platform, psychology, or any keyword.
        </p>
      </div>

      {/* Search Input */}
      <div className="relative mb-8">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search angles, hooks, platforms, psychology..."
          className="w-full px-5 py-4 rounded-xl border border-border bg-surface text-foreground placeholder:text-muted focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/30 text-lg"
          autoFocus
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-foreground transition-colors"
          >
            &times;
          </button>
        )}
      </div>

      {/* Results */}
      {query.length >= 2 && (
        <div className="text-sm text-muted mb-4">
          {results.length} result{results.length !== 1 ? "s" : ""}
          {results.length === 50 && " (showing first 50)"}
        </div>
      )}

      <div className="space-y-2">
        {results.map((result, i) => (
          <Link
            key={`${result.familySlug}-${result.angleSlug || "family"}-${i}`}
            href={
              result.type === "family"
                ? `/families/${result.familySlug}`
                : `/families/${result.familySlug}/${result.angleSlug}`
            }
            className="group block p-4 rounded-xl border border-border bg-surface hover:bg-surface-hover hover:border-accent/30 transition-all"
          >
            <div className="flex items-baseline gap-2 mb-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-accent/70 shrink-0">
                {result.type === "family" ? "FAMILY" : result.familyName}
              </span>
              <span className="text-[10px] text-muted shrink-0">
                matched: {result.matchField}
              </span>
            </div>
            <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors">
              {result.type === "family"
                ? result.familyName
                : result.angleName}
            </h3>
            <p className="text-sm text-muted line-clamp-1 mt-1">
              {result.definition}
            </p>
            {result.hookExample && (
              <p className="text-sm text-muted/50 italic line-clamp-1 mt-1">
                &ldquo;{result.hookExample}&rdquo;
              </p>
            )}
          </Link>
        ))}
      </div>

      {query.length >= 2 && results.length === 0 && (
        <div className="text-center py-16">
          <p className="text-muted text-lg">No angles found for &ldquo;{query}&rdquo;</p>
          <p className="text-muted/60 text-sm mt-2">
            Try searching for a platform, emotion, or content type
          </p>
        </div>
      )}

      {query.length < 2 && (
        <div className="text-center py-16">
          <p className="text-muted">Type at least 2 characters to search</p>
          <div className="flex flex-wrap gap-2 justify-center mt-6">
            {[
              "contrarian",
              "saves",
              "LinkedIn",
              "TikTok",
              "curiosity",
              "story",
              "objection",
              "humor",
              "framework",
              "vulnerability",
            ].map((term) => (
              <button
                key={term}
                onClick={() => setQuery(term)}
                className="px-3 py-1.5 text-sm rounded-lg border border-border bg-surface hover:bg-surface-hover hover:text-accent transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
