import React, { useEffect, useState } from 'react';
import { AlertTriangle, Award, Leaf, ShieldCheck, Sparkles, UtensilsCrossed, X } from 'lucide-react';
import { ALLERGEN_META, MenuItem } from '../data/menu';
import { formatPriceEuro } from '../utils/hours';

interface DishDetailModalProps {
  item: MenuItem | null;
  categoryLabel: string;
  initialVariantId?: string;
  onClose: () => void;
}

export const DishDetailModal: React.FC<DishDetailModalProps> = ({
  item,
  categoryLabel,
  initialVariantId,
  onClose,
}) => {
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(null);

  useEffect(() => {
    if (!item?.variants || item.variants.length === 0) {
      setSelectedVariantId(null);
      return;
    }

    const validInitial =
      initialVariantId && item.variants.some((variant) => variant.id === initialVariantId)
        ? initialVariantId
        : item.variants[0].id;

    setSelectedVariantId(validInitial);
  }, [item, initialVariantId]);

  useEffect(() => {
    if (!item) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const variants = item.variants && item.variants.length > 0 ? item.variants : null;
  const activeVariant = variants
    ? variants.find((variant) => variant.id === selectedVariantId) ?? variants[0]
    : null;

  const displayTitle = activeVariant ? activeVariant.fullName : item.name;
  const displayPrice = activeVariant ? activeVariant.price : item.price;
  const displayDescription = activeVariant ? activeVariant.description : item.description;
  const displayImage = activeVariant?.image ?? item.image;
  const displayIngredients = activeVariant ? activeVariant.ingredients : item.ingredients;
  const displayAllergens = activeVariant ? activeVariant.allergens : item.allergens;
  const displayAllergenNotes = activeVariant ? activeVariant.allergenNotes : item.allergenNotes;
  const displayPopular = activeVariant ? Boolean(activeVariant.popular) : Boolean(item.popular);
  const displayHouseSpecialty = activeVariant
    ? Boolean(activeVariant.isHouseSpecialty)
    : Boolean(item.isHouseSpecialty);
  const displayVegetarian = activeVariant
    ? Boolean(activeVariant.isVegetarian)
    : Boolean(item.isVegetarian);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-2.5 backdrop-blur-md sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
      onClick={onClose}
    >
      <div
        data-testid="dish-detail-modal"
        className="animate-soft-fade-up relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#C89B4B]/25 bg-[#12090A] text-[#F4ECE1] shadow-[0_36px_110px_rgba(0,0,0,0.92),0_0_0_1px_rgba(184,29,36,0.22)] md:max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle top crimson studio sheen */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28"
          style={{
            background:
              'radial-gradient(ellipse 70% 100% at 65% 0%, rgba(184, 29, 36, 0.2) 0%, rgba(18, 9, 10, 0) 75%)',
          }}
          aria-hidden="true"
        />

        {/* Pinned Top-Right Close Button (always visible even when scrolling inside modal on mobile) */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-30 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F4ECE1]/25 bg-[#0A0506]/92 text-[#F4ECE1] shadow-[0_8px_24px_rgba(0,0,0,0.65)] transition-colors hover:border-[#C89B4B] hover:text-[#E3BA6A] sm:right-4 sm:top-4"
          aria-label="Fermer la fiche du plat"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Scrollable Content Shell: clean vertical stack on mobile, 2-column split on desktop */}
        <div className="flex flex-1 flex-col overflow-y-auto overscroll-contain md:grid md:grid-cols-12 md:overflow-hidden">
          {/* Top Photo (mobile) / Left Full-Height Photo (desktop) */}
          <div className="relative h-52 w-full shrink-0 overflow-hidden bg-[#080505] sm:h-64 md:col-span-5 md:h-auto md:min-h-[460px]">
            <img
              src={displayImage}
              alt={displayTitle}
              className="h-full w-full object-cover object-center transition-opacity duration-200"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12090A] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-[#12090A]/55"
              aria-hidden="true"
            />
          </div>

          {/* Right Column: Structured Editorial Details */}
          <div className="relative flex flex-col justify-between bg-[#12090A] p-5 sm:p-8 md:col-span-7 md:max-h-[90vh] md:overflow-y-auto">
            <div>
              {/* 1. Header: Category, Badges, Dish Name & Live Price */}
              <div className="md:pr-12">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D8343B]">
                    {categoryLabel}
                  </span>

                  {displayHouseSpecialty && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#D8343B]/45 bg-[#9E1B20]/25 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F4ECE1]">
                      <Award className="h-3 w-3 text-[#E3BA6A]" aria-hidden="true" />
                      Spécialité Maison
                    </span>
                  )}

                  {displayPopular && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#C89B4B]/40 bg-[#C89B4B]/12 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E3BA6A]">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Plébiscité
                    </span>
                  )}

                  {displayVegetarian && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#1E4635] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F4ECE1]">
                      <Leaf className="h-3 w-3 text-[#7DC69F]" aria-hidden="true" />
                      Végétarien
                    </span>
                  )}
                </div>

                <div className="mt-3 flex items-baseline justify-between gap-x-4 gap-y-2">
                  <h3
                    id="dish-modal-title"
                    className="min-w-0 font-serif text-xl font-bold leading-tight text-[#F4ECE1] sm:text-3xl"
                  >
                    {displayTitle}
                  </h3>
                  <span
                    data-testid="dish-modal-price"
                    className="shrink-0 whitespace-nowrap font-sans text-lg font-bold tabular-nums text-[#E3BA6A] sm:text-2xl"
                  >
                    {formatPriceEuro(displayPrice)}
                  </span>
                </div>
              </div>

              {/* 1b. Variant Selector for Family Cards */}
              {variants && (
                <div className="mt-5 border-t border-[#F4ECE1]/10 pt-4">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C89B4B]">
                      Choisir votre variante
                    </h4>
                    <span className="text-[11px] text-[#CFC6BC]/80">
                      {variants.length} choix
                    </span>
                  </div>

                  <div
                    role="radiogroup"
                    aria-label={`Variantes pour ${item.name}`}
                    className="mt-2.5 flex flex-wrap gap-2"
                  >
                    {variants.map((variant) => {
                      const isSelected = activeVariant?.id === variant.id;
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          data-testid={`variant-option-${variant.id}`}
                          onClick={() => setSelectedVariantId(variant.id)}
                          className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-left text-xs font-medium transition-all duration-150 ${
                            isSelected
                              ? 'border-[#E3BA6A]/80 bg-[#9E1B20] text-[#F4ECE1] shadow-[0_8px_22px_-8px_rgba(184,29,36,0.85)] ring-1 ring-[#E3BA6A]/35'
                              : 'border-[#F4ECE1]/12 bg-[#1A0D0F] text-[#DDD5CB] hover:border-[#C89B4B]/55 hover:bg-[#221012] hover:text-[#F4ECE1]'
                          }`}
                        >
                          <span className="font-semibold">{variant.label}</span>
                          <span
                            className={`font-sans text-[11px] font-bold tabular-nums ${
                              isSelected ? 'text-[#FFF1D2]' : 'text-[#C89B4B]'
                            }`}
                          >
                            {formatPriceEuro(variant.price)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 2. Description & Ingredients */}
              {displayDescription && (
                <p
                  data-testid="dish-modal-description"
                  className="editorial-body mt-4 text-sm text-[#DDD5CB] sm:text-[15px]"
                >
                  {displayDescription}
                </p>
              )}

              <div className="mt-6 border-t border-[#F4ECE1]/10 pt-5">
                <div className="flex items-center gap-2">
                  <UtensilsCrossed className="h-3.5 w-3.5 text-[#C89B4B]" aria-hidden="true" />
                  <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C89B4B]">
                    Ingrédients
                  </h4>
                </div>

                <ul
                  data-testid="dish-modal-ingredients"
                  className="mt-3 flex flex-wrap gap-2"
                  aria-label="Liste des ingrédients"
                >
                  {displayIngredients.map((ingredient) => (
                    <li
                      key={ingredient}
                      className="editorial-body rounded-full border border-[#F4ECE1]/10 bg-[#1B0E10] px-3 py-1 text-xs text-[#E5DDD3]"
                    >
                      {ingredient}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 3. Allergens */}
              <div className="mt-6 border-t border-[#F4ECE1]/10 pt-5">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-3.5 w-3.5 text-[#D8343B]" aria-hidden="true" />
                  <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D8343B]">
                    Allergènes
                  </h4>
                </div>

                {displayAllergens.length > 0 ? (
                  <ul
                    data-testid="dish-modal-allergens"
                    className="mt-3 flex flex-wrap gap-2"
                    aria-label="Allergènes présents"
                  >
                    {displayAllergens.map((allergenId) => {
                      const allergen = ALLERGEN_META[allergenId];
                      const allergenLabel = displayAllergenNotes?.[allergenId] ?? allergen.label;
                      return (
                        <li
                          key={allergenId}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#9E1B20]/45 bg-[#2A0D10]/85 px-3 py-1 text-xs font-medium text-[#F4ECE1]"
                        >
                          <AlertTriangle
                            className="h-3 w-3 shrink-0 text-[#E3BA6A]"
                            aria-hidden="true"
                          />
                          <span>{allergenLabel}</span>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <p
                    data-testid="dish-modal-allergens-none"
                    className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#3A8463]/45 bg-[#1E4635]/35 px-3.5 py-1.5 text-xs font-medium text-[#CFEAD9]"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#7DC69F]" aria-hidden="true" />
                    <span>Aucun allergène majeur déclaré</span>
                  </p>
                )}
              </div>
            </div>

            {/* 4. Discrete Severe Allergy Disclaimer */}
            <p className="editorial-body mt-7 border-t border-[#F4ECE1]/8 pt-4 text-[11px] text-[#CFC6BC]/70">
              En cas d’allergie sévère, merci de le signaler à notre équipe en salle avant de
              commander.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
