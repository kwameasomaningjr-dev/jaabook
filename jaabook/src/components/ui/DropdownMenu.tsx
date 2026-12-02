"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";

export interface DropdownMenuItem {
  label: string;
  href?: string;
  description?: string;
  badge?: string;
  active?: boolean;
  onClick?: () => void;
}

interface DropdownMenuProps {
  label: string;
  items: DropdownMenuItem[];
  isActive?: boolean;
  align?: "left" | "right";
  openOnHover?: boolean;
  triggerClassName?: string;
}

export function DropdownMenu({
  label,
  items,
  isActive = false,
  align = "left",
  openOnHover = true,
  triggerClassName = "",
}: DropdownMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuId = useId();

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  useEffect(() => {
    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      clearCloseTimer();
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleMouseEnter = () => {
    if (!openOnHover) return;
    clearCloseTimer();
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    if (!openOnHover) return;
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 120);
  };

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-controls={menuId}
        className={`inline-flex items-center gap-1 py-1 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest rounded-sm ${
          isActive || isOpen
            ? "text-forest font-semibold"
            : "text-ink/80 hover:text-forest"
        } ${triggerClassName}`}
      >
        <span>{label}</span>
        <svg
          className={`w-3.5 h-3.5 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-forest" : ""
          }`}
          width={14}
          height={14}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <div
        id={menuId}
        role="menu"
        aria-label={`${label} menu`}
        className={`absolute top-full pt-2.5 z-50 min-w-[230px] transition-all duration-200 origin-top ${
          align === "right" ? "right-0" : "left-0"
        } ${
          isOpen
            ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
            : "opacity-0 scale-95 -translate-y-1.5 pointer-events-none"
        }`}
      >
        <div className="rounded-2xl bg-cream-light/95 backdrop-blur-xl border border-border shadow-xl p-1.5">
          {items.map((item) => {
            const content = (
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-medium text-ink group-hover/item:text-forest transition-colors">
                    {item.label}
                  </div>
                  {item.description && (
                    <div className="text-[11px] text-muted leading-snug mt-0.5">
                      {item.description}
                    </div>
                  )}
                </div>
                {item.badge && (
                  <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-cream-dark text-ink">
                    {item.badge}
                  </span>
                )}
              </div>
            );

            const itemClass = `group/item block w-full text-left px-3 py-2.5 rounded-xl transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
              item.active ? "bg-cream-dark/80" : "hover:bg-cream-dark/65"
            }`;

            if (item.href) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  role="menuitem"
                  tabIndex={isOpen ? 0 : -1}
                  onClick={() => setIsOpen(false)}
                  className={itemClass}
                >
                  {content}
                </Link>
              );
            }

            return (
              <button
                key={item.label}
                type="button"
                role="menuitem"
                tabIndex={isOpen ? 0 : -1}
                onClick={() => {
                  item.onClick?.();
                  setIsOpen(false);
                }}
                className={itemClass}
              >
                {content}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
