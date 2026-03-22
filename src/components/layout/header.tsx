"use client";

import { useState, useEffect } from "react";
import { Logo } from "@/components/layout/logo";
import { MainNav } from "@/components/layout/main-nav";
import { MobileNav } from "@/components/layout/mobile-nav";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/80 backdrop-blur-sm border-b"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="w-full px-6 md:px-12">
        <div className="flex items-center justify-between h-20">
          <Logo />
          <MainNav />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
