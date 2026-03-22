"use client";

import Link from "next/link";
import { navLinks } from "@/lib/data";
import { SocialIcons } from "@/components/shared/icons";

export function Footer() {
  return (
    <footer className="border-t py-12 px-6 md:px-12">
      <div className="w-full">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">Tranquil Yoga Kenya</h3>
            <p className="text-muted-foreground text-sm">
              Mindful movement for every body. In-studio and online classes.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
               <li><a href="/optimizer" className="text-muted-foreground hover:text-primary transition-colors">Optimizer</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>TRM , Mall</li>
              <li>Nairobi</li>
              <li>+254 729 824 368</li>
              <li>tranquilyogakenya@gmail.com</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4">Follow</h3>
            <SocialIcons />
          </div>
        </div>

        <div className="pt-8 border-t text-center text-muted-foreground text-sm space-y-2">
           <p>
            <Link href="/terms" className="hover:text-primary transition-colors">
                Terms & Conditions
            </Link>
          </p>
          <p>
            © {new Date().getFullYear()} Tranquil Yoga Kenya — All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
