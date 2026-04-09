import Link from "next/link";
import Logo from "@/components/Logo";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="w-full px-6 py-5">
        <div className="max-w-5xl mx-auto">
          <Logo />
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 flex items-center justify-center px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-primary leading-tight">
            Nutrition, simplified.
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-secondary max-w-lg mx-auto leading-relaxed">
            Understand your body. Eat with intention.
          </p>
          <div className="mt-10">
            <Link
              href="/app"
              className="inline-flex items-center justify-center rounded-xl bg-accent px-8 py-3.5 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-accent-dark hover:shadow-md focus:ring-2 focus:ring-accent/40 focus:ring-offset-2"
            >
              Start Analysis
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full px-6 py-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xs text-secondary">
            Leafbit provides general nutrition information, not medical advice.
          </p>
        </div>
      </footer>
    </div>
  );
}
