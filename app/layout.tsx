import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "What Distance Runner Are You?",
  description: "Take this personality quiz to discover which type of distance runner matches your lifestyle.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${nunito.className} h-full`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
