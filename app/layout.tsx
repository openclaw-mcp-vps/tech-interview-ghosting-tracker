import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GhostWatch – Track Companies That Ghost Candidates",
  description: "Crowdsourced database of company ghosting patterns, interview transparency scores, and candidate warnings. Stop wasting time on companies that don't respect your time."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="addbf1d4-3de4-4238-9a0d-b8809ce97880"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
