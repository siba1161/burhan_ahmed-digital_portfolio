import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Using Inter for a clean corporate look like reference
import "./globals.css";
import Header from "./components/Header";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Developer Portfolio | Full Stack Engineer",
  description: "Portfolio of a Senior Full Stack Web Developer specializing in Next.js and Modern UI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-gray-50 text-gray-900 antialiased`}>
        <Header />
        {children}
        <footer className="bg-white py-12 text-center text-sm text-gray-500 border-t border-gray-100">
          <p>&copy; {new Date().getFullYear()} Developer Portfolio. Built with Next.js & Tailwind.</p>
        </footer>
      </body>
    </html>
  );
}
