import React, { useEffect } from 'react';
import { CalendarCheck, ExternalLink, MapPin, Phone, ShoppingBag, X } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menu';

interface ModalProps {
  open: boolean;
  onClose: () => void;
}

export const ReservationModal: React.FC<ModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
      onClick={onClose}
    >
      <div
        data-testid="reservation-modal"
        className="relative max-h-[90dvh] w-full max-w-md overflow-y-auto rounded-3xl border border-[#F4ECE1]/15 bg-[#120A0B] p-6 text-[#F4ECE1] shadow-[0_32px_90px_rgba(0,0,0,0.85)] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F4ECE1]/15 bg-[#0A0606] text-[#F4ECE1] transition-colors hover:border-[#C89B4B]"
          aria-label="Fermer la fenêtre de réservation"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D8343B]">
          Réserver & Commander · {RESTAURANT_INFO.name}
        </p>
        <h3
          id="reservation-modal-title"
          className="mt-2 pr-8 font-serif text-2xl font-bold text-[#F4ECE1]"
        >
          Réserver ou commander
        </h3>
        <p className="editorial-body mt-2 text-sm text-[#CFC6BC]">
          Réservez votre table au{' '}
          <strong className="font-semibold text-[#F4ECE1]">{RESTAURANT_INFO.addressLine1}</strong>{' '}
          ou commandez en livraison directement chez nos partenaires.
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <a
            href={RESTAURANT_INFO.links.thefork}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[48px] items-center justify-between gap-3 rounded-2xl bg-[#9E1B20] px-5 py-3.5 text-sm font-semibold text-[#F4ECE1] shadow-[0_12px_28px_-8px_rgba(184,29,36,0.75)] transition-colors hover:bg-[#B81D24]"
          >
            <span className="inline-flex items-center gap-2.5">
              <CalendarCheck className="h-4 w-4 shrink-0 text-[#F4ECE1]" aria-hidden="true" />
              <span>Réserver sur TheFork</span>
            </span>
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>

          <a
            href={RESTAURANT_INFO.links.ubereats}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[48px] items-center justify-between gap-3 rounded-2xl border border-[#F4ECE1]/14 bg-[#0B0606] px-5 py-3.5 text-sm font-semibold text-[#F4ECE1] transition-colors hover:border-[#C89B4B]"
          >
            <span className="inline-flex items-center gap-2.5">
              <ShoppingBag className="h-4 w-4 shrink-0 text-[#C89B4B]" aria-hidden="true" />
              <span>Commander sur Uber Eats</span>
            </span>
            <ExternalLink className="h-4 w-4 shrink-0 text-[#C89B4B]" aria-hidden="true" />
          </a>

          <a
            href={RESTAURANT_INFO.links.deliveroo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[48px] items-center justify-between gap-3 rounded-2xl border border-[#F4ECE1]/14 bg-[#0B0606] px-5 py-3.5 text-sm font-semibold text-[#F4ECE1] transition-colors hover:border-[#C89B4B]"
          >
            <span className="inline-flex items-center gap-2.5">
              <ShoppingBag className="h-4 w-4 shrink-0 text-[#C89B4B]" aria-hidden="true" />
              <span>Commander sur Deliveroo</span>
            </span>
            <ExternalLink className="h-4 w-4 shrink-0 text-[#C89B4B]" aria-hidden="true" />
          </a>

          <a
            href={RESTAURANT_INFO.phoneHref}
            className="flex min-h-[48px] items-center justify-between gap-3 rounded-2xl border border-[#C89B4B]/40 bg-[#150B0C] px-5 py-3.5 text-sm font-semibold text-[#F4ECE1] transition-colors hover:border-[#C89B4B]"
          >
            <span className="inline-flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#C89B4B]" aria-hidden="true" />
              <span>Appeler le {RESTAURANT_INFO.phoneDisplay}</span>
            </span>
          </a>
        </div>

        <div className="mt-6 flex items-center gap-2 border-t border-[#F4ECE1]/10 pt-4 text-xs text-[#CFC6BC]">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C89B4B]" aria-hidden="true" />
          <span>
            {RESTAURANT_INFO.fullAddress} · Fermé le mercredi
          </span>
        </div>
      </div>
    </div>
  );
};

export const LegalModal: React.FC<ModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[86vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#F4ECE1]/15 bg-[#120A0B] p-6 text-[#F4ECE1] shadow-[0_32px_90px_rgba(0,0,0,0.85)] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#F4ECE1]/15 bg-[#0A0606] text-[#F4ECE1] transition-colors hover:border-[#C89B4B]"
          aria-label="Fermer les mentions légales"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C89B4B]">
          Informations réglementaires
        </p>
        <h3 id="legal-modal-title" className="mt-2 font-serif text-2xl font-bold text-[#F4ECE1]">
          Mentions légales
        </h3>

        <div className="editorial-body mt-5 space-y-4 text-sm text-[#CFC6BC]">
          <div>
            <h4 className="font-semibold text-[#F4ECE1]">Établissement</h4>
            <p className="mt-1">
              {RESTAURANT_INFO.name} — {RESTAURANT_INFO.subtitle}
              <br />
              {RESTAURANT_INFO.fullAddress}
              <br />
              Téléphone : {RESTAURANT_INFO.phoneDisplay}
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-[#F4ECE1]">Tarifs & Allergènes</h4>
            <p className="mt-1">
              Les prix indiqués sur la carte sont exprimés en euros TTC, service compris. La liste
              des allergènes est disponible sur demande en salle ou par téléphone avant commande.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-[#F4ECE1]">Données personnelles & Cookies</h4>
            <p className="mt-1">
              Ce site vitrine est 100 % statique : il ne collecte aucune donnée personnelle et
              n’installe aucun cookie publicitaire ou de suivi. Les liens externes (TheFork, Uber
              Eats, Deliveroo, Google Maps) sont soumis aux politiques de confidentialité de leurs
              éditeurs respectifs.
            </p>
          </div>
        </div>

        <div className="mt-6 border-t border-[#F4ECE1]/10 pt-4 text-right">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-full bg-[#9E1B20] px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F4ECE1] transition-colors hover:bg-[#B81D24]"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};
