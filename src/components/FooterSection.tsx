import React, { useEffect, useState } from 'react';
import {
  CalendarCheck,
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  ShoppingBag,
} from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menu';
import { getParisOpeningStatus, WEEKLY_SCHEDULE } from '../utils/hours';

interface FooterSectionProps {
  onOpenReservation: () => void;
  onOpenLegal: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({
  onOpenReservation,
  onOpenLegal,
}) => {
  const [openingStatus, setOpeningStatus] = useState(() => getParisOpeningStatus());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setOpeningStatus(getParisOpeningStatus());
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <footer
      id="infos"
      className="relative overflow-hidden border-t border-[#F4ECE1]/10 bg-[#080606] pt-20 pb-12 sm:pt-28"
    >
      {/* Subtle Crimson Bottom Radial Glow */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px]"
        style={{
          background:
            'radial-gradient(ellipse 75% 65% at 50% 100%, rgba(78, 12, 16, 0.45) 0%, rgba(8, 6, 6, 0) 75%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        {/* Top Row: Heading & Live Paris Opening Status */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#F4ECE1]/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D8343B]">
              Infos Pratiques & Accès
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#F4ECE1] sm:text-5xl">
              Comment venir chez Phó Pasteur
            </h2>
          </div>

          {/* Live Opening Status Badge */}
          <div
            data-testid="live-opening-status"
            className="inline-flex items-center gap-3.5 self-start rounded-2xl border border-[#F4ECE1]/12 bg-[#130A0B] px-5 py-3.5 lg:self-auto"
          >
            <span
              className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                openingStatus.isOpen
                  ? 'bg-[#4ADE80] shadow-[0_0_12px_rgba(74,222,128,0.8)]'
                  : 'bg-[#C89B4B]'
              }`}
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F4ECE1]">
                {openingStatus.statusLabel}
              </p>
              <p className="editorial-body mt-0.5 text-xs text-[#CFC6BC]">{openingStatus.detailLabel}</p>
            </div>
          </div>
        </div>

        {/* Mobile Quick Actions Bar: Direct 1-tap Call & Directions */}
        <div
          data-testid="mobile-quick-actions"
          className="mt-6 grid grid-cols-2 gap-3 md:hidden"
        >
          <a
            href={RESTAURANT_INFO.phoneHref}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#9E1B20] px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#F4ECE1] shadow-[0_12px_28px_-8px_rgba(184,29,36,0.75)] transition-colors hover:bg-[#B81D24]"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Appeler</span>
          </a>

          <a
            href={RESTAURANT_INFO.links.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#C89B4B]/45 bg-[#140B0C] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4ECE1] transition-colors hover:border-[#C89B4B]"
          >
            <Navigation className="h-4 w-4 shrink-0 text-[#C89B4B]" aria-hidden="true" />
            <span>Itinéraire</span>
          </a>
        </div>

        {/* Main 3-Column Info Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-12 sm:gap-8 lg:grid-cols-12">
          {/* Column 1: Address & Direct Contact */}
          <div className="rounded-3xl border border-[#F4ECE1]/10 bg-[#120A0B] p-6 sm:p-8 lg:col-span-4">
            <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#C89B4B]">
              <MapPin className="h-4 w-4" />
              <span>Adresse & Contact</span>
            </div>

            <p className="mt-5 font-serif text-2xl font-bold text-[#F4ECE1]">
              {RESTAURANT_INFO.name}
            </p>
            <p className="editorial-body mt-2 text-sm text-[#CFC6BC]">
              {RESTAURANT_INFO.addressLine1}
              <br />
              {RESTAURANT_INFO.addressLine2}
            </p>
            <p className="mt-2 text-xs font-medium text-[#C89B4B]">
              {RESTAURANT_INFO.accessibility}
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-[#9E1B20] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#F4ECE1] shadow-[0_12px_28px_-8px_rgba(184,29,36,0.75)] transition-colors hover:bg-[#B81D24]"
              >
                <Phone className="h-4 w-4" />
                <span>Appeler {RESTAURANT_INFO.phoneDisplay}</span>
              </a>

              <a
                href={RESTAURANT_INFO.links.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border border-[#F4ECE1]/16 bg-[#0B0606] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4ECE1] transition-colors hover:border-[#C89B4B]"
              >
                <Navigation className="h-4 w-4 text-[#C89B4B]" />
                <span>Itinéraire Google Maps</span>
              </a>
            </div>
          </div>

          {/* Column 2: Weekly Opening Hours */}
          <div className="rounded-3xl border border-[#F4ECE1]/10 bg-[#120A0B] p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#C89B4B]">
              <Clock className="h-4 w-4" />
              <span>Horaires d’ouverture</span>
            </div>

            <dl className="mt-5 divide-y divide-[#F4ECE1]/8 text-sm">
              {WEEKLY_SCHEDULE.map((entry) => {
                const isToday = entry.dayIndex === openingStatus.currentDayIndex;
                return (
                  <div
                    key={entry.name}
                    className={`flex items-center justify-between gap-4 py-2.5 ${
                      isToday ? 'text-[#F4ECE1]' : 'text-[#CFC6BC]'
                    }`}
                  >
                    <dt className="flex items-center gap-2 font-medium">
                      {isToday && (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[#D8343B]"
                          aria-label="Aujourd’hui"
                        />
                      )}
                      <span>{entry.name}</span>
                    </dt>
                    <dd
                      className={`text-right text-xs sm:text-sm ${
                        entry.closed
                          ? 'font-semibold text-[#D8343B]'
                          : isToday
                            ? 'font-semibold text-[#C89B4B]'
                            : 'text-[#CFC6BC]'
                      }`}
                    >
                      {entry.displayHours}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>

          {/* Column 3: Reservations & Delivery Links */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#F4ECE1]/10 bg-[#120A0B] p-6 sm:p-8 lg:col-span-3">
            <div>
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#C89B4B]">
                <ShoppingBag className="h-4 w-4" />
                <span>Réserver & Commander</span>
              </div>

              <p className="editorial-body mt-4 text-xs text-[#CFC6BC]">
                Sur place, en terrasse ou en livraison à Neuilly-sur-Marne et ses environs.
              </p>

              <div className="mt-6 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={onOpenReservation}
                  className="flex w-full cursor-pointer items-center justify-between rounded-2xl border border-[#9E1B20]/60 bg-[#9E1B20]/20 px-4 py-3 text-xs font-semibold text-[#F4ECE1] transition-colors hover:bg-[#9E1B20]/35"
                >
                  <span className="inline-flex items-center gap-2">
                    <CalendarCheck className="h-4 w-4 text-[#C89B4B]" />
                    Réserver une table
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#CFC6BC]" />
                </button>

                <a
                  href={RESTAURANT_INFO.links.thefork}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-[#F4ECE1]/12 bg-[#0B0606] px-4 py-3 text-xs font-semibold text-[#F4ECE1] transition-colors hover:border-[#C89B4B]/65"
                >
                  <span>TheFork</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#C89B4B]" />
                </a>

                <a
                  href={RESTAURANT_INFO.links.ubereats}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-[#F4ECE1]/12 bg-[#0B0606] px-4 py-3 text-xs font-semibold text-[#F4ECE1] transition-colors hover:border-[#C89B4B]/65"
                >
                  <span>Uber Eats</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#C89B4B]" />
                </a>

                <a
                  href={RESTAURANT_INFO.links.deliveroo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-[#F4ECE1]/12 bg-[#0B0606] px-4 py-3 text-xs font-semibold text-[#F4ECE1] transition-colors hover:border-[#C89B4B]/65"
                >
                  <span>Deliveroo</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#C89B4B]" />
                </a>
              </div>
            </div>

            <p className="mt-6 font-serif italic text-xs text-[#C89B4B]/80" lang="vi">
              Hương vị gia truyền · Phở truyền thống
            </p>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#F4ECE1]/10 pt-8 text-xs text-[#CFC6BC]/80 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {RESTAURANT_INFO.name} — {RESTAURANT_INFO.fullAddress}
          </p>

          <button
            type="button"
            onClick={onOpenLegal}
            className="cursor-pointer font-medium text-[#CFC6BC] underline decoration-[#F4ECE1]/25 underline-offset-4 transition-colors hover:text-[#F4ECE1] hover:decoration-[#C89B4B]"
          >
            Mentions légales
          </button>
        </div>
      </div>
    </footer>
  );
};
