"use client";

import { useState, useEffect } from "react";
import Button from "./Button";

interface BMIResult {
  bmi: number;
  category: string;
  interpretation: string;
  color: string;
}

function calculateBMI(weightKg: number, heightCm: number): BMIResult {
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);

  let category: string;
  let interpretation: string;
  let color: string;

  if (bmi < 18.5) {
    category = "Underweight";
    interpretation =
      "Your BMI indicates you are below the healthy weight range. Consider consulting a healthcare provider to discuss nutritional strategies for achieving a healthy weight.";
    color = "text-blue-600";
  } else if (bmi < 25) {
    category = "Normal";
    interpretation =
      "Your BMI falls within the healthy weight range. Maintain your current habits with a balanced diet and regular physical activity.";
    color = "text-accent";
  } else if (bmi < 30) {
    category = "Overweight";
    interpretation =
      "Your BMI is above the healthy weight range. Modest lifestyle adjustments in diet and exercise may help you achieve a healthier weight.";
    color = "text-amber-600";
  } else {
    category = "Obese";
    interpretation =
      "Your BMI indicates obesity, which is associated with increased health risks. A structured approach with professional guidance is recommended.";
    color = "text-red-600";
  }

  return { bmi: Math.round(bmi * 100) / 100, category, interpretation, color };
}

const BMI_ZONES = [
  { label: "Underweight", min: 0, max: 18.5, color: "bg-blue-400" },
  { label: "Normal", min: 18.5, max: 25, color: "bg-emerald-400" },
  { label: "Overweight", min: 25, max: 30, color: "bg-amber-400" },
  { label: "Obese", min: 30, max: 40, color: "bg-red-400" },
];

function BMIChart({ bmi }: { bmi: number }) {
  // Map BMI 10–40 onto 0–100% for the bar
  const scaleMin = 10;
  const scaleMax = 40;
  const clampedBmi = Math.max(scaleMin, Math.min(scaleMax, bmi));
  const markerPercent =
    ((clampedBmi - scaleMin) / (scaleMax - scaleMin)) * 100;

  return (
    <div className="mt-4">
      {/* Bar */}
      <div className="relative">
        <div className="flex h-3 rounded-full overflow-hidden">
          {BMI_ZONES.map((zone) => {
            const width =
              ((Math.min(zone.max, scaleMax) - Math.max(zone.min, scaleMin)) /
                (scaleMax - scaleMin)) *
              100;
            return (
              <div
                key={zone.label}
                className={`${zone.color} h-full`}
                style={{ width: `${width}%` }}
              />
            );
          })}
        </div>

        {/* Marker */}
        <div
          className="absolute top-[-3px] transition-all duration-500 ease-out"
          style={{ left: `${markerPercent}%` }}
        >
          <div className="relative -translate-x-1/2">
            <div className="w-[3px] h-[18px] bg-primary rounded-full shadow-sm" />
          </div>
        </div>
      </div>

      {/* Labels */}
      <div className="flex mt-2">
        {BMI_ZONES.map((zone) => {
          const width =
            ((Math.min(zone.max, scaleMax) - Math.max(zone.min, scaleMin)) /
              (scaleMax - scaleMin)) *
            100;
          return (
            <div
              key={zone.label}
              className="text-center"
              style={{ width: `${width}%` }}
            >
              <span className="text-[10px] text-secondary leading-none">
                {zone.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const STORAGE_KEY = "leafbit_bmi";

export default function BMICalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState<BMIResult | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const data = JSON.parse(saved);
        setHeight(data.height || "");
        setWeight(data.weight || "");
        if (data.height && data.weight) {
          const h = parseFloat(data.height);
          const w = parseFloat(data.weight);
          if (h > 0 && w > 0) {
            setResult(calculateBMI(w, h));
          }
        }
      }
    } catch {
      // ignore
    }
  }, []);

  function handleCalculate() {
    setError("");
    const h = parseFloat(height);
    const w = parseFloat(weight);

    if (!h || !w || h <= 0 || w <= 0) {
      setError("Please enter valid height and weight values.");
      setResult(null);
      return;
    }
    if (h < 50 || h > 300) {
      setError("Height should be between 50 and 300 cm.");
      setResult(null);
      return;
    }
    if (w < 10 || w > 500) {
      setError("Weight should be between 10 and 500 kg.");
      setResult(null);
      return;
    }

    const bmiResult = calculateBMI(w, h);
    setResult(bmiResult);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ height, weight }));
    } catch {
      // ignore
    }
  }

  return (
    <div className="rounded-2xl border border-border bg-white p-6 sm:p-8 shadow-sm">
      <h2 className="text-lg font-semibold text-primary mb-1">
        BMI Calculator
      </h2>
      <p className="text-sm text-secondary mb-6">
        Calculate your Body Mass Index to understand your weight category.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div>
          <label
            htmlFor="height"
            className="block text-sm font-medium text-primary mb-1.5"
          >
            Height (cm)
          </label>
          <input
            id="height"
            type="number"
            inputMode="decimal"
            placeholder="170"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleCalculate()}
            className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-primary placeholder:text-secondary/50 focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
          />
        </div>
        <div>
          <label
            htmlFor="weight"
            className="block text-sm font-medium text-primary mb-1.5"
          >
            Weight (kg)
          </label>
          <input
            id="weight"
            type="number"
            inputMode="decimal"
            placeholder="70"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleCalculate()}
            className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-primary placeholder:text-secondary/50 focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
          />
        </div>
      </div>

      {error && (
        <p className="text-sm text-red-600 mb-4">{error}</p>
      )}

      <Button onClick={handleCalculate} className="w-full sm:w-auto">
        Calculate BMI
      </Button>

      {result && (
        <div className="mt-6 rounded-xl bg-surface border border-border p-5 animate-in fade-in duration-300">
          <div className="flex items-baseline gap-3 mb-3">
            <span className="text-3xl font-bold text-primary">
              {result.bmi.toFixed(2)}
            </span>
            <span className={`text-sm font-semibold ${result.color}`}>
              {result.category}
            </span>
          </div>

          {/* BMI Scale Chart */}
          <BMIChart bmi={result.bmi} />

          <p className="text-sm text-secondary leading-relaxed mt-4">
            {result.interpretation}
          </p>
        </div>
      )}
    </div>
  );
}
