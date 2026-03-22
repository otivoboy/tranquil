"use client";

import { useEffect } from 'react';
import Image from 'next/image';

export function Preloader() {
  useEffect(() => {
    const preloader = document.getElementById("preloader");
    const content = document.getElementById("content");
    
    document.body.classList.add("preloading");

    if (preloader && content) {
        const timer = setTimeout(() => {
            preloader.classList.add("fade-out");
            
            const contentTimer = setTimeout(() => {
                if (content) {
                    content.style.opacity = '1';
                }
                document.body.classList.remove("preloading");
            }, 800);

            return () => clearTimeout(contentTimer);
        }, 2500);

        return () => clearTimeout(timer);
    } else {
        document.body.classList.remove("preloading");
    }
  }, []);

  return (
    <div id="preloader">
      <div className="logo-bounce w-20 h-20 md:w-24 md:h-24 relative">
          <Image src="/logo.png" alt="Logo" fill className="rounded-2xl" />
      </div>
      <div className="loader-text mt-6">
        Breathe in calm, breathe out tension.<br />
        Your experience is aligning... <span>Namaste</span> 🌿
      </div>
      <div className="progress-bar"></div>
    </div>
  );
}
