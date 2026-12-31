import React, { useMemo, useState } from 'react';
import {
  Award,
  ChevronDown,
  Clock,
  Expand,
  Leaf,
  RotateCcw,
  Search,
  ShieldAlert,
  Sparkles,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {
  ALLERGEN_FILTER_OPTIONS,
  AllergenId,
  DRINK_SECTIONS,
  LUNCH_FORMULAS,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategoryId,
  MenuItem,
} from '../data/menu';
import {
  filterMenuItems,
  formatPriceEuro,
  formatStartingPriceEuro,
  getItemStartingPrice,
  getMatchingVariants,
  normalizeText,
} from '../utils/hours';
import { DishDetailModal } from './DishDetailModal';

interface MenuSectionProps {
  selectedCategory: MenuCategoryId;
  onCategoryChange: (category: MenuCategoryId) => void;
}

interface MenuDishThumbnailProps {
  item: MenuItem;
}

const MenuDishThumbnail: React.FC<MenuDishThumbnailProps> = ({ item }) => {
  const [imageFailed, setImageFailed] = useState(false);

  if (imageFailed) {
    return (
      <div
        aria-hidden="true"
        className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#F4ECE1]/10 bg-gradient-to-br from-[#1C0C0E] via-[#100809] to-[#080606] sm:h-22 sm:w-22"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(184, 29, 36, 0.16) 0%, rgba(8, 6, 6, 0) 72%)',
          }}
        />
        <UtensilsCrossed className="relative h-5 w-5 text-[#C89B4B]/45" strokeWidth={1.5} />
      </div>
    );
  }

  return (
    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#C89B4B]/25 bg-[#090505] sm:h-22 sm:w-22">
      <img
        src={item.image}
        alt={item.name}
        loading="lazy"
        onError={() => setImageFailed(true)}
        className="h-full w-full object-cover object-[50%_58%] transition-transform duration-500 group-hover:scale-110"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/35 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      >
        <Expand className="h-4 w-4 text-[#F4ECE1]" />
      </span>
    </div>
  );
};

export const MenuSection: React.FC<MenuSectionProps> = ({
  selectedCategory,
  onCategoryChange,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [vegetarianOnly, setVegetarianOnly] = useState(false);
  const [excludedAllergens, setExcludedAllergens] = useState<AllergenId[]>([]);
  const [allergenPanelOpen, setAllergenPanelOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [selectedDishVariantId, setSelectedDishVariantId] = useState<string | undefined>(undefined);

  const openDishModal = (item: MenuItem) => {
    if (item.variants && item.variants.length > 0) {
      const matching = getMatchingVariants(item, {
        searchQuery,
        vegetarianOnly,
        excludedAllergens,
      });
      setSelectedDishVariantId(matching[0]?.id ?? item.variants[0].id);
    } else {
      setSelectedDishVariantId(undefined);
    }
    setSelectedDish(item);
  };

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    searchQuery.trim().length > 0 ||
    vegetarianOnly ||
    excludedAllergens.length > 0;

  const toggleAllergenExclusion = (allergenId: AllergenId) => {
    setExcludedAllergens((prev) =>
      prev.includes(allergenId)
        ? prev.filter((id) => id !== allergenId)
        : [...prev, allergenId]
    );
  };

  const resetAllFilters = () => {
    setSearchQuery('');
    setVegetarianOnly(false);
    setExcludedAllergens([]);
    onCategoryChange('all');
  };

  const filteredItems = useMemo(
    () =>
      filterMenuItems(MENU_ITEMS, {
        category: selectedCategory,
        searchQuery,
        vegetarianOnly,
        excludedAllergens,
      }),
    [selectedCategory, searchQuery, vegetarianOnly, excludedAllergens]
  );

  const groupedSections = useMemo(() => {
    const activeCategories =
      selectedCategory === 'all'
        ? MENU_CATEGORIES.filter((cat) => cat.id !== 'all' && cat.id !== 'boissons')
        : MENU_CATEGORIES.filter((cat) => cat.id === selectedCategory && cat.id !== 'boissons');

    return activeCategories
      .map((category) => ({
        category,
        items: filteredItems.filter((item) => item.category === category.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [filteredItems, selectedCategory]);

  const boissonsCategory = useMemo(
    () => MENU_CATEGORIES.find((cat) => cat.id === 'boissons'),
    []
  );

  const filteredDrinkSections = useMemo(() => {
    const canShowInCurrentView =
      selectedCategory === 'boissons' ||
      (selectedCategory === 'all' && !vegetarianOnly && excludedAllergens.length === 0);

    if (!canShowInCurrentView) return [];

    const normalizedQuery = normalizeText(searchQuery);
    if (!normalizedQuery) return DRINK_SECTIONS;

    return DRINK_SECTIONS.map((section) => {
      const sectionMatches = normalizeText(section.title).includes(normalizedQuery);
      const subgroups = section.subgroups
        .map((subgroup) => {
          const subgroupMatches =
            sectionMatches ||
            normalizeText(`${subgroup.title ?? ''} ${subgroup.formatNote ?? ''}`).includes(
              normalizedQuery
            );
          const items = subgroupMatches
            ? subgroup.items
            : subgroup.items.filter((entry) =>
                normalizeText(
                  `${entry.code} ${entry.name} ${entry.detail ?? ''} ${entry.priceDisplay}`
                ).includes(normalizedQuery)
              );
          return { ...subgroup, items };
        })
        .filter((subgroup) => subgroup.items.length > 0);

      return { ...section, subgroups };
    }).filter((section) => section.subgroups.length > 0);
  }, [selectedCategory, vegetarianOnly, excludedAllergens, searchQuery]);

  const totalDrinkCount = useMemo(
    () =>
      filteredDrinkSections.reduce(
        (sum, section) =>
          sum + section.subgroups.reduce((subSum, sub) => subSum + sub.items.length, 0),
        0
      ),
    [filteredDrinkSections]
  );

  const showDrinksSection = filteredDrinkSections.length > 0 && boissonsCategory !== undefined;

  const selectedDishCategoryLabel = useMemo(() => {
    if (!selectedDish) return '';
    return (
      MENU_CATEGORIES.find((cat) => cat.id === selectedDish.category)?.label ?? 'Spécialité'
    );
  }, [selectedDish]);

  return (
    <section
      id="la-carte"
      className="relative scroll-mt-14 overflow-hidden border-t border-[#F4ECE1]/8 bg-[#080606] py-20 sm:py-28"
    >
      {/* Soft Burgundy Top Radial Glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[360px]"
        style={{
          background:
            'radial-gradient(ellipse 70% 80% at 50% 0%, rgba(58, 8, 10, 0.44) 0%, rgba(8, 6, 6, 0) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-6">
          <div className="max-w-2xl">
            <h2 className="text-balance font-serif text-2xl font-bold leading-tight tracking-[0.04em] text-[#F4ECE1] [word-spacing:0.16em] sm:text-4xl sm:[word-spacing:0.2em] lg:text-[2.65rem]">
              MENU DE PHÓ PASTEUR
            </h2>
          </div>

          <p className="editorial-body max-w-md text-sm text-[#CFC6BC]">
            Tarifs TTC affichés en salle. Filtrez par famille de plats, recherchez une spécialité,
            sélectionnez vos critères ou cliquez sur un plat pour voir ses ingrédients et allergènes.
          </p>
        </div>

        {/* Encart Formules du Midi — 2 dark studio cards side by side */}
        <div
          aria-labelledby="formules-midi-heading"
          className="mt-10 rounded-3xl border border-[#C89B4B]/20 bg-[#100809] p-5 sm:p-7"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C89B4B]">
                Service du déjeuner
              </p>
              <h3
                id="formules-midi-heading"
                className="mt-1 font-serif text-2xl font-bold text-[#F4ECE1] sm:text-3xl"
              >
                Formules du Midi
              </h3>
            </div>
            <p className="editorial-body text-xs text-[#CFC6BC]/80">
              Servies le midi en salle · accompagnées de riz nature
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {LUNCH_FORMULAS.map((formula) => (
              <div
                key={formula.id}
                data-testid={`lunch-formula-${formula.id}`}
                className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#F4ECE1]/12 bg-[#160B0C] p-5 sm:p-6"
              >
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-20"
                  style={{
                    background:
                      'radial-gradient(ellipse 75% 100% at 50% 0%, rgba(184, 29, 36, 0.16) 0%, rgba(22, 11, 12, 0) 100%)',
                  }}
                  aria-hidden="true"
                />

                <div className="relative">
                  <div className="flex items-start justify-between gap-4 border-b border-[#F4ECE1]/10 pb-4">
                    <div>
                      <h4 className="font-serif text-xl font-bold text-[#F4ECE1] sm:text-2xl">
                        {formula.name}
                      </h4>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-xs italic text-[#C89B4B]">
                        <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{formula.availability}</span>
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-[#C89B4B]/40 bg-[#C89B4B]/12 px-3.5 py-1 font-sans text-base font-bold text-[#E3BA6A] sm:text-lg">
                      {formatPriceEuro(formula.price)}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2.5 text-xs text-[#E5DDD3] sm:text-sm">
                    {formula.courses.map((course) => (
                      <li key={course.label} className="flex items-start gap-2.5">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B81D24]"
                          aria-hidden="true"
                        />
                        <span className="editorial-body leading-relaxed">
                          <strong className="font-semibold text-[#F4ECE1]">
                            {course.label} :
                          </strong>{' '}
                          {course.detail}
                          {course.note && (
                            <span className="italic text-[#CFC6BC]/85"> ({course.note})</span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Controls Panel: Category Tabs + Search + Vegetarian Toggle + Allergen Exclusion */}
        <div className="mt-8 rounded-2xl border border-[#F4ECE1]/10 bg-[#120A0B] p-3.5 sm:rounded-3xl sm:p-5">
          {/* Category Tabs: Horizontal swipeable rail on mobile (>=44px touch targets), multi-row wrap on desktop */}
          <div className="relative">
            <div
              role="tablist"
              aria-label="Catégories de la carte"
              className="no-scrollbar -mx-1 flex flex-nowrap items-center gap-2 overflow-x-auto px-1 pb-1.5 pr-8 scroll-smooth [touch-action:pan-x] lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 lg:pb-0 lg:pr-0"
            >
              {MENU_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={(e) => {
                      onCategoryChange(category.id);
                      e.currentTarget.scrollIntoView({
                        behavior: 'smooth',
                        inline: 'center',
                        block: 'nearest',
                      });
                    }}
                    className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200 ${
                      isActive
                        ? 'border border-[#E3BA6A]/65 bg-[#9E1B20] text-[#F4ECE1] shadow-[0_8px_24px_-6px_rgba(184,29,36,0.8)] ring-1 ring-[#E3BA6A]/30'
                        : 'border border-[#F4ECE1]/10 bg-[#1A0F10] text-[#CFC6BC] hover:border-[#9E1B20]/50 hover:text-[#F4ECE1]'
                    }`}
                  >
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E3BA6A]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{category.shortLabel}</span>
                  </button>
                );
              })}
            </div>
            {/* Subtle right-edge fade hint on mobile indicating horizontal swipe */}
            <div
              className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#120A0B] via-[#120A0B]/70 to-transparent lg:hidden"
              aria-hidden="true"
            />
          </div>

          {/* Search Input, Vegetarian Toggle, Allergen Filter & Conditional Reset */}
          <div className="mt-3.5 flex flex-col gap-3 border-t border-[#F4ECE1]/8 pt-3.5 sm:mt-4 sm:pt-4 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#CFC6BC]/70"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un plat, vin ou ingrédient…"
                aria-label="Rechercher un plat dans la carte"
                className="min-h-[44px] w-full rounded-full border border-[#F4ECE1]/12 bg-[#0A0606] py-2.5 pl-11 pr-11 text-base text-[#F4ECE1] placeholder:text-[#CFC6BC]/50 transition-colors focus:border-[#C89B4B] focus:outline-none sm:text-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-[#CFC6BC] hover:text-[#F4ECE1]"
                  aria-label="Effacer la recherche"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5">
              <button
                type="button"
                aria-pressed={vegetarianOnly}
                onClick={() => setVegetarianOnly((prev) => !prev)}
                className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-full border px-3.5 py-2.5 text-xs font-semibold tracking-wide transition-all duration-200 sm:gap-2 sm:px-4 ${
                  vegetarianOnly
                    ? 'border-[#3A8463] bg-[#1E4635] text-[#F4ECE1] shadow-[0_8px_22px_-6px_rgba(30,70,53,0.85)]'
                    : 'border-[#F4ECE1]/12 bg-[#0A0606] text-[#CFC6BC] hover:border-[#3A8463]/70 hover:text-[#F4ECE1]'
                }`}
              >
                <Leaf className="h-3.5 w-3.5 shrink-0 text-[#7DC69F]" aria-hidden="true" />
                <span className="truncate sm:hidden">Végétarien</span>
                <span className="hidden sm:inline">Options Végétariennes</span>
              </button>

              <button
                type="button"
                aria-expanded={allergenPanelOpen}
                aria-controls="allergen-filter-panel"
                onClick={() => setAllergenPanelOpen((prev) => !prev)}
                className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-full border px-3.5 py-2.5 text-xs font-semibold tracking-wide transition-all duration-200 sm:gap-2 sm:px-4 ${
                  excludedAllergens.length > 0 || allergenPanelOpen
                    ? 'border-[#C89B4B]/55 bg-[#240D10] text-[#F4ECE1] shadow-[0_8px_22px_-8px_rgba(184,29,36,0.55)]'
                    : 'border-[#F4ECE1]/12 bg-[#0A0606] text-[#CFC6BC] hover:border-[#C89B4B]/50 hover:text-[#F4ECE1]'
                }`}
              >
                <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-[#E3BA6A]" aria-hidden="true" />
                <span>Allergènes</span>
                {excludedAllergens.length > 0 && (
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#9E1B20] px-1.5 text-[10px] font-bold text-[#F4ECE1]">
                    {excludedAllergens.length}
                  </span>
                )}
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 text-[#CFC6BC] transition-transform duration-200 ${
                    allergenPanelOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="col-span-2 inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#C89B4B]/35 bg-[#190B0C] px-4 py-2.5 text-xs font-semibold text-[#F4ECE1] transition-colors hover:border-[#C89B4B]/70 sm:col-span-1 sm:bg-transparent sm:px-3.5 sm:font-medium sm:text-[#CFC6BC] sm:hover:text-[#F4ECE1]"
                >
                  <RotateCcw className="h-3.5 w-3.5 shrink-0 text-[#C89B4B]" aria-hidden="true" />
                  <span>Réinitialiser les filtres</span>
                </button>
              )}
            </div>
          </div>

          {/* Expandable Allergen Exclusion Strip */}
          {(allergenPanelOpen || excludedAllergens.length > 0) && (
            <div
              id="allergen-filter-panel"
              className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-[#F4ECE1]/8 pt-3.5"
            >
              <span className="mr-1 w-full text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C89B4B] sm:w-auto">
                Exclure :
              </span>
              {ALLERGEN_FILTER_OPTIONS.map((allergen) => {
                const isExcluded = excludedAllergens.includes(allergen.id);
                return (
                  <button
                    key={allergen.id}
                    type="button"
                    aria-pressed={isExcluded}
                    onClick={() => toggleAllergenExclusion(allergen.id)}
                    className={`min-h-[40px] cursor-pointer rounded-full border px-3.5 py-2 text-xs font-medium transition-all duration-200 ${
                      isExcluded
                        ? 'border-[#C89B4B]/65 bg-[#9E1B20] text-[#F4ECE1] shadow-[0_6px_18px_-6px_rgba(184,29,36,0.75)]'
                        : 'border-[#F4ECE1]/10 bg-[#0A0606] text-[#CFC6BC] hover:border-[#9E1B20]/55 hover:text-[#F4ECE1]'
                    }`}
                  >
                    {allergen.filterLabel}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Menu Groups */}
        {groupedSections.length === 0 && !showDrinksSection ? (
          <div className="mt-10 rounded-3xl border border-[#F4ECE1]/10 bg-[#120A0B] p-8 text-center sm:mt-12 sm:p-10">
            <p className="font-serif text-xl text-[#F4ECE1]">
              Aucun plat ne correspond à cette combinaison de filtres.
            </p>
            <p className="editorial-body mt-2 text-xs text-[#CFC6BC] sm:text-sm">
              Essayez d’assouplir vos critères de recherche ou de retirer un filtre d’allergène.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-5 min-h-[44px] cursor-pointer rounded-full bg-[#9E1B20] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F4ECE1] transition-colors hover:bg-[#B81D24]"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-12 sm:mt-12 sm:space-y-16">
            {groupedSections.map(({ category, items }) => {
              const featuredItems = items.filter((item) => item.listLayout !== 'compact');
              const compactItems = items.filter((item) => item.listLayout === 'compact');

              return (
                <div key={category.id} data-testid={`menu-category-${category.id}`}>
                  {category.bannerImage ? (
                    <div
                      data-testid={`category-banner-${category.id}`}
                      className="relative aspect-[16/10] min-h-[208px] max-h-[380px] w-full overflow-hidden rounded-2xl border border-[#C89B4B]/20 bg-[#0E0708] sm:aspect-[16/9] sm:min-h-[260px] sm:rounded-3xl"
                    >
                      <img
                        src={category.bannerImage}
                        alt={category.bannerAlt ?? category.label}
                        loading="lazy"
                        className="h-full w-full object-cover object-center"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080606]/96 via-[#080606]/80 to-[#080606]/25 sm:via-[#080606]/72 sm:to-[#080606]/10"
                        aria-hidden="true"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080606]/88 via-[#080606]/25 to-transparent sm:from-[#080606]/75 sm:via-transparent"
                        aria-hidden="true"
                      />
                      <div className="absolute inset-0 flex flex-col justify-end p-4 sm:justify-center sm:p-10">
                        <div className="max-w-xl">
                          <span className="inline-flex items-center rounded-full border border-[#C89B4B]/35 bg-[#0A0606]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E3BA6A] sm:text-[11px]">
                            {items.length} {items.length > 1 ? 'plats' : 'plat'}
                          </span>
                          <h3 className="mt-2 font-serif text-xl font-bold leading-tight text-[#F4ECE1] sm:mt-3 sm:text-4xl">
                            {category.label}
                          </h3>
                          <p className="editorial-body mt-1.5 text-xs leading-relaxed text-[#E5DDD3] sm:mt-2 sm:text-sm">
                            {category.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="border-b border-[#F4ECE1]/10 pb-4">
                      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                        <div>
                          <h3 className="font-serif text-2xl font-bold text-[#F4ECE1] sm:text-3xl">
                            {category.label}
                          </h3>
                          {!category.highlightNotice && (
                            <p className="editorial-body mt-1 text-xs text-[#D8CFC5]">
                              {category.description}
                            </p>
                          )}
                        </div>
                        <span className="shrink-0 text-xs font-medium uppercase tracking-widest text-[#C89B4B]">
                          {items.length} {items.length > 1 ? 'plats' : 'plat'}
                        </span>
                      </div>

                      {category.highlightNotice && (
                        <p className="editorial-body mt-3 inline-flex items-center gap-2.5 rounded-xl border border-[#C89B4B]/35 bg-[#180B0C] px-4 py-2.5 text-xs font-medium text-[#F4ECE1] sm:text-sm">
                          <Clock
                            className="h-4 w-4 shrink-0 text-[#E3BA6A]"
                            aria-hidden="true"
                          />
                          <span>{category.highlightNotice}</span>
                        </p>
                      )}
                    </div>
                  )}

                  {/* Featured Dishes with 4K Individual Photo */}
                  {featuredItems.length > 0 && (
                    <div className="mt-5 grid grid-cols-1 gap-3.5 sm:mt-6 sm:gap-4 md:grid-cols-2">
                      {featuredItems.map((item) => {
                        const hasVariants = Boolean(item.variants && item.variants.length > 0);
                        const hasVegetarianVariant = Boolean(
                          item.isVegetarian || item.variants?.some((variant) => variant.isVegetarian)
                        );
                        const priceLabel = hasVariants
                          ? formatStartingPriceEuro(getItemStartingPrice(item))
                          : formatPriceEuro(item.price);

                        return (
                          <article key={item.id}>
                            <button
                              type="button"
                              data-testid={`menu-item-${item.id}`}
                              onClick={() => openDishModal(item)}
                              aria-label={`Voir la fiche détaillée de ${item.name}`}
                              className="card-studio-hover group flex h-full w-full cursor-pointer items-start justify-between gap-3.5 rounded-2xl border border-[#F4ECE1]/10 bg-[#120A0B] p-3.5 text-left hover:bg-[#170C0E] sm:gap-4 sm:p-5"
                            >
                              <MenuDishThumbnail item={item} />

                              {/* Dish Details */}
                              <div className="min-w-0 flex-1">
                                <div className="flex items-start justify-between gap-3">
                                  <h4 className="min-w-0 flex-1 font-serif text-[15px] font-semibold leading-snug text-[#F4ECE1] transition-colors group-hover:text-[#FFF8EE] sm:text-lg">
                                    {item.name}
                                  </h4>
                                  <span className="shrink-0 whitespace-nowrap text-right font-sans text-sm font-bold tabular-nums text-[#F4ECE1] sm:text-base">
                                    {priceLabel}
                                  </span>
                                </div>

                                <p className="editorial-body mt-1.5 text-[13px] leading-relaxed text-[#DDD5CB] sm:text-sm">
                                  {item.description}
                                </p>

                                {(item.popular ||
                                  item.isHouseSpecialty ||
                                  hasVegetarianVariant ||
                                  hasVariants) && (
                                  <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 sm:mt-3">
                                    {item.isHouseSpecialty && (
                                      <span className="inline-flex items-center gap-1 rounded-full border border-[#D8343B]/45 bg-[#9E1B20]/25 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F4ECE1]">
                                        <Award className="h-3 w-3 text-[#E3BA6A]" />
                                        Spécialité Maison
                                      </span>
                                    )}
                                    {item.popular && (
                                      <span className="inline-flex items-center gap-1 rounded-full border border-[#C89B4B]/35 bg-[#C89B4B]/12 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E3BA6A]">
                                        <Sparkles className="h-3 w-3" />
                                        Plébiscité
                                      </span>
                                    )}
                                    {hasVegetarianVariant && (
                                      <span className="inline-flex items-center gap-1 rounded-full bg-[#1E4635] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F4ECE1]">
                                        <Leaf className="h-3 w-3 text-[#7DC69F]" />
                                        {hasVariants ? 'Option végé' : 'Végétarien'}
                                      </span>
                                    )}
                                    {hasVariants && item.variants && (
                                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-wide text-[#C89B4B]">
                                        <span>{item.variants.length} variantes</span>
                                        <span aria-hidden="true">·</span>
                                        <span className="underline decoration-[#C89B4B]/45 underline-offset-2 transition-colors group-hover:text-[#E3BA6A]">
                                          Choisir
                                        </span>
                                      </span>
                                    )}
                                  </div>
                                )}
                              </div>
                            </button>
                          </article>
                        );
                      })}
                    </div>
                  )}

                  {/* Other Declinations: Airy 1-Col Mobile / 2-Column Editorial List on Desktop */}
                  {compactItems.length > 0 && (
                    <div
                      className={`grid grid-cols-1 gap-x-6 gap-y-2.5 md:grid-cols-2 ${
                        featuredItems.length > 0
                          ? 'mt-5 border-t border-[#F4ECE1]/10 pt-5 sm:mt-6 sm:pt-6'
                          : 'mt-5 sm:mt-6'
                      }`}
                    >
                      {compactItems.map((item) => {
                        const hasVariants = Boolean(item.variants && item.variants.length > 0);
                        const priceLabel = hasVariants
                          ? formatStartingPriceEuro(getItemStartingPrice(item))
                          : formatPriceEuro(item.price);

                        return (
                          <article key={item.id}>
                            <button
                              type="button"
                              data-testid={`menu-item-${item.id}`}
                              onClick={() => openDishModal(item)}
                              aria-label={`Voir la fiche détaillée de ${item.name}`}
                              className="group flex min-h-[64px] h-full w-full cursor-pointer flex-col justify-center rounded-xl border border-[#F4ECE1]/8 bg-[#100809]/90 px-4 py-3.5 text-left transition-all duration-200 hover:border-[#9E1B20]/45 hover:bg-[#170C0E] sm:px-5"
                            >
                              <div className="flex items-start justify-between gap-3 sm:gap-4">
                                <div className="min-w-0 flex-1">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <h4 className="font-serif text-[15px] font-semibold leading-snug text-[#F4ECE1] transition-colors group-hover:text-[#FFF8EE] sm:text-base">
                                      {item.name}
                                    </h4>
                                    {item.isHouseSpecialty && (
                                      <span className="inline-flex items-center gap-1 rounded-full border border-[#D8343B]/45 bg-[#9E1B20]/25 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F4ECE1]">
                                        <Award className="h-2.5 w-2.5 text-[#E3BA6A]" />
                                        Spécialité Maison
                                      </span>
                                    )}
                                    {item.isVegetarian && (
                                      <span className="inline-flex items-center gap-1 rounded-full bg-[#1E4635] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F4ECE1]">
                                        <Leaf className="h-2.5 w-2.5 text-[#7DC69F]" />
                                        Végétarien
                                      </span>
                                    )}
                                  </div>
                                  <p className="editorial-body mt-1 text-[13px] leading-relaxed text-[#DDD5CB] sm:text-sm">
                                    {item.description}
                                  </p>
                                </div>
                                <span className="shrink-0 whitespace-nowrap text-right font-sans text-sm font-bold tabular-nums text-[#F4ECE1] sm:text-base">
                                  {priceLabel}
                                </span>
                              </div>
                            </button>
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Boissons, Apéritifs & Vins Section */}
            {showDrinksSection && boissonsCategory && (
              <div data-testid="menu-category-boissons">
                {boissonsCategory.bannerImage && (
                  <div
                    data-testid="category-banner-boissons"
                    className="relative aspect-[16/10] min-h-[208px] max-h-[380px] w-full overflow-hidden rounded-2xl border border-[#C89B4B]/20 bg-[#0E0708] sm:aspect-[16/9] sm:min-h-[260px] sm:rounded-3xl"
                  >
                    <img
                      src={boissonsCategory.bannerImage}
                      alt={boissonsCategory.bannerAlt ?? boissonsCategory.label}
                      loading="lazy"
                      className="h-full w-full object-cover object-center"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080606]/96 via-[#080606]/80 to-[#080606]/25 sm:via-[#080606]/72 sm:to-[#080606]/10"
                      aria-hidden="true"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080606]/88 via-[#080606]/25 to-transparent sm:from-[#080606]/75 sm:via-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-0 flex flex-col justify-end p-4 sm:justify-center sm:p-10">
                      <div className="max-w-xl">
                        <span className="inline-flex items-center rounded-full border border-[#C89B4B]/35 bg-[#0A0606]/85 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E3BA6A] sm:text-[11px]">
                          {totalDrinkCount} {totalDrinkCount > 1 ? 'références' : 'référence'}
                        </span>
                        <h3 className="mt-2 font-serif text-xl font-bold leading-tight text-[#F4ECE1] sm:mt-3 sm:text-4xl">
                          {boissonsCategory.label}
                        </h3>
                        <p className="editorial-body mt-1.5 text-xs leading-relaxed text-[#E5DDD3] sm:mt-2 sm:text-sm">
                          {boissonsCategory.description}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-6 space-y-8 sm:mt-8 sm:space-y-10">
                  {filteredDrinkSections.map((section) => (
                    <div
                      key={section.id}
                      data-testid={`drink-subsection-${section.id}`}
                      className="rounded-2xl border border-[#F4ECE1]/10 bg-[#100809]/95 p-4 sm:rounded-3xl sm:p-7"
                    >
                      <div className="flex items-center justify-between gap-4 border-b border-[#F4ECE1]/10 pb-3.5">
                        <h4 className="font-serif text-lg font-bold uppercase tracking-[0.08em] text-[#F4ECE1] sm:text-2xl">
                          {section.title}
                        </h4>
                        <span className="shrink-0 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C89B4B]">
                          {section.subgroups.reduce((acc, sg) => acc + sg.items.length, 0)} choix
                        </span>
                      </div>

                      <div className="mt-5 space-y-7">
                        {section.subgroups.map((subgroup) => (
                          <div key={subgroup.id}>
                            {subgroup.title && (
                              <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#F4ECE1]/8 pb-2">
                                <h5 className="font-serif text-base font-semibold text-[#E3BA6A] sm:text-lg">
                                  {subgroup.title}
                                </h5>
                                {subgroup.formatNote && (
                                  <span className="text-xs italic text-[#D8CFC5]/85">
                                    {subgroup.formatNote}
                                  </span>
                                )}
                              </div>
                            )}

                            <ul className="grid grid-cols-1 gap-x-8 gap-y-2 md:grid-cols-2">
                              {subgroup.items.map((entry) => {
                                const isMultiTierPrice = entry.priceDisplay.length > 22;
                                return (
                                  <li
                                    key={entry.code}
                                    data-testid={`drink-item-${entry.code}`}
                                    className={`border-b border-[#F4ECE1]/7 py-2.5 ${
                                      isMultiTierPrice
                                        ? 'flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4'
                                        : 'flex items-baseline justify-between gap-3 sm:gap-4'
                                    }`}
                                  >
                                    <div className="min-w-0 flex-1">
                                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                                        <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C89B4B]">
                                          {entry.code}
                                        </span>
                                        <span className="font-serif text-sm font-semibold text-[#F4ECE1] sm:text-base">
                                          {entry.name}
                                        </span>
                                        {entry.detail && (
                                          <span className="editorial-body text-xs italic text-[#D8CFC5]/85">
                                            ({entry.detail})
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                    <span
                                      className={`shrink-0 font-sans text-xs font-bold tabular-nums text-[#F4ECE1] sm:text-sm ${
                                        isMultiTierPrice
                                          ? 'text-left text-[#E3BA6A] sm:text-right sm:text-[#F4ECE1]'
                                          : 'whitespace-nowrap text-right'
                                      }`}
                                    >
                                      {entry.priceDisplay}
                                    </span>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Legal Alcohol Moderation Notice */}
                <p
                  data-testid="alcohol-legal-notice"
                  className="editorial-body mt-8 text-center text-xs italic text-[#CFC6BC]/75"
                >
                  L’abus d’alcool est dangereux pour la santé, à consommer avec modération.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Dish Detail Modal (2-column photo + variant selector + ingredients & allergens) */}
      <DishDetailModal
        item={selectedDish}
        categoryLabel={selectedDishCategoryLabel}
        initialVariantId={selectedDishVariantId}
        onClose={() => {
          setSelectedDish(null);
          setSelectedDishVariantId(undefined);
        }}
      />
    </section>
  );
};
