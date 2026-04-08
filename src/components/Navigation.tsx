"use client";

import { useState } from "react";
import LogoMark from "./LogoMark";

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-sp-navy/90 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <LogoMark />
          <span className="font-serif font-semibold text-sm tracking-[0.08em] text-white group-hover:text-sp-gold transition-colors duration-300 leading-tight">
            THE PERFECT
            <br />
            SWING PATH BOARD
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#board" className="nav-link text-sm font-medium text-white/50 hover:text-white transition-colors">
            The Board
          </a>
          <a href="#how-it-works" className="nav-link text-sm font-medium text-white/50 hover:text-white transition-colors">
            How It Works
          </a>
          <a href="#science" className="nav-link text-sm font-medium text-white/50 hover:text-white transition-colors">
            The Science
          </a>
          <a href="#pros" className="nav-link text-sm font-medium text-white/50 hover:text-white transition-colors">
            The Pros
          </a>
          <a href="#" className="btn-primary px-6 py-2 rounded-full text-sm font-semibold tracking-wide">
            Shop &mdash; $49.99
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen((o) => !o)}
          className="md:hidden text-white/70 hover:text-white"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="flex flex-col md:hidden bg-sp-navy/95 backdrop-blur-xl border-t border-white/5 px-6 py-4 gap-4">
          <a href="#board" onClick={closeMenu} className="text-sm font-medium text-white/60 hover:text-white py-2">
            The Board
          </a>
          <a href="#how-it-works" onClick={closeMenu} className="text-sm font-medium text-white/60 hover:text-white py-2">
            How It Works
          </a>
          <a href="#science" onClick={closeMenu} className="text-sm font-medium text-white/60 hover:text-white py-2">
            The Science
          </a>
          <a href="#pros" onClick={closeMenu} className="text-sm font-medium text-white/60 hover:text-white py-2">
            The Pros
          </a>
          <a
            href="#"
            onClick={closeMenu}
            className="btn-primary text-center px-6 py-3 rounded-full text-sm font-semibold tracking-wide mt-2"
          >
            Shop &mdash; $49.99
          </a>
        </div>
      )}
    </nav>
  );
}
