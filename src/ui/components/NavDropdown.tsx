"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

type NavDropdownLink = {
  href: string;
  label: string;
};

type NavDropdownProps = {
  label: string;
  links: NavDropdownLink[];
  onNavigate: () => void;
};

export default function NavDropdown({ label, links, onNavigate }: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLLIElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleNavigate = () => {
    setOpen(false);
    onNavigate();
  };

  return (
    <li ref={containerRef} className={`navbar__item navbar__item--dropdown${open ? " navbar__item--open" : ""}`}>
      <button
        ref={triggerRef}
        type="button"
        className="navbar__link navbar__trigger"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((value) => !value)}
      >
        {label}
        <ChevronDown aria-hidden="true" size={16} className="navbar__trigger-icon" />
      </button>

      {open ? (
        <ul id={menuId} className="navbar__submenu">
          {links.map((link) => (
            <li key={link.href} className="navbar__submenu-item">
              <Link href={link.href} className="navbar__sublink" onClick={handleNavigate}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}
