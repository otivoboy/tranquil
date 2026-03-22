import type { Metadata } from "next";
import { Alegreya } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/toaster";
import { Preloader } from "@/components/layout/preloader";
import { WhatsAppFloat } from "@/components/shared/whatsapp-float";

const alegreya = Alegreya({
  subsets: ["latin"],
  variable: "--font-alegreya",
});

export const metadata: Metadata = {
  title: "Tranquil Yoga Kenya",
  description:
    "Transform your practice with expert-led classes, flexible schedules, and a supportive community. Join us for mindful movement and wellness.",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          alegreya.variable
        )}
      >
        <Preloader />
        <div id="content">
          {children}
        </div>
        <WhatsAppFloat />
        <Toaster />
      </body>
    </html>
  );
}
