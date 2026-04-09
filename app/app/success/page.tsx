"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Logo from "@/components/Logo";
import ResultCard from "@/components/ResultCard";

interface NutritionResponse {
  calories: string;
  macros: string;
  meals: string;
  recommendations: string;
}

export default function SuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          <p className="text-sm text-secondary">Loading...</p>
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<NutritionResponse | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!sessionId) {
      setError("No payment session found.");
      setLoading(false);
      return;
    }

    // Check if we already fetched results for this session
    const cacheKey = `leafbit_result_${sessionId}`;
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        setResult(JSON.parse(cached));
        setLoading(false);
        return;
      }
    } catch {
      // ignore
    }

    async function fetchAdvice() {
      try {
        const res = await fetch("/api/nutrition", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ session_id: sessionId }),
        });

        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error || "Failed to generate advice.");
        }

        const data: NutritionResponse = await res.json();
        setResult(data);

        try {
          localStorage.setItem(cacheKey, JSON.stringify(data));
        } catch {
          // ignore
        }
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "An unexpected error occurred."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchAdvice();
  }, [sessionId]);

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <header className="w-full px-6 py-5 bg-white border-b border-border">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Link href="/">
            <Logo />
          </Link>
          <Link
            href="/app"
            className="text-sm text-secondary hover:text-primary transition-colors"
          >
            Back to App
          </Link>
        </div>
      </header>

      <main className="flex-1 w-full px-6 py-10">
        <div className="max-w-3xl mx-auto">
          {loading && (
            <div className="rounded-2xl border border-border bg-white p-8 sm:p-12 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 mb-4">
                <svg
                  className="w-6 h-6 text-accent animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
              </div>
              <h2 className="text-lg font-semibold text-primary mb-2">
                Generating your nutrition plan
              </h2>
              <p className="text-sm text-secondary">
                Payment confirmed. Your personalized advice is being prepared.
              </p>
            </div>
          )}

          {error && (
            <div className="rounded-2xl border border-red-200 bg-white p-8 sm:p-12 text-center">
              <h2 className="text-lg font-semibold text-primary mb-2">
                Something went wrong
              </h2>
              <p className="text-sm text-red-600 mb-6">{error}</p>
              <Link
                href="/app"
                className="inline-flex items-center justify-center rounded-xl bg-accent px-6 py-3 text-sm font-medium text-white hover:bg-accent-dark transition-colors"
              >
                Go Back
              </Link>
            </div>
          )}

          {result && (
            <div>
              <div className="rounded-2xl border border-accent/30 bg-white p-6 sm:p-8 mb-6">
                <div className="flex items-center gap-3 mb-1">
                  <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                    <svg
                      className="w-4 h-4 text-accent"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h2 className="text-lg font-semibold text-primary">
                    Your Nutrition Plan
                  </h2>
                </div>
                <p className="text-sm text-secondary ml-11">
                  Personalized advice based on your goals and preferences.
                </p>
              </div>

              <div className="space-y-4">
                <ResultCard
                  title="Caloric Guidance"
                  content={result.calories}
                />
                <ResultCard
                  title="Macronutrient Breakdown"
                  content={result.macros}
                />
                <ResultCard
                  title="Daily Meal Structure"
                  content={result.meals}
                />
                <ResultCard
                  title="Practical Recommendations"
                  content={result.recommendations}
                />
              </div>

              <div className="mt-8 text-center">
                <Link
                  href="/app"
                  className="inline-flex items-center justify-center rounded-xl border border-border px-6 py-3 text-sm font-medium text-primary hover:border-accent hover:text-accent transition-colors"
                >
                  Start New Analysis
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="w-full px-6 py-6 bg-white border-t border-border">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs text-secondary">
            Leafbit provides general nutrition information, not medical advice.
            Consult a healthcare professional for personalized guidance.
          </p>
        </div>
      </footer>
    </div>
  );
}
