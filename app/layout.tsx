import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prompt Performance Analytics — Track AI Prompt Cost & Quality",
  description: "Analyze AI prompt usage to show cost per output quality, get optimization suggestions, and control spend. Built for AI-first startups and prompt engineers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="cd1ae10d-97a1-49da-9216-d09b5fc0090d"></script>
      </head>
      <body style={{ backgroundColor: "#0d1117", color: "#c9d1d9", fontFamily: "system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
