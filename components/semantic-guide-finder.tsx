"use client";

import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowUpRight, Loader2, Search, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { phaseMeta } from "@/content/phases";
import type { Phase, Pillar } from "@/lib/types";

const MODEL_ID = "Xenova/all-MiniLM-L6-v2";
const DTYPE = "q8";
const INDEX_URL = "/semantic-index.json";
const RESULT_LIMIT = 4;

type SemanticIndexChunk = {
  slug: string;
  title: string;
  phase: Phase;
  pillar: Pillar;
  headingId: string;
  headingText: string;
  snippet: string;
  vector: string;
};

type SemanticIndexFile = {
  model: string;
  dtype: string;
  dims: number;
  chunks: SemanticIndexChunk[];
};

type DecodedChunk = Omit<SemanticIndexChunk, "vector"> & { vector: Int8Array };
type SemanticResult = DecodedChunk & { score: number };

type FeatureExtractor = (
  input: string,
  options: { pooling: "mean"; normalize: boolean },
) => Promise<{ data: Float32Array | number[] }>;

const suggestions = [
  "my teammates never push code",
  "panel keeps asking for use cases",
  "we don't know what diagram to draw",
  "how do we split the work fairly",
];

let indexPromise: Promise<DecodedChunk[]> | null = null;
let embedderPromise: Promise<FeatureExtractor> | null = null;

function decodeVector(base64: string) {
  const binary = atob(base64);
  const bytes = new Int8Array(binary.length);

  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = (binary.charCodeAt(index) << 24) >> 24;
  }

  return bytes;
}

function loadIndex() {
  if (!indexPromise) {
    indexPromise = fetch(INDEX_URL)
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Failed to load the semantic index (${response.status})`);
        }
        const data = (await response.json()) as SemanticIndexFile;
        return data.chunks.map(({ vector, ...chunk }) => ({
          ...chunk,
          vector: decodeVector(vector),
        }));
      })
      .catch((error) => {
        indexPromise = null;
        throw error;
      });
  }

  return indexPromise;
}

function loadEmbedder(onProgress?: (message: string) => void) {
  if (!embedderPromise) {
    embedderPromise = (async () => {
      const { pipeline, env } = await import("@huggingface/transformers");
      env.allowLocalModels = false;

      const extractor = await pipeline("feature-extraction", MODEL_ID, {
        dtype: DTYPE,
        progress_callback: (event: { status?: string; progress?: number }) => {
          if (event.status === "progress" && typeof event.progress === "number") {
            onProgress?.(`Downloading search model… ${Math.round(event.progress)}%`);
          }
        },
      });

      return extractor as unknown as FeatureExtractor;
    })().catch((error) => {
      embedderPromise = null;
      throw error;
    });
  }

  return embedderPromise;
}

function cosineSimilarity(query: Float32Array | number[], vector: Int8Array) {
  let dot = 0;

  for (let index = 0; index < vector.length; index += 1) {
    dot += Number(query[index]) * vector[index];
  }

  return dot / 127;
}

export function SemanticGuideFinder() {
  const [query, setQuery] = useState("");
  const [busy, setBusy] = useState(false);
  const [stage, setStage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [searchedQuery, setSearchedQuery] = useState("");
  const [results, setResults] = useState<SemanticResult[] | null>(null);
  const busyRef = useRef(false);

  async function runSearch(rawQuery: string) {
    const trimmed = rawQuery.trim();
    if (!trimmed || busyRef.current) return;

    busyRef.current = true;
    setBusy(true);
    setError(null);
    setStage("Reading the guide index…");

    try {
      const chunks = await loadIndex();

      setStage("Warming up the search model…");
      const extractor = await loadEmbedder((message) => setStage(message));

      setStage("Matching sections by meaning…");
      const output = await extractor(trimmed, { pooling: "mean", normalize: true });
      const queryVector = output.data;

      const ranked = chunks
        .map((chunk) => ({
          ...chunk,
          score: cosineSimilarity(queryVector, chunk.vector),
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, RESULT_LIMIT);

      setSearchedQuery(trimmed);
      setResults(ranked);
    } catch {
      setError(
        "The on-device model couldn't load. Check your connection and try again, or use the keyword search below.",
      );
    } finally {
      busyRef.current = false;
      setBusy(false);
      setStage(null);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void runSearch(query);
  }

  function handleSuggestion(suggestion: string) {
    setQuery(suggestion);
    void runSearch(suggestion);
  }

  const topScore = results?.[0]?.score ?? 0;

  return (
    <section
      aria-labelledby="semantic-finder-heading"
      className="border-border-strong bg-card rounded-xl border-2 p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2
            id="semantic-finder-heading"
            className="font-display flex items-center gap-2 text-xl font-extrabold tracking-tight"
          >
            <Sparkles aria-hidden="true" className="text-primary size-4 shrink-0" />
            Describe your problem
          </h2>
          <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
            Plain words in, exact section out — matched by meaning, not just keywords.
          </p>
        </div>
        <span className="border-border bg-background text-muted-foreground rounded-md border px-2 py-1 font-mono text-[10px] font-bold tracking-[0.08em] uppercase">
          On-device · private
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2 sm:flex-row">
        <label htmlFor="semantic-query" className="sr-only">
          Describe the problem you need help with
        </label>
        <input
          id="semantic-query"
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="e.g. my team keeps ghosting the repo"
          autoComplete="off"
          className="border-border bg-background placeholder:text-muted-foreground focus:border-primary h-11 min-w-0 flex-1 rounded-lg border px-3.5 text-sm transition-colors outline-none"
        />
        <Button
          type="submit"
          variant="default"
          size="lg"
          disabled={busy || query.trim().length === 0}
          className="h-11 shrink-0"
        >
          {busy ? (
            <Loader2 aria-hidden="true" className="size-4 animate-spin" />
          ) : (
            <Search aria-hidden="true" className="size-4" />
          )}
          {busy ? "Searching…" : "Find the section"}
        </Button>
      </form>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="text-muted-foreground mr-1 font-mono text-[10px] font-bold tracking-[0.1em] uppercase">
          Try
        </span>
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => handleSuggestion(suggestion)}
            disabled={busy}
            className="border-border bg-background text-muted-foreground hover:border-foreground hover:text-foreground cursor-pointer rounded-md border px-2.5 py-1 text-left text-xs transition-colors disabled:cursor-not-allowed disabled:opacity-60"
          >
            {suggestion}
          </button>
        ))}
      </div>

      <div aria-live="polite" className="mt-3">
        {stage && (
          <p className="text-primary inline-flex items-center gap-2 font-mono text-xs font-bold">
            <Loader2 aria-hidden="true" className="size-3.5 animate-spin" />
            {stage}
          </p>
        )}
      </div>

      {error && (
        <p
          role="alert"
          className="border-coral/50 bg-coral-wash/40 text-accent-foreground mt-3 rounded-lg border border-dashed px-3 py-2 text-xs leading-relaxed"
        >
          {error}
        </p>
      )}

      {results && results.length > 0 && (
        <div className="mt-4">
          <div className="border-border flex flex-wrap items-baseline justify-between gap-2 border-t border-dashed pt-3">
            <p className="text-muted-foreground font-mono text-[11px] font-bold tracking-[0.08em] uppercase">
              Best sections for “{searchedQuery}”
            </p>
            <p className="text-muted-foreground font-mono text-[10px]">
              First search downloads a small model (~23 MB); nothing leaves your browser.
            </p>
          </div>

          <ol className="divide-border divide-y divide-dashed">
            {results.map((result, index) => {
              const href = `/guides/${result.slug}${
                result.headingId ? `#${result.headingId}` : ""
              }`;
              const relativeScore = topScore > 0 ? result.score / topScore : 0;
              const snippet = result.snippet.trim();

              return (
                <li key={`${result.slug}-${result.headingId || "intro"}`}>
                  <Link
                    href={href}
                    className="group flex items-start gap-3 py-3.5 transition-colors"
                  >
                    <span className="text-muted-foreground mt-1 w-5 shrink-0 font-mono text-[10px] font-bold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <Badge variant={result.phase}>
                          {phaseMeta[result.phase].name}
                        </Badge>
                        <span className="text-muted-foreground font-mono text-[11px] font-semibold">
                          {result.title}
                        </span>
                      </span>
                      <span className="group-hover:text-primary font-display mt-1.5 block text-base leading-snug font-bold transition-colors">
                        {result.headingText || result.title}
                      </span>
                      <span className="text-muted-foreground mt-1 block text-sm leading-relaxed">
                        {snippet}
                        {snippet.length >= 219 ? "…" : ""}
                      </span>
                      <span className="mt-2 flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="bg-muted block h-1 w-20 overflow-hidden rounded-full"
                        >
                          <span
                            className="bg-primary block h-full rounded-full"
                            style={{
                              width: `${Math.max(12, Math.round(relativeScore * 100))}%`,
                            }}
                          />
                        </span>
                        <span className="text-muted-foreground font-mono text-[10px]">
                          {index === 0 ? "Closest match" : "Related"}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="text-primary mt-0.5 size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </section>
  );
}
