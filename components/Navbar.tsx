"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "Menu", href: "/menu" },
    { name: "Customizer", href: "/customizer" },
    { name: "The Lab", href: "/lab" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface-container-lowest/80 backdrop-blur-md transition-all duration-300 border-b border-outline-variant/10">
      <div className="flex justify-between items-center px-6 md:px-8 py-4 max-w-7xl mx-auto">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <Image
            alt="Alexandria AI Cafe Logo"
            className="h-10 w-10 object-contain rounded-sm transition-transform duration-300 group-hover:scale-105"
            src="/logo.svg"
            width={40}
            height={40}
          />
          <span className="font-headline text-2xl font-bold tracking-tight text-primary">
            Alexandria AI Cafe
          </span>
        </Link>

        {/* Navigation Links (Desktop) */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-label text-sm uppercase tracking-wider transition-colors duration-300 pb-1 ${
                  isActive
                    ? "text-primary font-bold border-b-2 border-primary"
                    : "text-on-surface-variant font-medium hover:text-primary"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Trailing Action */}
        <div className="hidden md:flex items-center gap-4">
          <button
            aria-label="Search"
            className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
          >
            search
          </button>
          <Link
            href="/customizer"
            className="bg-gradient-to-r from-primary to-primary-container text-on-primary px-6 py-2.5 rounded-sm font-label font-semibold text-sm hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            Order Now
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden material-symbols-outlined text-on-surface-variant text-2xl focus:outline-none cursor-pointer"
        >
          {isOpen ? "close" : "menu"}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="md:hidden bg-surface-container-lowest border-b border-outline-variant/10 px-6 py-4 flex flex-col gap-4 animate-fade-in">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`font-label text-sm uppercase tracking-wider transition-colors duration-300 py-2 block ${
                  isActive
                    ? "text-primary font-bold border-l-4 border-primary pl-2"
                    : "text-on-surface-variant font-medium hover:text-primary"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="h-px bg-outline-variant/10 my-2"></div>
          <Link
            href="/customizer"
            onClick={() => setIsOpen(false)}
            className="bg-gradient-to-r from-primary to-primary-container text-on-primary px-6 py-3 rounded-sm font-label font-semibold text-sm hover:opacity-90 transition-opacity text-center block"
          >
            Order Now
          </Link>
        </div>
      )}
    </nav>
  );
}
