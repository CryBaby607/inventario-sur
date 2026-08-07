"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Tags,
  Menu,
  X,
  Warehouse,
} from "lucide-react";

const links = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Productos", href: "/products", icon: Package },
  { name: "Categorías", href: "/categories", icon: Tags },
];

export function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Swipe gesture states
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const touchStartX = useRef(0);
  const touchCurrentX = useRef(0);

  // Close on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Close on Escape
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      // Prevent iOS bounce effect when drawer is open
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
    } else {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
    };
  }, [mobileOpen]);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
    setDragX(0);
  }, []);

  // Touch Handlers for swipe-to-close
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchCurrentX.current = e.touches[0].clientX;
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    touchCurrentX.current = e.touches[0].clientX;
    const deltaX = touchCurrentX.current - touchStartX.current;
    
    // Only allow swiping to the left (negative deltaX)
    if (deltaX < 0) {
      // Add slight resistance
      setDragX(deltaX * 0.8);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    // If swiped left by more than 60px, close the drawer
    if (dragX < -60) {
      closeMobile();
    } else {
      // Otherwise snap back
      setDragX(0);
    }
  };

  const navContent = (
    <>
      {/* Logo */}
      <div className="px-6 pt-8 pb-6 border-b border-border-subtle">
        <Link href="/" className="flex items-center gap-3.5 no-underline">
          <div className="w-[36px] h-[36px] rounded-lg flex items-center justify-center bg-surface-deepest border border-border-accent shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_2px_8px_rgba(229,183,69,0.15)]">
            <Warehouse size={18} className="text-accent" strokeWidth={2} />
          </div>
          <div className="flex flex-col gap-0.5">
            <h1 className="font-serif text-[1.1rem] text-text-primary leading-none m-0">
              Inventario Sur
            </h1>
            <span className="font-mono text-[0.65rem] text-text-muted tracking-[0.06em] uppercase">
              Campus Central
            </span>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 px-4">
        <div className="flex flex-col gap-1.5">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMobile}
                className={`
                  nav-item relative flex items-center gap-3.5 py-[0.7rem] px-4 rounded-lg 
                  no-underline text-[13px] transition-all duration-150 ease-[var(--ease-snappy)]
                  tap-highlight-transparent
                  ${isActive 
                    ? "font-medium text-text-primary bg-gradient-to-r from-white/10 to-transparent border border-white/5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]" 
                    : "font-normal text-text-secondary hover:bg-white/5 border border-transparent hover:border-white/5"}
                `}
              >
                <Icon 
                  size={16} 
                  strokeWidth={isActive ? 2.5 : 2} 
                  className={isActive ? "text-accent" : "text-text-muted"}
                />
                <span className="tracking-[0.01em]">{link.name}</span>
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-4 rounded-r-full bg-accent shadow-[0_0_8px_rgba(229,183,69,0.5)]" />
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="py-5 px-6 border-t border-border-subtle flex items-center justify-between">
        <span className="font-mono text-[0.65rem] text-text-muted tracking-[0.04em]">
          v1.0.0
        </span>
        <span className="font-mono text-[0.65rem] text-accent tracking-[0.04em] bg-accent/10 py-1 px-2 rounded-md border border-accent/20">
          SQLite
        </span>
      </div>
    </>
  );

  return (
    <>
      {/* ═══ Desktop Sidebar ═══ */}
      <aside
        className="hidden md:flex fixed top-0 left-0 bottom-0 w-[var(--spacing-sidebar)] flex-col z-40 overflow-y-auto border-r border-border-subtle bg-surface-base/80 backdrop-blur-[24px] saturate-150"
      >
        {navContent}
      </aside>

      {/* ═══ Mobile Top Bar ═══ */}
      <header
        className="md:hidden fixed top-0 left-0 right-0 h-[60px] z-40 flex items-center px-4 gap-3 bg-surface-deepest/90 backdrop-blur-[20px] border-b border-border-subtle shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
      >
        <button
          onClick={() => setMobileOpen(true)}
          aria-label="Abrir menú"
          className="active-scale w-10 h-10 rounded-full bg-transparent border-none text-text-primary flex items-center justify-center cursor-pointer tap-highlight-transparent transition-all duration-150 ease-[var(--ease-snappy)] -ml-2 hover:bg-white/5"
        >
          <Menu size={20} strokeWidth={2.5} />
        </button>

        <div className="flex items-center gap-2.5 flex-1">
          <div className="w-7 h-7 rounded-md bg-surface-deepest border border-border-accent flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_2px_8px_rgba(229,183,69,0.15)]">
            <Warehouse size={14} className="text-accent" strokeWidth={2.5} />
          </div>
          <span className="font-serif text-[1.05rem] text-text-primary leading-none">
            Inventario Sur
          </span>
        </div>
      </header>

      {/* ═══ Mobile Overlay & Drawer ═══ */}
      <div
        className={`
          md:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-[8px] touch-none
          transition-opacity duration-300 ease-[var(--ease-snappy)]
          ${mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
        `}
        onClick={closeMobile}
      >
        {/* Drawer */}
        <aside
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onClick={(e) => e.stopPropagation()}
          className="absolute top-0 left-0 bottom-0 w-[min(320px,85vw)] bg-surface-base border-r border-border-subtle flex flex-col overflow-y-auto"
          style={{
            boxShadow: mobileOpen ? "12px 0 40px rgba(0,0,0,0.8)" : "none",
            transform: `translateX(${mobileOpen ? (isDragging ? dragX : 0) : "calc(-100% - 20px)"})`,
            transition: isDragging ? "none" : "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s ease",
          }}
        >
          {/* Close Handle / Indicator for Native Feel */}
          <div 
            className={`
              absolute top-6 -right-4 w-1 h-12 rounded bg-white/20 
              transition-opacity duration-300 delay-200
              ${mobileOpen ? "opacity-100" : "opacity-0"}
            `} 
          />

          {/* Explicit Close Button for Accessibility */}
          <button
            onClick={closeMobile}
            className="active-scale absolute top-6 right-5 w-8 h-8 rounded-full bg-white/5 border border-white/10 text-text-primary flex items-center justify-center cursor-pointer tap-highlight-transparent transition-transform duration-150 ease-[var(--ease-snappy)]"
            aria-label="Cerrar menú"
          >
            <X size={16} strokeWidth={2.5} />
          </button>

          <div className="pt-2">
            {navContent}
          </div>
        </aside>
      </div>

      {/* ═══ Interaction CSS ═══ */}
      <style>{`
        /* Interaction states for native feel */
        .active-scale:active {
          transform: scale(0.92) !important;
        }
        .nav-item:active {
          transform: scale(0.98);
        }
        .tap-highlight-transparent {
          -webkit-tap-highlight-color: transparent;
        }
      `}</style>
    </>
  );
}
