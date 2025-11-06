import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import SupabaseProvider from "@/lib/supabase/SupabaseProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// src/app/layout.js or src/app/page.js
export const metadata: Metadata = {
  // --- Primary Tags (Most Important for SEO) ---
  title: "Plana | Simple, Collaborative Kanban Board & Task Manager",
  description:
    "Organize projects and boost productivity with Plana. The intuitive task manager and collaborative Kanban board built for teams and individuals. Start planning today!",

  // --- Open Graph & Social Media (For Sharing) ---
  openGraph: {
    title: "Plana | Simple, Collaborative Kanban Board & Task Manager",
    description:
      "Your new favorite project management tool. Organize tasks, track progress, and collaborate seamlessly with Plana.",
    url: "https://www.planaapp.com", // Replace with your actual domain
    siteName: "Plana",
    images: [
      {
        url: "https://www.planaapp.com/og-image.jpg", // A striking image for social media
        width: 1200,
        height: 630,
        alt: "Plana Kanban Board Interface",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  // --- Twitter Card (Essential for X/Twitter) ---
  twitter: {
    card: "summary_large_image",
    title: "Plana: Simple Project Planning & Task Management",
    description:
      "Stop juggling tasks. Start organizing with Plana—the modern, intuitive Kanban board.",
    // creator: '@yourtwitterhandle', // Optional: Your Twitter handle
    images: ["https://www.planaapp.com/twitter-image.jpg"], // Image for Twitter
  },

  // --- Keywords (Helpful but less critical than Title/Description) ---
  keywords: [
    "plana",
    "kanban board",
    "task manager",
    "project management",
    "trello alternative",
    "to-do list",
    "agile tool",
    "team collaboration",
    "productivity app",
    "nextjs trello clone",
  ],

  // --- Canonical Link (Good Practice) ---
  // Ensure search engines index the correct version of your URL
  alternates: {
    canonical: "https://www.planaapp.com", // Replace with your actual domain
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          <SupabaseProvider>{children}</SupabaseProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
