import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "glisse/styles.css";
import { Providers } from "./providers";
import { Backdrop } from "@/components/Backdrop";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lalli Diaries",
  description: "A personal collection of thoughts and memories.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="h-dvh overflow-hidden bg-[#171714] text-[#eae5da]">
        <Providers>
          <div className="h-full min-h-0 w-full overflow-hidden">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
