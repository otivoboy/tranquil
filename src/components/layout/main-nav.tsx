"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";

export function MainNav({ className }: { className?: string }) {
  const pathname = usePathname();

  return (
    <nav className={cn("hidden lg:flex items-center gap-8", className)}>
      {navLinks.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "text-muted-foreground hover:text-primary transition-colors font-semibold relative",
              isActive && "text-primary"
            )}
          >
            {link.label}
            {isActive && (
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-primary rounded-full"></span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
