"use client";

import React, { useEffect, useRef, useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

export function WhatsAppFloat() {
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState(false);
  const btnRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(false);

  useEffect(() => {
    // Hide button while preloader is active (approx 3 seconds)
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 3200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Only bounce on desktop
    if (!isVisible || isMobile) return;

    const btn = btnRef.current;
    const shadow = shadowRef.current;
    if (!btn || !shadow) return;

    let y = 0;
    let vy = 0;
    const gravity = 0.9;
    const damping = 0.65;
    const initialVelocity = -15; // bounce height
    const resetDelay = 800;
    const maxHeight = -120;
    let animationFrameId: number;

    function bounce() {
      if (isHoveredRef.current) {
        // Stay calm at the bottom when hovered
        y = 0;
        vy = 0;
      } else {
        vy += gravity;
        y += vy;

        if (y < maxHeight) {
          y = maxHeight;
          vy = 0;
        }

        if (y > 0) {
          y = 0;
          vy = -vy * damping;

          if (Math.abs(vy) < 2) {
            setTimeout(() => {
              // Only reset if still not hovered
              if (!isHoveredRef.current) {
                vy = initialVelocity;
              }
            }, resetDelay);
          }
        }
      }

      // Apply bounce transform
      if (btn) btn.style.transform = `translateY(${y}px)`;

      // Shadow stays under logo
      const scale = 1 - Math.min(0.3, -y / 400);
      const opacity = 0.3 + Math.max(0, y / 150);
      if (shadow) {
        shadow.style.transform = `translateX(-50%) scale(${scale})`;
        shadow.style.opacity = opacity.toString();
      }

      animationFrameId = requestAnimationFrame(bounce);
    }

    vy = initialVelocity;
    bounce();

    return () => cancelAnimationFrame(animationFrameId);
  }, [isVisible, isMobile]);

  const handleClick = () => {
    const message = encodeURIComponent("Namaste! I just visited your website and I'd love to learn more about your yoga classes. Could you help me get started?");
    window.open(
      `https://wa.me/254729824368?text=${message}`,
      "_blank"
    );
  };

  if (!isVisible) return null;

  return (
    <div 
      className={cn(
        "fixed z-[9999] pointer-events-none transition-all duration-500",
        isMobile 
          ? "left-[20px] bottom-[20px] w-[55px] h-[55px]" 
          : "right-[30px] bottom-[30px] w-[70px] h-[70px]"
      )}
      onMouseEnter={() => { isHoveredRef.current = true; }}
      onMouseLeave={() => { isHoveredRef.current = false; }}
    >
      <div 
        ref={btnRef}
        onClick={handleClick}
        className="absolute bottom-0 w-full h-full rounded-full flex items-center justify-center cursor-pointer pointer-events-auto"
        style={{ background: 'transparent' }}
      >
        <svg 
          viewBox="0 0 24 24" 
          className="w-full h-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.3)]"
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            fillRule="evenodd" 
            clipRule="evenodd" 
            d="M12 2C6.477 2 2 6.477 2 12C2 13.71 2.43 15.31 3.19 16.73L2 22L7.33 20.85C8.71 21.58 10.3 22 12 22C17.523 22 22 17.523 22 12C22 6.477 17.523 2 12 2ZM12 20.25C10.53 20.25 9.15 19.88 7.94 19.23L7.63 19.06L4.47 19.74L5.16 16.63L4.97 16.33C4.26 15.19 3.85 13.85 3.85 12.43C3.85 7.93 7.5 4.28 12 4.28C16.5 4.28 20.15 7.93 20.15 12.43C20.15 16.93 16.5 20.58 12 20.58V20.25ZM16.43 14.73C16.21 14.62 15.12 14.08 14.92 14C14.71 13.92 14.56 13.89 14.41 14.12C14.26 14.35 13.82 14.86 13.68 15.01C13.55 15.16 13.41 15.18 13.19 15.07C12.96 14.96 12.23 14.72 11.37 13.95C10.69 13.34 10.23 12.6 10.1 12.38C9.97 12.16 10.09 12.04 10.2 11.93C10.3 11.83 10.42 11.67 10.53 11.55C10.64 11.43 10.68 11.34 10.75 11.19C10.83 11.04 10.79 10.91 10.73 10.79C10.68 10.68 10.24 9.59 10.05 9.15C9.87 8.71 9.68 8.78 9.55 8.78C9.42 8.78 9.27 8.77 9.13 8.77C8.98 8.77 8.74 8.83 8.54 9.05C8.34 9.27 7.78 9.79 7.78 10.84C7.78 11.89 8.54 12.91 8.65 13.06C8.75 13.21 10.16 15.39 12.32 16.32C12.83 16.54 13.23 16.68 13.55 16.78C14.06 16.94 14.53 16.92 14.9 16.86C15.31 16.8 16.16 16.35 16.34 15.83C16.52 15.31 16.52 14.86 16.47 14.77C16.43 14.73 16.43 14.73 16.43 14.73Z" 
            fill="#25D366"
          />
        </svg>
      </div>
      {!isMobile && (
        <div 
          ref={shadowRef}
          className="absolute bottom-[-5px] left-1/2 -translate-x-1/2 w-[45px] h-[8px] bg-black/25 rounded-full blur-[4px] transition-all duration-150 ease-out"
        />
      )}
    </div>
  );
}