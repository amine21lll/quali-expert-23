"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone, ArrowRight } from "lucide-react";
import { NAV_LINKS, CONTACT, COMPANY } from "@/lib/constants";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <nav
      role="navigation"
      aria-label="Navigation principale"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-2xl shadow-nav py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="#accueil" className="flex items-center gap-2.5 group">
            <Image
              src={COMPANY.logoUrl}
              alt={`${COMPANY.name} Logo`}
              width={180}
              height={60}
              className="object-contain"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`px-4 py-2 text-sm font-medium rounded-button transition-all duration-200 ${
                  scrolled
                    ? "text-text-secondary hover:text-navy hover:bg-surface-subtle"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop Right */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={CONTACT.phoneTel}
              className={`flex items-center gap-2 text-sm font-semibold transition-colors ${
                scrolled ? "text-navy" : "text-white"
              }`}
              aria-label={`Appeler ${CONTACT.phone}`}
            >
              <Phone size={15} />
              {CONTACT.phone}
            </a>
            <a href="#contact" className="btn-primary text-sm">
              Demander un diagnostic
              <ArrowRight size={16} />
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            className={`lg:hidden p-2 rounded-button transition-colors ${
              scrolled ? "hover:bg-surface-subtle text-navy" : "hover:bg-white/10 text-white"
            }`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile slide-in panel */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white z-50 lg:hidden
          transform transition-transform duration-300 ease-out shadow-2xl
          ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <Image
            src={COMPANY.logoUrl}
            alt={`${COMPANY.name} Logo`}
            width={140}
            height={40}
            className="object-contain"
          />
          <button
            onClick={() => setMenuOpen(false)}
            className="p-2 hover:bg-surface-subtle rounded-button"
            aria-label="Fermer le menu"
          >
            <X size={20} className="text-text-secondary" />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-2">
          {/* Phone first on mobile */}
          <a
            href={CONTACT.phoneTel}
            className="flex items-center gap-3 px-4 py-3 text-navy font-semibold text-sm bg-surface-subtle rounded-button"
            onClick={() => setMenuOpen(false)}
          >
            <Phone size={16} className="text-emerald" />
            {CONTACT.phone}
          </a>

          <div className="h-px bg-gray-100 my-2" />

          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-4 py-3 text-sm font-medium text-text-secondary hover:text-navy hover:bg-surface-subtle rounded-button transition-all"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}

          <div className="h-px bg-gray-100 my-2" />

          <a
            href="#contact"
            className="btn-primary w-full justify-center text-sm"
            onClick={() => setMenuOpen(false)}
          >
            Demander un diagnostic
            <ArrowRight size={16} />
          </a>

          {/* WhatsApp at bottom of mobile menu */}
          <a
            href={CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-4 py-3 bg-[#25D366] text-white font-semibold text-sm rounded-button mt-2"
            onClick={() => setMenuOpen(false)}
          >
            <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Discuter sur WhatsApp
          </a>
        </div>
      </div>
    </nav>
  );
}
