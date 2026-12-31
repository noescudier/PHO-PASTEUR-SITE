import React, { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menu';

interface NavbarProps {
  onOpenReservation: () => void;
  onOpenMenu: () => void;
}

const NAV_LINKS = [
  { href: '#la-carte', label: 'LA CARTE' },
  { href: '#esprit', label: "L'ESPRIT" },
  { href: '#infos', label: 'INFOS & ACCÈS' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenReservation, onOpenMenu }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileOpen(false);
    if (href === '#la-carte') {
      e.preventDefault();
      onOpenMenu();
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080606]/95 border-b border-[#F4ECE1]/10 py-2.5 sm:py-3 shadow-[0_14px_38px_rgba(0,0,0,0.65)]'
          : 'bg-gradient-to-b from-[#080606]/92 via-[#080606]/50 to-transparent py-3 sm:py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-8">
        {/* Minimalist Typographic Brand Wordmark */}
        <a
          href="#accueil"
          className="group flex min-w-0 shrink-0 items-center gap-2 text-[#F4ECE1] transition-opacity hover:opacity-90 sm:gap-2.5"
        >
          <span
            className="h-2 w-2 shrink-0 rounded-full bg-[#B81D24] shadow-[0_0_12px_rgba(184,29,36,0.9)]"
            aria-hidden="true"
          />
          <span className="whitespace-nowrap font-serif text-base font-bold tracking-[0.12em] uppercase sm:text-xl sm:tracking-[0.14em]">
            PHÓ PASTEUR
          </span>
        </a>

        {/* Centered Dark Glassmorphic Pill Navigation (solid translucent without backdrop-blur for WebGL safety) */}
        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-1 rounded-full border border-[#F4ECE1]/12 bg-[#140B0B]/92 p-1.5 shadow-[0_10px_32px_rgba(0,0,0,0.45)]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#CFC6BC] transition-all duration-200 hover:bg-[#9E1B20]/25 hover:text-[#F4ECE1]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenReservation}
            className="cursor-pointer rounded-full border border-[#F4ECE1]/18 bg-[#9E1B20] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F4ECE1] shadow-[0_10px_28px_-6px_rgba(184,29,36,0.68)] transition-all duration-200 hover:bg-[#B81D24] hover:shadow-[0_14px_34px_-6px_rgba(184,29,36,0.85)]"
          >
            RÉSERVER
          </button>
        </div>

        {/* Mobile Menu Trigger (Compact, zero overlap, >=44px touch targets) */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onOpenReservation}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-[#F4ECE1]/18 bg-[#9E1B20] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#F4ECE1] shadow-[0_8px_22px_-6px_rgba(184,29,36,0.7)]"
          >
            RÉSERVER
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F4ECE1]/15 bg-[#140B0B]/92 text-[#F4ECE1]"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#F4ECE1]/10 bg-[#0B0606] px-5 py-5 shadow-2xl lg:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Navigation mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="flex min-h-[44px] items-center rounded-xl border border-transparent px-4 py-2.5 text-xs font-semibold tracking-[0.18em] text-[#F4ECE1] transition-colors hover:border-[#9E1B20]/35 hover:bg-[#170B0B]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#F4ECE1]/10 pt-4">
            <a
              href={RESTAURANT_INFO.phoneHref}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#F4ECE1]/15 bg-[#150B0B] px-4 py-2.5 text-xs font-semibold tracking-[0.1em] text-[#F4ECE1]"
            >
              <Phone className="h-4 w-4 text-[#C89B4B]" />
              {RESTAURANT_INFO.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenReservation();
              }}
              className="min-h-[44px] w-full cursor-pointer rounded-full bg-[#9E1B20] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#F4ECE1]"
            >
              Réserver une table
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
