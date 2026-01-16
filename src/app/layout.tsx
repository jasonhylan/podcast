import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Divorce Attorney's Edge | What's Working in Divorce Firm Marketing",
  description: "The Divorce Attorney's Edge is for divorce and family law attorneys who want to understand what's working in divorce firm marketing and why. Real strategies, campaigns, and tools with lessons from attorneys and experts.",
  keywords: ["divorce attorney", "family law", "legal marketing", "law firm marketing", "podcast", "attorney marketing"],
  openGraph: {
    title: "The Divorce Attorney's Edge",
    description: "What's working in divorce firm marketing and why",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
