import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Siam Sheikh | Software Engineer & Web Developer",
    template: "%s | Siam Sheikh",
  },
  description:
    "Personal portfolio of Siam Sheikh — Software Engineer and Professional Web Developer specializing in React, Next.js, TypeScript, and modern web applications.",
  keywords: [
    "Siam Sheikh",
    "Software Engineer",
    "Web Developer",
    "Frontend Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Portfolio",
  ],
  authors: [{ name: "Siam Sheikh" }],
  creator: "Siam Sheikh",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Siam Sheikh | Software Engineer & Web Developer",
    description:
      "Personal portfolio of Siam Sheikh — Software Engineer and Professional Web Developer building modern, responsive, and user-focused digital experiences.",
    siteName: "Siam Sheikh Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Siam Sheikh | Software Engineer & Web Developer",
    description:
      "Personal portfolio of Siam Sheikh — Software Engineer and Professional Web Developer.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} antialiased`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#A52D50] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
