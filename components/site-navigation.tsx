"use client";

import { type ReactNode, useEffect, useRef } from "react";
import type { PrimaryNavItem } from "@/content/site";

export function Navigation({ children, className }: { children: ReactNode; className: string }) {
  const navigation = useRef<HTMLElement>(null);

  useEffect(() => {
    const close = (event: PointerEvent | KeyboardEvent | FocusEvent) => {
      const nav = navigation.current;
      if (!nav) return;
      const escape = event instanceof KeyboardEvent && event.key === "Escape";
      if (!escape && event instanceof KeyboardEvent) return;

      nav.querySelectorAll<HTMLDetailsElement>("details[open]").forEach((menu) => {
        if (!escape && menu.contains(event.target as Node)) return;
        if (escape && menu.contains(document.activeElement)) {
          menu.querySelector("summary")?.focus();
        }
        menu.open = false;
      });
    };
    document.addEventListener("focusin", close);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("focusin", close);
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);

  return <nav className={className} aria-label="Main navigation" ref={navigation}>{children}</nav>;
}

export function SiteNavigation({ items }: { items: readonly PrimaryNavItem[] }) {
  return (
    <Navigation className="primary-nav">
      {items.map((item) => item.children ? (
        <details className="nav-domain" name="site-domains" key={item.href}>
          <summary>{item.label}<span aria-hidden="true">⌄</span></summary>
          <div className="nav-domain__links">
            {item.children.map((child) => (
              <a href={child.href} key={child.href}>{child.label}</a>
            ))}
          </div>
        </details>
      ) : (
        <a key={item.href} href={item.href}>{item.label}</a>
      ))}
    </Navigation>
  );
}
