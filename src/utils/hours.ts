import type { AllergenId, MenuCategoryId, MenuItem } from '../data/menu';

export interface OpeningSlot {
  openMinutes: number;
  closeMinutes: number;
  label: string;
}

export interface DaySchedule {
  dayIndex: number; // 0 = Dimanche, 1 = Lundi, ..., 6 = Samedi
  name: string;
  closed: boolean;
  slots: OpeningSlot[];
  displayHours: string;
}

export interface ParisOpeningStatus {
  isOpen: boolean;
  statusLabel: string;
  detailLabel: string;
  parisTimeLabel: string;
  currentDayIndex: number;
}

const STANDARD_SLOTS: OpeningSlot[] = [
  { openMinutes: 11 * 60, closeMinutes: 14 * 60 + 30, label: '11h00 – 14h30' },
  { openMinutes: 18 * 60 + 30, closeMinutes: 22 * 60 + 15, label: '18h30 – 22h15' },
];

const SUNDAY_SLOTS: OpeningSlot[] = [
  { openMinutes: 12 * 60, closeMinutes: 14 * 60 + 30, label: '12h00 – 14h30' },
  { openMinutes: 18 * 60 + 30, closeMinutes: 22 * 60 + 15, label: '18h30 – 22h15' },
];

export const WEEKLY_SCHEDULE: DaySchedule[] = [
  {
    dayIndex: 1,
    name: 'Lundi',
    closed: false,
    slots: STANDARD_SLOTS,
    displayHours: '11h00 – 14h30 / 18h30 – 22h15',
  },
  {
    dayIndex: 2,
    name: 'Mardi',
    closed: false,
    slots: STANDARD_SLOTS,
    displayHours: '11h00 – 14h30 / 18h30 – 22h15',
  },
  {
    dayIndex: 3,
    name: 'Mercredi',
    closed: true,
    slots: [],
    displayHours: 'Fermé',
  },
  {
    dayIndex: 4,
    name: 'Jeudi',
    closed: false,
    slots: STANDARD_SLOTS,
    displayHours: '11h00 – 14h30 / 18h30 – 22h15',
  },
  {
    dayIndex: 5,
    name: 'Vendredi',
    closed: false,
    slots: STANDARD_SLOTS,
    displayHours: '11h00 – 14h30 / 18h30 – 22h15',
  },
  {
    dayIndex: 6,
    name: 'Samedi',
    closed: false,
    slots: STANDARD_SLOTS,
    displayHours: '11h00 – 14h30 / 18h30 – 22h15',
  },
  {
    dayIndex: 0,
    name: 'Dimanche',
    closed: false,
    slots: SUNDAY_SLOTS,
    displayHours: '12h00 – 14h30 / 18h30 – 22h15',
  },
];

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

function formatMinutesFr(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return `${hours}h${String(mins).padStart(2, '0')}`;
}

export function getScheduleForDay(dayIndex: number): DaySchedule {
  const found = WEEKLY_SCHEDULE.find((d) => d.dayIndex === dayIndex);
  if (!found) {
    throw new Error(`Invalid dayIndex: ${dayIndex}`);
  }
  return found;
}

export function getParisDateParts(date: Date = new Date()): {
  dayIndex: number;
  hours: number;
  minutes: number;
} {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Paris',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const weekdayPart = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hourStr = parts.find((p) => p.type === 'hour')?.value ?? '12';
  const minuteStr = parts.find((p) => p.type === 'minute')?.value ?? '00';

  const rawHours = Number.parseInt(hourStr, 10);
  const hours = rawHours === 24 ? 0 : rawHours;
  const minutes = Number.parseInt(minuteStr, 10);
  const dayIndex = WEEKDAY_MAP[weekdayPart] ?? 1;

  return { dayIndex, hours, minutes };
}

export function getParisOpeningStatus(date: Date = new Date()): ParisOpeningStatus {
  const { dayIndex, hours, minutes } = getParisDateParts(date);
  const currentMinutes = hours * 60 + minutes;
  const parisTimeLabel = `${String(hours).padStart(2, '0')}h${String(minutes).padStart(2, '0')}`;
  const today = getScheduleForDay(dayIndex);

  if (!today.closed) {
    for (const slot of today.slots) {
      if (currentMinutes >= slot.openMinutes && currentMinutes < slot.closeMinutes) {
        return {
          isOpen: true,
          statusLabel: 'Ouvert actuellement',
          detailLabel: `Service en cours jusqu’à ${formatMinutesFr(slot.closeMinutes)}`,
          parisTimeLabel,
          currentDayIndex: dayIndex,
        };
      }
    }

    const nextSlotToday = today.slots.find((slot) => currentMinutes < slot.openMinutes);
    if (nextSlotToday) {
      return {
        isOpen: false,
        statusLabel: 'Actuellement fermé',
        detailLabel: `Ouvre aujourd’hui à ${formatMinutesFr(nextSlotToday.openMinutes)}`,
        parisTimeLabel,
        currentDayIndex: dayIndex,
      };
    }
  }

  for (let offset = 1; offset <= 7; offset += 1) {
    const nextDayIndex = (dayIndex + offset) % 7;
    const nextSchedule = getScheduleForDay(nextDayIndex);
    if (!nextSchedule.closed && nextSchedule.slots.length > 0) {
      const firstSlot = nextSchedule.slots[0];
      const dayLabel = offset === 1 ? 'demain' : nextSchedule.name.toLowerCase();
      return {
        isOpen: false,
        statusLabel: today.closed ? 'Fermé le mercredi' : 'Actuellement fermé',
        detailLabel: `Réouverture ${dayLabel} à ${formatMinutesFr(firstSlot.openMinutes)}`,
        parisTimeLabel,
        currentDayIndex: dayIndex,
      };
    }
  }

  return {
    isOpen: false,
    statusLabel: 'Actuellement fermé',
    detailLabel: 'Consultez nos horaires d’ouverture',
    parisTimeLabel,
    currentDayIndex: dayIndex,
  };
}

export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export interface MenuFilterOptions {
  category: MenuCategoryId;
  searchQuery: string;
  vegetarianOnly: boolean;
  excludedAllergens?: AllergenId[];
}

export function getMatchingVariants(
  item: MenuItem,
  options: Omit<MenuFilterOptions, 'category'>
) {
  const variants = item.variants;
  if (!variants || variants.length === 0) {
    return [];
  }

  const normalizedQuery = normalizeText(options.searchQuery);
  const excluded = options.excludedAllergens ?? [];

  const dietaryEligible = variants.filter((variant) => {
    if (options.vegetarianOnly && !variant.isVegetarian) {
      return false;
    }
    if (excluded.length > 0 && variant.allergens.some((allergen) => excluded.includes(allergen))) {
      return false;
    }
    return true;
  });

  if (normalizedQuery.length === 0) {
    return dietaryEligible;
  }

  const directMatches = dietaryEligible.filter((variant) => {
    const haystack = normalizeText(
      `${variant.label} ${variant.fullName} ${variant.description} ${variant.ingredients.join(' ')}`
    );
    return haystack.includes(normalizedQuery);
  });

  if (directMatches.length > 0) {
    return directMatches;
  }

  const parentMatchesQuery = normalizeText(`${item.name} ${item.description ?? ''}`).includes(
    normalizedQuery
  );

  return parentMatchesQuery ? dietaryEligible : [];
}

export function filterMenuItems(items: MenuItem[], options: MenuFilterOptions): MenuItem[] {
  const normalizedQuery = normalizeText(options.searchQuery);
  const excluded = options.excludedAllergens ?? [];

  return items.filter((item) => {
    if (options.category !== 'all' && item.category !== options.category) {
      return false;
    }

    if (item.variants && item.variants.length > 0) {
      return getMatchingVariants(item, options).length > 0;
    }

    if (options.vegetarianOnly && !item.isVegetarian) {
      return false;
    }
    if (excluded.length > 0 && item.allergens.some((allergen) => excluded.includes(allergen))) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      const haystack = normalizeText(
        `${item.name} ${item.description ?? ''} ${item.ingredients.join(' ')}`
      );
      return haystack.includes(normalizedQuery);
    }
    return true;
  });
}

export function getItemStartingPrice(item: MenuItem): number {
  if (item.variants && item.variants.length > 0) {
    return Math.min(...item.variants.map((variant) => variant.price));
  }
  return item.price;
}

export function formatPriceEuro(price: number): string {
  return `${price.toFixed(2).replace('.', ',')} €`;
}

export function formatStartingPriceEuro(price: number): string {
  return `Dès ${formatPriceEuro(price)}`;
}
