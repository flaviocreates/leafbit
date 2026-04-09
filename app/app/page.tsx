import Logo from "@/components/Logo";
import BMICalculator from "@/components/BMICalculator";
import NutritionForm from "@/components/NutritionForm";
import Link from "next/link";

export default function AppPage() {
  return (
    <div className="flex flex-col min-h-screen bg-surface">
      {/* Header */}
      <header className="w-full px-6 py-5 bg-white border-b border-border">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Link href="/">
            <Logo />
          </Link>
          <Link
            href="/"
            className="text-sm text-secondary hover:text-primary transition-colors"
          >
            Home
          </Link>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 w-full px-6 py-10">
        <div className="max-w-3xl mx-auto space-y-8">
          <BMICalculator />
          <NutritionForm />
        </div>
      </main>

      {/* Footer */}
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
