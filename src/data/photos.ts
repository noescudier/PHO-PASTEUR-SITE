export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  label: string;
  cropClass?: string;
}

/**
 * Ensemble des 19 photographies fournies pour Phó Pasteur.
 * Toutes les références pointent proprement vers /images/...
 */
export const PHOTOS = {
  // Plats (15 photos)
  crepesTonkinoises: '/images/crepes-tonkinoises.jpg',
  soupeRaviolisCrevettes: '/images/soupe-raviolis-crevettes.jpg',
  rizCrevettesSauceTomate: '/images/riz-crevettes.jpg',
  nouillesSauteesCrevettes: '/images/nouilles-sautees-crevettes.jpg',
  soupeTamarinPoissonThai: '/images/soupe-tamarin-poisson.jpg',
  boucheesVapeurBanhBeo: '/images/banh-beo.jpg',
  soupeCanardHerbes: '/images/soupe-canard-herbes.jpg',
  boeufSauteOignons: '/images/boeuf-saute.jpg',
  nouillesCroustillantesMaison: '/images/nouilles-croustillantes-maison.jpg',
  rizTroisTresors: '/images/riz-3-tresors.jpg',
  nemsPorc: '/images/nems.jpg',
  boBun: '/images/bo-bun.jpg',
  rouleauxPrintemps: '/images/rouleaux-printemps.jpg',
  rizBrochettesGrillees: '/images/riz-brochettes.jpg',
  soupeBunBoHue: '/images/bun-bo-hue.jpg',

  // Salle & Façade (4 photos)
  salleFenetre: '/images/salle-fenetre.jpg',
  facadeNuit: '/images/devanture.jpg',
  sallePrincipale: '/images/salle.jpg',
  facadeTerrasse: '/images/facade-terrasse.jpg',
} as const;

/**
 * 4 photographies d'assiettes préparées en cuisine (également présentes à la carte).
 */
export const KITCHEN_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gallery-banh-beo',
    src: PHOTOS.boucheesVapeurBanhBeo,
    alt: 'Mini galettes Bánh bèo de farine de riz cuites à la vapeur, garnies de crevettes séchées, couenne de porc émincée, ciboule et sauce nuoc-mâm',
    label: 'Mini galettes Bánh bèo',
    cropClass: 'object-[50%_58%]',
  },
  {
    id: 'gallery-boeuf-saute',
    src: PHOTOS.boeufSauteOignons,
    alt: 'Émincé de bœuf tendre sauté au wok avec oignons caramélisés et herbes fraîches',
    label: 'Bœuf sauté aux oignons',
    cropClass: 'object-[50%_58%]',
  },
  {
    id: 'gallery-brochettes',
    src: PHOTOS.rizBrochettesGrillees,
    alt: 'Brochettes de bœuf marinées et grillées, riz parfumé, concombre et crudités marinées',
    label: 'Riz aux brochettes de bœuf',
    cropClass: 'object-[50%_58%]',
  },
  {
    id: 'gallery-crevettes-riz',
    src: PHOTOS.rizCrevettesSauceTomate,
    alt: 'Crevettes sautées à la sauce tomate légèrement relevée, oignons et coriandre fraîche',
    label: 'Crevettes sautées sauce piquante',
    cropClass: 'object-[50%_58%]',
  },
];

/**
 * 4 photographies authentiques du restaurant (salle intérieure et devanture rue Gambetta).
 */
export const VENUE_PHOTOS: GalleryPhoto[] = [
  {
    id: 'venue-salle-principale',
    src: PHOTOS.sallePrincipale,
    alt: 'Salle principale de Phó Pasteur aux nappes vert forêt, chaises bois sombre et lustres en bambou',
    label: 'La salle principale',
    cropClass: 'object-center',
  },
  {
    id: 'venue-facade-nuit',
    src: PHOTOS.facadeNuit,
    alt: 'Devanture éclairée de Phó Pasteur en soirée au 2 Rue Gambetta à Neuilly-sur-Marne',
    label: 'Devanture de nuit',
    cropClass: 'object-center',
  },
  {
    id: 'venue-salle-fenetre',
    src: PHOTOS.salleFenetre,
    alt: 'Tables dressées près de la baie vitrée de Phó Pasteur aux murs vert sauge et rideaux verts',
    label: 'Côté baie vitrée',
    cropClass: 'object-center',
  },
  {
    id: 'venue-facade-terrasse',
    src: PHOTOS.facadeTerrasse,
    alt: 'Façade et terrasse extérieure du restaurant vietnamien Phó Pasteur au 2 Rue Gambetta',
    label: 'Façade & terrasse',
    cropClass: 'object-center',
  },
];
