import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AuthProvider } from "@/context/AuthContext";

export const metadata: Metadata = {
  title: "SnapCut AI — One Click AI Background Remover",
  description:
    "Remove image backgrounds instantly with AI. Fast, accurate, and professional-grade results. Built for creators, designers, and businesses in Pakistan.",
  keywords: "background remover, AI, image editing, Pakistan, remove background",
  openGraph: {
    title: "SnapCut AI — One Click AI Background Remover",
    description: "Remove image backgrounds instantly with AI. Free trial available.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen flex flex-col">
        <AuthProvider>
          <Navbar />
          <main className="flex-1 pt-16">{children}</main>
         <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
