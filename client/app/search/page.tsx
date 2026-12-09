"use client";
import Image from "next/image";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Button from "../components/Button";
import * as poseClient from "./client";
import type { Pose } from "./client";

const EYEBROW =
  "font-body text-[12px] leading-[16px] tracking-[0.75px] font-semibold uppercase";
const BODY =
  "font-body text-[15px] leading-[24px] text-light-on-surface-variant";
const CHIP =
  "px-[12px] py-[4px] rounded-full border border-on-surface-charcoal/40 font-body text-[14px] leading-[20px] hover:bg-brand-lime hover:text-light-secondary hover:border-brand-lime transition-colors duration-150 ease-out";

function SearchContent() {
  const searchParams = useSearchParams();
  const criteria = searchParams.get("criteria") ?? "";
  const router = useRouter();
  const [input, setInput] = useState(criteria);
  const [results, setResults] = useState<Pose[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Whenever the criteria in the URL changes, run the search
  useEffect(() => {
    setInput(criteria);
    if (!criteria) {
      setResults([]);
      return;
    }
    setLoading(true);
    setError("");
    poseClient
      .searchPoses(criteria)
      .then((poses) => setResults(poses))
      .catch(() =>
        setError("Could not reach the pose library. Please try again."),
      )
      .finally(() => setLoading(false));
  }, [criteria]);

  const search = (event: React.FormEvent) => {
    event.preventDefault();
    router.push(`/search?criteria=${encodeURIComponent(input.trim())}`);
  };

  return (
    <main className="flex-1 flex flex-col">
      {/* Title band with search form */}
      <section className="mandala-fixed bg-surface-charcoal text-on-surface-charcoal">
        <div className="max-w-[1152px] mx-auto px-[16px] py-[40px] sm:px-[32px] sm:py-[64px] flex flex-col items-start gap-[16px]">
          <span className={`${EYEBROW} text-brand-lime`}>Pose Library</span>
          <h1 className="font-display text-[32px] leading-[40px] md:text-[56px] md:leading-[64px]">
            Search Poses
          </h1>

          <form
            onSubmit={search}
            className="w-full max-w-[640px] flex flex-col sm:flex-row gap-[8px]"
          >
            <label htmlFor="criteria" className="sr-only">
              Pose name
            </label>
            <input
              id="criteria"
              type="search"
              required
              placeholder="Search by name, e.g. warrior, tree, konasana"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              className="flex-1 rounded-[8px] border border-on-surface-charcoal/30 bg-light-surface text-light-on-surface px-[16px] py-[10px] font-body text-[15px] leading-[24px] focus:outline-none focus:ring-2 focus:ring-brand-lime"
            />
            <Button type="submit">Search</Button>
          </form>

          <div className="flex flex-wrap items-center gap-[8px]">
            <span className="font-body text-[14px] leading-[20px] text-on-surface-charcoal/80">
              Try:
            </span>
            <Link href="/search?criteria=warrior" className={CHIP}>
              Warrior
            </Link>
            <Link href="/search?criteria=tree" className={CHIP}>
              Tree
            </Link>
            <Link href="/search?criteria=pigeon" className={CHIP}>
              Pigeon
            </Link>
            <Link href="/search?criteria=boat" className={CHIP}>
              Boat
            </Link>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="flex-1 bg-light-surface-container-low">
        <div className="max-w-[1152px] mx-auto px-[16px] sm:px-[32px] py-[64px] flex flex-col gap-[24px]">
          {!criteria && (
            <p className={BODY}>
              Search for a pose to see its details, benefits and the classes
              that feature it
            </p>
          )}

          {loading && (
            <p className={BODY}>
              Searching poses… The first search can take up to a minute while
              the pose library wakes up.
            </p>
          )}

          {error && (
            <p
              role="alert"
              className="font-body text-[15px] leading-[24px] text-light-error"
            >
              {error}
            </p>
          )}

          {criteria && !loading && !error && (
            <p className={BODY}>
              {results.length}{" "}
              {results.length === 1 ? "pose matches" : "poses match"} &ldquo;
              {criteria}&rdquo;
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px]">
            {results.map((pose) => (
              <Link
                key={pose.id}
                href={`/details/${pose.id}?criteria=${encodeURIComponent(criteria)}`}
                className="group bg-light-surface rounded-[12px] border border-light-outline-variant overflow-hidden flex flex-col transition-shadow duration-[250ms] ease-out hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <div className="aspect-square bg-light-surface p-[24px] border-b border-light-outline-variant">
                  <Image
                    src={pose.url_png}
                    alt={pose.english_name}
                    width={400}
                    height={400}
                    className="w-full h-full object-contain transition-transform duration-[250ms] ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-[16px] flex flex-col gap-[4px]">
                  <h2 className="font-display text-[22px] leading-[28px]">
                    {pose.english_name}
                  </h2>
                  <p className="font-body text-[14px] leading-[20px] italic text-light-on-surface-variant">
                    {pose.sanskrit_name}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <p className="max-w-[1152px] mx-auto px-[32px] py-[64px]">Loading…</p>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
