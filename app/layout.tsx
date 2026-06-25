import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "gstack — Turn Claude Code into a virtual engineering team",
  description:
    "23 specialists and 8 power tools, all slash commands, all Markdown, all free, MIT license. Built by Garry Tan, CEO of Y Combinator.",
  openGraph: {
    title: "gstack — Turn Claude Code into a virtual engineering team",
    description:
      "23 specialists and 8 power tools for Claude Code. Free, MIT licensed, open source.",
    url: "https://gstack.dev",
    siteName: "gstack",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "gstack — Turn Claude Code into a virtual engineering team",
    description:
      "23 specialists and 8 power tools for Claude Code. Free, MIT licensed, open source.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="noise-overlay grid-bg min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}