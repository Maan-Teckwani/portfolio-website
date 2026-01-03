import React, { useRef, useState } from "react";
import { cn } from "../../lib/utils";

interface DockItem {
  title: string;
  icon: React.ReactNode;
  href?: string;
  onClick?: () => void;
}

interface FloatingDockProps {
  items: DockItem[];
  className?: string;
  mobileClassName?: string;
}

export function FloatingDock({
  items,
  className,
  mobileClassName,
}: FloatingDockProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isDockHovered, setIsDockHovered] = useState(false);
  const dockRef = useRef<HTMLDivElement>(null);

  const handleClick = (item: DockItem) => {
    if (item.onClick) {
      item.onClick();
    } else if (item.href) {
      window.open(item.href, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div
      ref={dockRef}
      className={cn(
        "fixed bottom-8 left-1/2 -translate-x-1/2 z-50",
        mobileClassName
      )}
    >
      <div
        className={cn(
          "flex items-center justify-center h-16 rounded-2xl",
          "border border-white/20",
          "bg-white/10 backdrop-blur-2xl",
          "shadow-2xl",
          "transition-all duration-500 ease-out",
          isDockHovered ? "px-8 gap-6" : "px-3 gap-2",
          className
        )}
        onMouseEnter={() => setIsDockHovered(true)}
        onMouseLeave={() => {
          setIsDockHovered(false);
          setActiveIndex(null);
        }}
      >
        {items.map((item, idx) => {
          const isActive = activeIndex === idx;
          const scale = isActive ? 1.5 : 1;
          
          // Calculate transform for adjacent items to push them away
          // When icon scales to 1.5x, it grows from 48px to 72px (24px extra)
          // We need to push adjacent icons away to prevent overlap
          let translateX = 0;
          if (activeIndex !== null && !isActive) {
            const distance = Math.abs(idx - activeIndex);
            if (distance === 1) {
              // Adjacent item - push away to accommodate scaled icon
              const direction = idx < activeIndex ? -1 : 1;
              // Push away by the extra space needed (12px per side)
              translateX = direction * 14;
            }
          }
          
          return (
            <div
              key={idx}
              className={cn(
                "relative flex items-center justify-center",
                "transition-all duration-500 ease-out",
                "origin-center"
              )}
              style={{
                transform: `scale(${scale}) translateX(${translateX}px)`,
              }}
              onMouseEnter={() => setActiveIndex(idx)}
              onMouseLeave={() => setActiveIndex(null)}
              onClick={() => handleClick(item)}
            >
              <div
                className={cn(
                  "relative flex items-center justify-center",
                  "w-12 h-12 rounded-xl",
                  "bg-white/20 backdrop-blur-sm",
                  "border border-white/30",
                  "shadow-lg",
                  "cursor-pointer",
                  "transition-all duration-300",
                  "hover:bg-white/30",
                  "active:scale-95"
                )}
              >
                <div className="w-6 h-6 flex items-center justify-center text-white">
                  {item.icon}
                </div>
              </div>
              <div
                className={cn(
                  "absolute -top-10 left-1/2 -translate-x-1/2",
                  "px-2.5 py-1.5 rounded-lg",
                  "bg-gray-900/95 text-white text-xs font-medium whitespace-nowrap",
                  "shadow-lg",
                  "pointer-events-none",
                  "transition-all duration-200",
                  isActive
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-2 pointer-events-none"
                )}
              >
                {item.title}
                <div className="absolute left-1/2 -translate-x-1/2 -bottom-1 w-2 h-2 bg-gray-900/95 rotate-45"></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

