import type { Metadata } from "next";
import "./globals.css";
import { Footer, Navbar } from "@/components/organisms";

export const metadata: Metadata = {
  title: "MedCore Healthcare Consulting - Strategic Solutions for Modern Healthcare",
  description: "MedCore provides comprehensive healthcare consulting services including healthcare management, facility management, medical management, governance, and project management. Transform your healthcare organization with our expert guidance.",
  keywords: "healthcare consulting, hospital management, medical consulting, healthcare governance, facility management, healthcare project management",
  authors: [{ name: "MedCore Healthcare Consulting" }],
  openGraph: {
    title: "MedCore Healthcare Consulting",
    description: "Strategic Solutions for Modern Healthcare",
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased min-h-screen flex flex-col" suppressHydrationWarning>
        <Navbar />
        <main className="flex-1 pt-24 lg:pt-28">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
