import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ashish Kumar | AI Systems Engineer & Fintech Builder",
  description: "CTO of Moneybh.ai. Builder of VakeelAI, HawkWatch, and UniversalAI. I build AI systems and fintech platforms used in the real world.",
  keywords: ["AI Engineer", "Fintech", "CTO", "Full Stack Developer", "Next.js", "OpenAI", "Machine Learning"],
  authors: [{ name: "Ashish Kumar" }],
  openGraph: {
    title: "Ashish Kumar | AI Systems Engineer & Fintech Builder",
    description: "CTO of Moneybh.ai. Builder of VakeelAI, HawkWatch, and UniversalAI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300`}
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
