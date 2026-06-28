"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, Menu, X } from "lucide-react";

const navItems = [
  { href: "#services", label: "Services", description: "Advisory capabilities" },
  { href: "#philosophy", label: "Philosophy", description: "How KOC360 evaluates value" },
  { href: "#approach", label: "Approach", description: "The engagement framework" },
  { href: "#founder", label: "Founder", description: "Kunle Olabode" },
];

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  function closeMenu() {
    setIsOpen(false);
  }

  const drawer =
    typeof document !== "undefined" && isOpen
      ? createPortal(
          <>
            <button
              className="mobileNavBackdrop"
              type="button"
              aria-label="Close navigation menu"
              onClick={closeMenu}
            />
            <aside
              className="mobileNavPanel"
              id="mobile-navigation-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              <div className="mobileNavPanelHeader">
                <div>
                  <strong>KOC360</strong>
                  <span>Capital Strategy</span>
                </div>
                <button
                  ref={closeButtonRef}
                  className="mobileNavClose"
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={closeMenu}
                >
                  <X size={22} aria-hidden="true" />
                </button>
              </div>

              <nav className="mobileNavLinks" aria-label="Mobile navigation links">
                {navItems.map((item) => (
                  <a key={item.href} href={item.href} onClick={closeMenu}>
                    <span>{item.label}</span>
                    <small>{item.description}</small>
                  </a>
                ))}
              </nav>

              <a className="mobileNavConsult" href="#contact" onClick={closeMenu}>
                Start a Conversation
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </aside>
          </>,
          document.body,
        )
      : null;

  return (
    <div className="mobileNav">
      <button
        className="mobileNavToggle"
        type="button"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-panel"
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
      </button>
      {drawer}
    </div>
  );
}
