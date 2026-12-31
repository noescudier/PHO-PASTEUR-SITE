import React, { useState } from 'react';
import { Expand, MapPin, Quote, Star, X } from 'lucide-react';
import { RESTAURANT_INFO, VERIFIED_REVIEWS } from '../data/menu';
import { GalleryPhoto, PHOTOS, VENUE_PHOTOS } from '../data/photos';

export const StorySection: React.FC = () => {
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);

  const secondaryVenuePhotos = VENUE_PHOTOS.filter(
    (p) => p.src !== PHOTOS.sallePrincipale && p.src !== PHOTOS.facadeNuit
  );

  return (
    <section
      id="esprit"
      className="studio-burgundy-section relative overflow-hidden border-t border-[#F4ECE1]/8 py-20 sm:py-28"
    >
      {/* Very low opacity Vietnamese background watermark */}
      <div
        className="pointer-events-none absolute right-0 top-16 select-none overflow-hidden"
        aria-hidden="true"
      >
        <span
          lang="vi"
          className="block whitespace-nowrap font-serif italic text-[clamp(3.6rem,10vw,9rem)] font-semibold text-[#F4ECE1]/[0.04]"
        >
          Hương vị gia truyền
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-3">
            <span
              className="inline-block h-px w-8 bg-[#9E1B20]"
              aria-hidden="true"
            />
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C89B4B]">
              L’Esprit de la Maison
            </p>
          </div>
          <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#F4ECE1] sm:text-5xl">
            Une table familiale au 2 Rue Gambetta
          </h2>
        </div>

        {/* Alternating Editorial Row 1: Salle intérieure (Photo Left / Copy Right) */}
        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="relative lg:col-span-7">
            {/* Crimson Studio Halo behind dining room photograph */}
            <div
              className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl"
              style={{
                background:
                  'radial-gradient(circle at 40% 50%, rgba(184, 29, 36, 0.22) 0%, rgba(8, 6, 6, 0) 70%)',
                filter: 'blur(26px)',
              }}
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={() => setLightboxPhoto(VENUE_PHOTOS[0])}
              className="group relative block w-full cursor-pointer overflow-hidden rounded-3xl border border-[#F4ECE1]/12 bg-[#120A0A] text-left shadow-[0_28px_70px_-24px_rgba(0,0,0,0.85)]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={PHOTOS.sallePrincipale}
                  alt={VENUE_PHOTOS[0].alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-103"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080606]/75 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C89B4B]">
                    La salle intérieure
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#F4ECE1]">
                    Ambiance chaleureuse et accueil attentif
                  </p>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4ECE1]/20 bg-[#0A0606]/80 text-[#F4ECE1] transition-colors group-hover:border-[#C89B4B]">
                  <Expand className="h-4 w-4" />
                </span>
              </div>
            </button>
          </div>

          <div className="lg:col-span-5">
            {/* Minimalist Vietnamese Typographic Seal */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#9E1B20]/45 bg-[#190A0B] px-3.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B81D24]" aria-hidden="true" />
              <span className="font-serif italic text-xs text-[#F4ECE1]" lang="vi">
                Tinh hoa ẩm thực Việt
              </span>
            </div>

            <h3 className="mt-5 font-serif text-2xl font-bold leading-snug text-[#F4ECE1] sm:text-3xl">
              Des produits frais et des plats préparés sur place
            </h3>

            <p className="editorial-body mt-4 text-sm text-[#CFC6BC] sm:text-base">
              Chez <strong className="font-semibold text-[#F4ECE1]">Phó Pasteur</strong>, chaque
              service repose sur une cuisine vietnamienne sincère : des bouillons parfumés, des
              herbes fraîches servies généreusement et des assiettes préparées à la commande.
            </p>

            <p className="editorial-body mt-4 text-sm text-[#CFC6BC] sm:text-base">
              Que vous veniez pour un Phở réconfortant, un Bo Bun croustillant ou une table en
              famille, l’accueil privilégie la simplicité, l’écoute et la générosité.
            </p>
          </div>
        </div>

        {/* Alternating Editorial Row 2: Devanture de nuit (Copy Left / Photo Right) */}
        <div className="mt-16 grid grid-cols-1 items-center gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D8343B]" lang="vi">
              Phở truyền thống
            </p>
            <h3 className="mt-3 font-serif text-2xl font-bold leading-snug text-[#F4ECE1] sm:text-3xl">
              Votre adresse vietnamienne à Neuilly-sur-Marne
            </h3>

            <p className="editorial-body mt-4 text-sm text-[#CFC6BC] sm:text-base">
              Installé au <strong className="font-semibold text-[#F4ECE1]">2 Rue Gambetta</strong>,
              le restaurant vous accueille midi et soir, en salle comme en terrasse, avec un accès
              PMR et la possibilité de réserver ou de commander à emporter.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 text-xs font-medium text-[#F4ECE1]">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#F4ECE1]/14 bg-[#140A0B] px-4 py-2">
                <MapPin className="h-3.5 w-3.5 text-[#C89B4B]" />
                {RESTAURANT_INFO.addressLine1}, {RESTAURANT_INFO.addressLine2}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#F4ECE1]/14 bg-[#140A0B] px-4 py-2">
                {RESTAURANT_INFO.accessibility}
              </span>
            </div>

            {/* Additional 2 Authentic Venue Thumbnails (Salle fenêtre & Façade terrasse) */}
            <div className="mt-7 grid grid-cols-2 gap-3.5">
              {secondaryVenuePhotos.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  className="card-studio-hover group relative cursor-pointer overflow-hidden rounded-2xl border border-[#F4ECE1]/10 bg-[#120A0A] text-left"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080606]/80 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-3 text-[11px] font-medium text-[#F4ECE1]">
                    {photo.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="relative order-1 lg:order-2 lg:col-span-7">
            <div
              className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl"
              style={{
                background:
                  'radial-gradient(circle at 60% 50%, rgba(184, 29, 36, 0.24) 0%, rgba(8, 6, 6, 0) 70%)',
                filter: 'blur(26px)',
              }}
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={() => setLightboxPhoto(VENUE_PHOTOS[1])}
              className="group relative block w-full cursor-pointer overflow-hidden rounded-3xl border border-[#F4ECE1]/12 bg-[#120A0A] text-left shadow-[0_28px_70px_-24px_rgba(0,0,0,0.85)]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={PHOTOS.facadeNuit}
                  alt={VENUE_PHOTOS[1].alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-103"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080606]/78 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-5">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C89B4B]">
                    En soirée · Rue Gambetta
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#F4ECE1]">
                    La devanture éclairée de Phó Pasteur
                  </p>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4ECE1]/20 bg-[#0A0606]/80 text-[#F4ECE1] transition-colors group-hover:border-[#C89B4B]">
                  <Expand className="h-4 w-4" />
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Venue Photo Lightbox */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.label}
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-[#F4ECE1]/15 bg-[#110A0A] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F4ECE1]/20 bg-[#080606]/90 text-[#F4ECE1] transition-colors hover:border-[#C89B4B]"
              aria-label="Fermer l’aperçu photo"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={lightboxPhoto.src}
              alt={lightboxPhoto.alt}
              className="max-h-[76vh] w-full object-contain bg-[#080606]"
            />
            <div className="border-t border-[#F4ECE1]/10 px-6 py-4">
              <p className="font-serif text-lg font-semibold text-[#F4ECE1]">
                {lightboxPhoto.label}
              </p>
              <p className="editorial-body mt-0.5 text-xs text-[#CFC6BC]">{lightboxPhoto.alt}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export const ReviewsSection: React.FC = () => {
  return (
    <section
      id="avis"
      className="relative overflow-hidden border-t border-[#F4ECE1]/8 bg-[#0C0708] py-20 sm:py-28"
    >
      {/* Subtle Crimson Ambient Glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(ellipse, rgba(184, 29, 36, 0.14) 0%, rgba(58, 8, 10, 0.06) 52%, rgba(8, 6, 6, 0) 80%)',
          filter: 'blur(42px)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header with authentic 4,3 ★ (535 avis) reminder */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#D8343B]" lang="vi">
              Tinh hoa ẩm thực Việt
            </p>
            <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#F4ECE1] sm:text-5xl">
              Avis Clients Vérifiés
            </h2>
          </div>

          <div className="inline-flex items-center gap-4 self-start rounded-2xl border border-[#C89B4B]/30 bg-[#140B0B] px-5 py-3.5 md:self-auto">
            <div className="flex items-center gap-1" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((idx) => (
                <Star
                  key={idx}
                  className={`h-4 w-4 ${
                    idx < 4
                      ? 'fill-[#C89B4B] text-[#C89B4B]'
                      : 'fill-[#C89B4B]/45 text-[#C89B4B]'
                  }`}
                />
              ))}
            </div>
            <div className="border-l border-[#F4ECE1]/12 pl-4">
              <p className="font-serif text-xl font-bold leading-none text-[#F4ECE1]">
                {RESTAURANT_INFO.googleRating} <span className="text-[#C89B4B]">★</span>
              </p>
              <p className="mt-1 text-[11px] font-medium text-[#CFC6BC]">
                {RESTAURANT_INFO.googleReviewsCount} avis Google
              </p>
            </div>
          </div>
        </div>

        {/* 4 Verified Reviews Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {VERIFIED_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="card-studio-hover flex flex-col justify-between rounded-3xl border border-[#F4ECE1]/10 bg-[#130A0B] p-6 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1" aria-label={`Note ${review.rating}`}>
                    {[0, 1, 2, 3, 4].map((starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-3.5 w-3.5 fill-[#C89B4B] text-[#C89B4B]"
                      />
                    ))}
                  </div>
                  <span className="rounded-full border border-[#C89B4B]/35 bg-[#C89B4B]/10 px-3 py-1 text-xs font-bold text-[#E3BA6A]">
                    {review.rating}
                  </span>
                </div>

                <Quote
                  className="mt-5 h-6 w-6 text-[#9E1B20]/70"
                  aria-hidden="true"
                />

                <blockquote className="editorial-body mt-3 text-sm text-[#F4ECE1] sm:text-base">
                  « {review.quote} »
                </blockquote>
              </div>

              <footer className="mt-6 flex items-center justify-between border-t border-[#F4ECE1]/10 pt-4 text-xs">
                <span className="font-semibold tracking-wide text-[#F4ECE1]">{review.author}</span>
                <span className="text-[#CFC6BC]/80">{review.source}</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
