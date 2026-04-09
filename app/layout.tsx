import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Leafbit — Nutrition, simplified.",
  description:
    "A premium digital nutrition assistant. Understand your body. Eat with intention.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
