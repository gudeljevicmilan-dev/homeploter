import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AppStateProvider } from "@/context/AppStateContext";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: "Resident portal — construction & documentation",
  description:
    "Post-sale transparency for apartment buyers during construction.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} min-h-screen font-sans antialiased`}>
        <AppStateProvider>{children}</AppStateProvider>
      </body>
    </html>
  );
}
