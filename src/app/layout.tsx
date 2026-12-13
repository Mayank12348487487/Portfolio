import type { Metadata, Viewport } from "next";
import { DM_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#030303",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Mayank Joshi — AI/ML Engineer, Data Science & Agentic AI",
  description:
    "Portfolio of Mayank Joshi — AI/ML Engineer, Data Science student, and Agentic AI builder. Building intelligent systems, multi-agent RAG, and edge computer vision.",
  keywords: [
    "Mayank Joshi",
    "AI/ML Engineer",
    "Data Science",
    "Agentic AI",
    "LangGraph",
    "CRAG",
    "Machine Learning",
    "YOLOv8",
    "Portfolio",
  ],
  authors: [{ name: "Mayank Joshi" }],
  openGraph: {
    title: "Mayank Joshi — AI/ML Engineer & Agentic AI",
    description:
      "I build intelligent systems, agentic AI workflows, and production machine learning pipelines.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#030303] text-[#f1eee8] antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
