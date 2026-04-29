import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

import { Background3D } from "@/components/ui/background-3d";

export const metadata: Metadata = {
  title: "SkillSight | Market Analytics Dashboard",
  description: "Advanced job market analytics and skill extraction powered by AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${outfit.variable} h-full antialiased dark`}
      style={{ colorScheme: 'dark' }}
    >
      <body className="min-h-full flex flex-col bg-neutral-950 text-white selection:bg-indigo-500/30">
        <Background3D />
        {children}
        <Toaster theme="dark" position="bottom-right" />
      </body>
    </html>
  );
}
