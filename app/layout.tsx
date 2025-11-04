import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "React Ladies 2025 - Full-stack AI Agents Workshop",
  description: "Building CineMatch AI - Your Movie & TV Assistant with React & Vercel AI SDK",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
