import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abu Backer Siddique M | Full-Stack Developer, I-TECH",
  description: "Portfolio of M. Abu Backer Siddique: full-stack web and Android developer, founder of I-TECH. 24 projects, from institute ERPs to 3D campus maps.",
  keywords: ["Abu Backer Siddique", "Portfolio", "Full-Stack Developer", "Android Developer", "I-TECH", "Next.js", "React", "Trichy", "Tamil Nadu", "UI/UX", "CorelDraw", "Tally Prime", "Web Development"],
  authors: [{ name: "Abu Backer Siddique M" }],
  openGraph: {
    title: "Abu Backer Siddique M | Full-Stack Developer, I-TECH",
    description: "Full-stack developer and founder of I-TECH, Trichy, Tamil Nadu. Web, Android and 3D builds for institutes and businesses.",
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
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
