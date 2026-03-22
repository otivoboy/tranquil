
"use client";

import { Facebook, Instagram, Twitter, X } from "lucide-react";

export const SocialIcons = () => (
  <div className="flex gap-4">
    <a
      href="https://facebook.com"
      target="_blank"
      rel="noopener noreferrer"
      className="text-muted-foreground hover:text-primary transition-colors"
      aria-label="Facebook"
    >
      <Facebook className="w-6 h-6" />
    </a>
    <a
      href="https://www.instagram.com/tranquil.yoga_kenya/?igsh=MTN6eTdlY250aWpudA%3D%3D"
      target="_blank"
      rel="noopener noreferrer"
      className="text-muted-foreground hover:text-primary transition-colors"
      aria-label="Instagram"
    >
      <Instagram className="w-6 h-6" />
    </a>
    <a
      href="https://x.com"
      target="_blank"
      rel="noopener noreferrer"
      className="text-muted-foreground hover:text-primary transition-colors"
      aria-label="X"
    >
      <svg
        className="w-6 h-6 fill-current"
        viewBox="0 0 1200 1227"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6904H306.615L611.412 515.685L658.88 583.579L1055.08 1150.31H892.476L569.165 687.854V687.828Z" />
      </svg>
    </a>
  </div>
);
