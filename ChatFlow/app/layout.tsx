import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ChatFlow | AI-Powered Chatbot System",
  description: "Advanced Intelligent Assistant for MCA Final Project",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    /* Add 'dark' and 'style={{ colorScheme: "dark" }}' to force the CSGPT look */
    <html lang="en" className="dark" style={{ colorScheme: "dark" }}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <TooltipProvider>
          {/* Main container to ensure the UI fills the screen correctly */}
          <main className="min-h-screen selection:bg-primary/20">
            {children}
          </main>
        </TooltipProvider>
      </body>
    </html>
  );
}
