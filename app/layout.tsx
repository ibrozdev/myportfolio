import type { Metadata } from "next";
import { SpeedInsights }  from "@vercel/speed-insights/next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "@/components/providers/theme-provider";
import WhatsAppButton from "@/components/ui/whatsapp-button";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Ibrahim Hassan Ahmed | Full-Stack Software Engineer",
    template: "%s | Ibrahim Hassan Ahmed",
  },

  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  ),

  description:
    "Ibrahim Hassan Ahmed is a Full-Stack Software Engineer specializing in web applications, backend systems, REST APIs, and database-driven solutions.",

  applicationName: "Ibrahim Hassan Ahmed Portfolio",

  keywords: [
    "Ibrahim Hassan Ahmed",
    "Full-Stack Software Engineer",
    "Software Engineer in Somalia",
    "Next.js Developer",
    "React Developer",
    "Node.js Developer",
    "Backend Developer",
    "Web Application Development",
  ],

  authors: [
    {
      name: "Ibrahim Hassan Ahmed",
    },
  ],

  openGraph: {
    title: "Ibrahim Hassan Ahmed | Full-Stack Software Engineer",
    description:
      "Explore my software engineering projects, technical skills, and experience building web applications and digital solutions.",
    type: "website",
    locale: "en_US",
    siteName: "Ibrahim Hassan Ahmed Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Eng ibroz — Full-Stack Software Engineer Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Ibrahim Hassan Ahmed | Full-Stack Software Engineer",
    description:
      "Software engineering portfolio showcasing web applications, backend systems, and digital solutions.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          {children}
          <SpeedInsights />
        </ThemeProvider>
        <WhatsAppButton />
      </body>
    </html>
  );
}
