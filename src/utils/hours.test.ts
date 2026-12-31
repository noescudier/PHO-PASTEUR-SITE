import test from 'node:test';
import assert from 'node:assert/strict';
import type { MenuItem } from '../data/menu';
import { KITCHEN_GALLERY_PHOTOS, PHOTOS, VENUE_PHOTOS } from '../data/photos';
import {
  filterMenuItems,
  formatPriceEuro,
  formatStartingPriceEuro,
  getItemStartingPrice,
  getMatchingVariants,
  getParisOpeningStatus,
} from './hours';

const SAMPLE_MENU_ITEMS: MenuItem[] = [
  {
    id: 'nems-famille',
    name: 'Nems (4 pièces)',
    category: 'entrees',
    description: 'Nems croustillants servis avec salade et menthe fraîche — au porc, poulet ou crevettes.',
    price: 5.9,
    popular: true,
    image: PHOTOS.nemsPorc,
    ingredients: ['Galette de riz', 'Porc, poulet ou crevettes', 'Sauce nuoc-mâm'],
    allergens: ['gluten', 'poisson', 'oeufs', 'soja'],
    allergenNotes: { poisson: 'Poisson (nuoc-mâm)' },
    variants: [
      {
        id: 'nems-porc',
        label: 'Porc',
        fullName: 'Nems au porc (4 pièces)',
        description: 'Croustillants, servis avec salade et menthe fraîche',
        price: 5.9,
        popular: true,
        ingredients: ['Galette de riz', 'Porc haché', 'Sauce nuoc-mâm'],
        allergens: ['gluten', 'poisson', 'oeufs', 'soja'],
        allergenNotes: { poisson: 'Poisson (nuoc-mâm)' },
      },
      {
        id: 'nems-crevettes',
        label: 'Crevettes',
        fullName: 'Nems aux crevettes (4 pièces)',
        description: 'Croustillants aux crevettes, servis avec salade et menthe fraîche',
        price: 6.9,
        ingredients: ['Galette de riz', 'Crevettes', 'Sauce nuoc-mâm'],
        allergens: ['crustaces', 'gluten', 'poisson', 'oeufs', 'soja'],
        allergenNotes: { poisson: 'Poisson (nuoc-mâm)' },
      },
    ],
  },
  {
    id: 'pho-pasteur',
    name: 'Phở Pasteur (petit)',
    category: 'soupes',
    description: 'Spécialité de la maison : bouillon parfumé, nouilles de riz, bœuf et herbes fraîches',
    price: 12.9,
    popular: true,
    image: '/images/pho-pasteur.jpg',
    ingredients: ['Bouillon de bœuf mijoté', 'Nouilles de riz', 'Nuoc-mâm'],
    allergens: ['poisson'],
    allergenNotes: { poisson: 'Poisson (nuoc-mâm)' },
  },
  {
    id: 'soupe-bun-bo-hue',
    name: 'Bún bò Huế (Pâte, porc et bœuf)',
    category: 'soupes',
    description: 'Bœuf, porc, pâté et vermicelles de riz dans un bouillon parfumé',
    price: 13.9,
    popular: true,
    image: PHOTOS.soupeBunBoHue,
    ingredients: ['Bouillon citronnelle', 'Vermicelles de riz', 'Nuoc-mâm'],
    allergens: ['poisson', 'crustaces'],
    allergenNotes: { poisson: 'Poisson (nuoc-mâm)' },
  },
  {
    id: 'bo-bun',
    name: 'Bo bun (Nems au poulet / porc)',
    category: 'bobun',
    description: 'Vermicelles de riz, bœuf sauté, crudités, herbes fraîches et nems croustillants',
    price: 12.9,
    popular: true,
    image: PHOTOS.boBun,
    ingredients: ['Vermicelles de riz', 'Bœuf sauté', 'Cacahuètes', 'Sauce nuoc-mâm'],
    allergens: ['arachides', 'gluten', 'poisson', 'soja'],
    allergenNotes: { poisson: 'Poisson (nuoc-mâm)' },
  },
  {
    id: 'vermicelles-famille',
    name: 'Vermicelles',
    category: 'bobun',
    description: 'Vermicelles de riz frais — aux brochettes grillées ou nature.',
    price: 3.0,
    image: '/images/vermicelles-brochettes.jpg',
    ingredients: ['Vermicelles de riz frais'],
    allergens: ['poisson', 'arachides', 'sesame'],
    variants: [
      {
        id: 'vermicelles-brochettes-poulet',
        label: 'Poulet',
        fullName: 'Vermicelles aux brochettes de poulet',
        description: 'Vermicelles de riz, brochettes de poulet grillées',
        price: 12.9,
        ingredients: ['Vermicelles de riz frais', 'Brochettes de poulet', 'Cacahuètes'],
        allergens: ['poisson', 'arachides', 'sesame'],
      },
      {
        id: 'vermicelle-nature',
        label: 'Nature',
        fullName: 'Vermicelle nature',
        description: 'Portion de vermicelles de riz blanc frais nature en accompagnement',
        price: 3.0,
        isVegetarian: true,
        ingredients: ['Vermicelles de riz blanc', 'Eau', 'Sel'],
        allergens: [],
      },
    ],
  },
  {
    id: 'pates-nouilles-sautees-famille',
    name: 'Pâtes / Nouilles sautées',
    category: 'pates',
    description: 'Nouilles sautées au wok — nature au soja, légumes, poulet, porc, bœuf, crevettes ou Spécial Maison.',
    price: 7.0,
    image: PHOTOS.nouillesSauteesCrevettes,
    ingredients: ['Nouilles aux œufs', 'Sauce soja'],
    allergens: ['gluten', 'oeufs', 'soja', 'sesame'],
    variants: [
      {
        id: 'pates-nouilles-nature-soja',
        label: 'Nature au soja',
        fullName: 'Pâtes / nouilles nature au soja',
        description: 'Nouilles sautées au wok à la sauce soja et pousses de soja',
        price: 7.0,
        isVegetarian: true,
        ingredients: ['Nouilles aux œufs', 'Pousses de soja', 'Sauce soja'],
        allergens: ['gluten', 'oeufs', 'soja', 'sesame'],
      },
      {
        id: 'pates-nouilles-sautees-special-maison',
        label: 'Spécial Maison',
        fullName: 'Pâtes / nouilles sautées « Spécial Maison »',
        description: 'Nouilles sautées au wok au bœuf, poulet, crevettes et légumes croquants',
        price: 14.5,
        ingredients: ['Nouilles aux œufs', 'Bœuf, poulet & crevettes', 'Sauce soja & sauce huître'],
        allergens: ['gluten', 'crustaces', 'oeufs', 'soja', 'mollusques', 'sesame'],
      },
    ],
  },
  {
    id: 'riz-nature',
    name: 'Riz nature',
    category: 'riz',
    description: 'Bol de riz blanc parfumé cuit à la vapeur',
    price: 2.5,
    isVegetarian: true,
    image: '/images/riz-boeuf-loc-lac.jpg',
    ingredients: ['Riz blanc parfumé jasmin', 'Eau', 'Cuisson vapeur'],
    allergens: [],
  },
  {
    id: 'cuisses-grenouilles',
    name: 'Cuisses de grenouilles au sel et poivre',
    category: 'viandes',
    description: 'Cuisses de grenouilles dorées au wok, ail frit, sel et poivre concassé',
    price: 14.5,
    isHouseSpecialty: true,
    image: '/images/cuisses-grenouilles.jpg',
    ingredients: ['Cuisses de grenouilles', 'Ail frit', 'Sel & poivre'],
    allergens: ['gluten'],
  },
  {
    id: 'poisson-caramel-ca-kho-to',
    name: 'Poisson au caramel (Cá kho tộ)',
    category: 'poissons',
    description: 'Poisson mijoté en marmite au caramel maison',
    price: 12.9,
    image: '/images/riz-crevettes.jpg',
    ingredients: ['Filets de poisson', 'Caramel maison', 'Nuoc-mâm'],
    allergens: ['poisson'],
  },
  {
    id: 'tofu-saute-sel-poivre',
    name: 'Tofu sauté au sel et poivre',
    category: 'vegans',
    description: 'Cubes de tofu dorés croustillants sautés au sel et poivre',
    price: 10.0,
    isVegetarian: true,
    image: '/images/bo-bun-tofu.jpg',
    ingredients: ['Tofu', 'Ail frit', 'Sauce soja'],
    allergens: ['soja', 'gluten'],
  },
  {
    id: 'fondue-viet-2-personnes',
    name: 'Fondue Viet pour 2 personnes',
    category: 'fondue',
    description: 'Bouillon parfumé à partager',
    price: 60.0,
    image: '/images/pho-pasteur.jpg',
    ingredients: ['Bœuf', 'Crevettes', 'Seiche'],
    allergens: ['crustaces', 'mollusques', 'poisson'],
  },
  {
    id: 'perles-coco',
    name: 'Perles de coco',
    category: 'desserts',
    description: 'Dessert traditionnel vietnamien à la noix de coco',
    price: 4.5,
    image: '/images/perles-de-coco.jpg',
    ingredients: ['Farine de riz gluant', 'Haricots mungo sucrés', 'Noix de coco râpée'],
    allergens: [],
  },
];

test('Monday lunch service at 12:30 Paris time is open until 14h30', () => {
  const status = getParisOpeningStatus(new Date('2026-01-05T11:30:00Z'));
  assert.equal(status.isOpen, true);
  assert.equal(status.statusLabel, 'Ouvert actuellement');
  assert.equal(status.detailLabel, 'Service en cours jusqu’à 14h30');
});

test('Monday afternoon break at 16:00 Paris time reopens at 18h30', () => {
  const status = getParisOpeningStatus(new Date('2026-01-05T15:00:00Z'));
  assert.equal(status.isOpen, false);
  assert.equal(status.detailLabel, 'Ouvre aujourd’hui à 18h30');
});

test('Tuesday late evening at 22:30 Paris time skips Wednesday and announces Thursday 11h00', () => {
  const status = getParisOpeningStatus(new Date('2026-01-06T21:30:00Z'));
  assert.equal(status.isOpen, false);
  assert.equal(status.detailLabel, 'Réouverture jeudi à 11h00');
});

test('Wednesday is closed all day and announces tomorrow at 11h00', () => {
  const status = getParisOpeningStatus(new Date('2026-01-07T12:00:00Z'));
  assert.equal(status.isOpen, false);
  assert.equal(status.statusLabel, 'Fermé le mercredi');
  assert.equal(status.detailLabel, 'Réouverture demain à 11h00');
});

test('Sunday at 11:30 Paris time is closed and opens at 12h00', () => {
  const status = getParisOpeningStatus(new Date('2026-01-11T10:30:00Z'));
  assert.equal(status.isOpen, false);
  assert.equal(status.detailLabel, 'Ouvre aujourd’hui à 12h00');
});

test('Sunday at 19:00 Paris time is open until 22h15', () => {
  const status = getParisOpeningStatus(new Date('2026-01-11T18:00:00Z'));
  assert.equal(status.isOpen, true);
  assert.equal(status.detailLabel, 'Service en cours jusqu’à 22h15');
});

test('menu filtering supports categories, vegetarian toggle, allergen exclusion, and accent-insensitive search', () => {
  const soups = filterMenuItems(SAMPLE_MENU_ITEMS, {
    category: 'soupes',
    searchQuery: '',
    vegetarianOnly: false,
  });
  assert.equal(soups.length, 2);

  const pates = filterMenuItems(SAMPLE_MENU_ITEMS, {
    category: 'pates',
    searchQuery: '',
    vegetarianOnly: false,
  });
  assert.deepEqual(
    pates.map((item) => item.id),
    ['pates-nouilles-sautees-famille']
  );

  const riz = filterMenuItems(SAMPLE_MENU_ITEMS, {
    category: 'riz',
    searchQuery: '',
    vegetarianOnly: true,
  });
  assert.deepEqual(
    riz.map((item) => item.id),
    ['riz-nature']
  );

  const vegNoGluten = filterMenuItems(SAMPLE_MENU_ITEMS, {
    category: 'all',
    searchQuery: '',
    vegetarianOnly: true,
    excludedAllergens: ['gluten'],
  });
  assert.deepEqual(
    vegNoGluten.map((item) => item.id),
    ['vermicelles-famille', 'riz-nature']
  );

  const noFish = filterMenuItems(SAMPLE_MENU_ITEMS, {
    category: 'all',
    searchQuery: '',
    vegetarianOnly: false,
    excludedAllergens: ['poisson'],
  });
  assert.ok(!noFish.some((item) => item.id === 'pho-pasteur'));
  assert.ok(!noFish.some((item) => item.id === 'bo-bun'));
  assert.ok(noFish.some((item) => item.id === 'vermicelles-famille'));
  assert.ok(noFish.some((item) => item.id === 'perles-coco'));

  const searchPho = filterMenuItems(SAMPLE_MENU_ITEMS, {
    category: 'all',
    searchQuery: 'pho',
    vegetarianOnly: false,
  });
  assert.ok(searchPho.some((item) => item.id === 'pho-pasteur'));

  const searchHue = filterMenuItems(SAMPLE_MENU_ITEMS, {
    category: 'all',
    searchQuery: 'bun bo hue',
    vegetarianOnly: false,
  });
  assert.ok(searchHue.some((item) => item.id === 'soupe-bun-bo-hue'));
});

test('family cards compute starting price and match specific variants for search, vegetarian, and allergen filters', () => {
  const nems = SAMPLE_MENU_ITEMS[0];
  const vermicelles = SAMPLE_MENU_ITEMS[4];
  const pates = SAMPLE_MENU_ITEMS[5];

  assert.equal(getItemStartingPrice(nems), 5.9);
  assert.equal(formatStartingPriceEuro(getItemStartingPrice(nems)), 'Dès 5,90 €');
  assert.equal(getItemStartingPrice(vermicelles), 3.0);
  assert.equal(formatStartingPriceEuro(getItemStartingPrice(vermicelles)), 'Dès 3,00 €');

  // Search directly targets the Crevettes variant
  const nemsCrevettesMatch = getMatchingVariants(nems, {
    searchQuery: 'crevettes',
    vegetarianOnly: false,
  });
  assert.deepEqual(
    nemsCrevettesMatch.map((v) => v.id),
    ['nems-crevettes']
  );

  // Shellfish exclusion keeps Porc while excluding Crevettes
  const nemsSansCrustaces = getMatchingVariants(nems, {
    searchQuery: '',
    vegetarianOnly: false,
    excludedAllergens: ['crustaces'],
  });
  assert.deepEqual(
    nemsSansCrustaces.map((v) => v.id),
    ['nems-porc']
  );

  // Vegetarian filter targets only Nature on Vermicelles and Nature au soja on Pâtes
  const vegVermicelles = getMatchingVariants(vermicelles, {
    searchQuery: '',
    vegetarianOnly: true,
  });
  assert.deepEqual(
    vegVermicelles.map((v) => v.id),
    ['vermicelle-nature']
  );

  const vegPates = getMatchingVariants(pates, {
    searchQuery: '',
    vegetarianOnly: true,
  });
  assert.deepEqual(
    vegPates.map((v) => v.id),
    ['pates-nouilles-nature-soja']
  );
});

test('formatPriceEuro formats French currency cleanly', () => {
  assert.equal(formatPriceEuro(12.5), '12,50 €');
  assert.equal(formatPriceEuro(17.9), '17,90 €');
  assert.equal(formatPriceEuro(7), '7,00 €');
});

test('existing public/images photo catalog remains intact', () => {
  const allPhotoValues = Object.values(PHOTOS);
  assert.equal(allPhotoValues.length, 19);
  assert.equal(new Set(allPhotoValues).size, 19);
  for (const photoPath of allPhotoValues) {
    assert.ok(photoPath.startsWith('/images/'));
  }
  assert.equal(KITCHEN_GALLERY_PHOTOS.length, 4);
  assert.equal(VENUE_PHOTOS.length, 4);
});
