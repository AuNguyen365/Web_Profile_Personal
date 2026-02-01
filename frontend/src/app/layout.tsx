import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Web Profile",
  description: "Personal portfolio and resume website",
  icons: {
    icon: "/favicon.ico",
  },
};

/**
 * Root layout component
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // TODO: Implement RootLayout
  // Setup React Query provider
  // Setup theme provider (next-themes)
  // Setup error boundary
  // Add global styles
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
