import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import ThemeProvider from "@/components/ThemeProvider";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://esraikar.netlify.app"),

  title: "Eshan Raikar | Developer & IT Professional",

  description:
    "Computer Science graduate with interests in software development, IT systems, application support, data analytics, automation and artificial intelligence. Explore my professional experience, technical skills and personal projects.",

  keywords: [
    "Eshan Raikar",
    "Software Developer",
    "IT Professional",
    "Application Support",
    "IT Support",
    "Computer Science",
    "Next.js",
    "React",
    "Python",
    "TypeScript",
    "Portfolio",
    "Canada",
  ],

  authors: [{ name: "Eshan Raikar" }],

  creator: "Eshan Raikar",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Eshan Raikar | Developer & IT Professional",
    description:
      "Explore my professional experience, technical skills and projects in software development, IT support and emerging technologies.",
    url: "https://esraikar.netlify.app",
    siteName: "Eshan Raikar Portfolio",
    locale: "en_CA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
>
          <Navbar />
           {children}
        </ThemeProvider>
      </body>
    </html>
  );
}