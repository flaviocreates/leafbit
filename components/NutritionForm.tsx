"use client";

import { useState } from "react";
import Button from "./Button";

type Goal = "lose_weight" | "maintain" | "gain_muscle";
type Diet = "none" | "vegetarian" | "vegan" | "high_protein";

const GOALS: { value: Goal; label: string }[] = [
  { value: "lose_weight", label: "Lose weight" },
  { value: "maintain", label: "Maintain" },
  { value: "gain_muscle", label: "Gain muscle" },
];

const DIETS: { value: Diet; label: string }[] = [
  { value: "none", label: "No preference" },
  { value: "vegetarian", label: "Vegetarian" },
  { value: "vegan", label: "Vegan" },
  { value: "high_protein", label: "High-protein" },
];

export default function NutritionForm() {
  const [goal, setGoal] = useState<Goal>("maintain");
  const [diet, setDiet] = useState<Diet>("none");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleCheckout() {
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ goal, diet, description }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to start checkout.");
      }

      const { url } = await res.json();
      if (url) {
        window.location.href = url;
      } else {
        throw new Error("No checkout URL returned.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred.");
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-white p-6 sm:p-8 shadow-sm">
      <div className="flex items-start justify-between mb-1">
        <h2 className="text-lg font-semibold text-primary">
          AI Nutrition Advisor
        </h2>
        <span className="inline-flex items-center rounded-lg bg-accent/10 px-2.5 py-1 text-xs font-semibold text-accent">
          $25
        </span>
      </div>
      <p className="text-sm text-secondary mb-6">
        Get personalized, evidence-based nutrition guidance tailored to your
        goals.
      </p>

      <div className="space-y-4 mb-6">
        <div>
          <label
            htmlFor="goal"
            className="block text-sm font-medium text-primary mb-1.5"
          >
            Goal
          </label>
          <select
            id="goal"
            value={goal}
            onChange={(e) => setGoal(e.target.value as Goal)}
            className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-primary focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all appearance-none cursor-pointer"
          >
            {GOALS.map((g) => (
              <option key={g.value} value={g.value}>
                {g.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="diet"
            className="block text-sm font-medium text-primary mb-1.5"
          >
            Diet Preference
          </label>
          <select
            id="diet"
            value={diet}
            onChange={(e) => setDiet(e.target.value as Diet)}
            className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-primary focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all appearance-none cursor-pointer"
          >
            {DIETS.map((d) => (
              <option key={d.value} value={d.value}>
                {d.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-primary mb-1.5"
          >
            Additional details{" "}
            <span className="text-secondary font-normal">(optional)</span>
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="E.g., I'm 30 years old, moderately active, and prefer simple meals."
            rows={3}
            maxLength={500}
            className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-primary placeholder:text-secondary/50 focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all resize-none"
          />
        </div>
      </div>

      {error && <p className="text-sm text-red-600 mb-4">{error}</p>}

      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <Button onClick={handleCheckout} loading={loading}>
          Get Nutrition Advice — $25
        </Button>
        <div className="flex items-center gap-2 text-secondary">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
          </svg>
          <span className="text-xs">
            Secure payment via Stripe
          </span>
        </div>
      </div>

      {/* Payment methods info */}
      <div className="mt-4 pt-4 border-t border-border">
        <p className="text-xs text-secondary">
          Accepted: Credit/debit cards, Apple Pay, Google Pay, PayPal
        </p>
      </div>
    </div>
  );
}
