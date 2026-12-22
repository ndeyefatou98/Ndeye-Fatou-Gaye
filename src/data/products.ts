import boutiqueAnanasImg from '../assets/images/boutique_ananas.jpg';
import boutiqueArachideImg from '../assets/images/boutique_arachide.jpg';
import boutiqueBaobabImg from '../assets/images/boutique_baobab.jpg';
import boutiqueCeriseImg from '../assets/images/boutique_cerise.jpg';
import boutiqueCocoImg from '../assets/images/boutique_coco.jpg';
import boutiqueDankImg from '../assets/images/boutique_dank.jpg';
import boutiqueDarkasseImg from '../assets/images/boutique_darkasse.jpg';
import boutiqueGingembreImg from '../assets/images/boutique_gingembre.jpg';
import boutiqueNdiirImg from '../assets/images/boutique_ndiir.jpg';
import boutiqueOrangeImg from '../assets/images/boutique_orange.jpg';
import boutiqueSidemeMaliImg from '../assets/images/boutique_sideme_mali.jpg';
import boutiqueSoumpouImg from '../assets/images/boutique_soumpou.jpg';
import catCueillettesImg from '../assets/images/cat_cueillettes_sauvages_1796821963644.jpg';
import catFruitsFraisImg from '../assets/images/cat_fruits_frais_1796821963766.jpg';
import coffretAmandeTerroirImg from '../assets/images/coffret_amande_terroir_1797799481542.jpg';
import coffretBissapDattesImg from '../assets/images/coffret_bissap_dattes_1797799868658.jpg';
import coffretCocoTrioImg from '../assets/images/coffret_coco_trio_1797799481038.jpg';
import coffretCroquantFruitsImg from '../assets/images/coffret_croquant_fruits_1797799868127.jpg';
import coffretDakharSidemNoixImg from '../assets/images/coffret_dakhar_sidem_noix_1797800158938.jpg';
import coffretGateauCocoImg from '../assets/images/coffret_gateau_coco_1797799481098.jpg';
import coffretGourmandNoixImg from '../assets/images/coffret_hex_bois_sandika_v2_1797941572057.jpg';
import coffretKraftDuoSandikaImg from '../assets/images/coffret_kraft_duo_sandika_1797944048843.jpg';
import coffretPauseAtayaCocoImg from '../assets/images/coffret_pause_ataya_coco_1797800158003.jpg';
import coffretPrestigeCajouFruitsImg from '../assets/images/coffret_vert_or_sandika_v2_1797941575129.jpg';
import coffretPrestigeDouceursImg from '../assets/images/coffret_prestige_douceurs_1797799868087.jpg';
import coffretSandikaPlateauImg from '../assets/images/coffret_plateau_sandika_v2_1797941570487.jpg';
import coffretSaveursNoixImg from '../assets/images/coffret_saveurs_noix_1797799866266.jpg';
import coffretTerroirNdirImg from '../assets/images/coffret_kraft_ruban_sandika_v2_1797941573984.jpg';
import coffretTourNoireSandikaImg from '../assets/images/coffret_tour_noire_sandika_1797944049454.jpg';
import coffretTrioMarbreSandikaImg from '../assets/images/coffret_trio_marbre_sandika_1797944047757.jpg';
import fruitPanierTerangaImg from '../assets/images/fruit_panier_teranga_1796738199556.jpg';
import heroSandikaHarvestImg from '../assets/images/hero_sandika_harvest_1796738198439.jpg';
import maddCasamanceCleanImg from '../assets/images/madd_casamance_clean_1797846836145.jpg';
import panierFamilleGenereuxImg from '../assets/images/panier_famille_genereux_1797600106992.jpg';
import panierGourmandDuosImg from '../assets/images/panier_gourmand_duos_1797801459666.jpg';
import panierJusVitaliteImg from '../assets/images/panier_jus_vitalite_1796824752816.jpg';
import panierNdiambourImg from '../assets/images/panier_ndiambour_decouverte_1796824751469.jpg';
import panierNdiggelSandikaImg from '../assets/images/panier_ndiggel_sandika.jpg';
import panierPrestigeMamanImg from '../assets/images/panier_prestige_maman_1796824751019.jpg';
import panierRoyalSandikaImg from '../assets/images/panier_royal_sandika_1797801457891.jpg';
import panierTerroirLuxeImg from '../assets/images/panier_terroir_luxe_1797848562083.jpg';
import panierTrioAbondanceImg from '../assets/images/panier_trio_abondance_sandika.jpg';
import panierVitaminesSoleilImg from '../assets/images/panier_vitamines_soleil_1797600106476.jpg';
import { Product, ProductCategory } from '../types/shop';

export const SANDIKA_LOGO_PATH = '/assets/aistudio/image_4f6ad148.png';

export const HERO_SANDIKA_IMAGE = {
  src: '/assets/aistudio/image_b151ed88.webp',
  alt: 'Panier tressé rempli de mangues Kent, corossol, madd de Casamance et papaye fraîche du marché Sandika',
};

export const PRODUCTS: Product[] = [
  {
    id: 'mangue-kent-senegal',
    slug: 'mangue-kent-senegal',
    name: 'Mangues Kent de Casamance · 2kg',
    wolofName: 'Mango Kent bu neex',
    category: 'Fruits frais',
    origin: 'Niayes · Casamance',
    seasonText: 'Pleine saison',
    priceXof: 3500,
    statusText: 'Pleine saison',
    shortDescription: 'Lot 2 kg · env. 4 à 5 fruits · Prêt à offrir',
    story:
      'Cueillies à maturité sur l’arbre dans les vergers de Casamance et des Niayes, nos mangues Kent arrivent dès l’aube au marché Sandika de Pikine. Chair fondante sans fibres et parfum intense.',
    harvestWindow: 'Mai — Août (Arrivages quotidiens)',
    packingDetails: 'Caisse ventilée 2 kg ou 5 kg triée à la main',
    imageSrc: '/assets/aistudio/image_ad4d6464.jpg',
    imageAlt:
      'Mangues Kent mûres du Sénégal rouges et dorées avec demi-mangue coupée en dés juteux et feuilles fraîches',
    variants: [
      {
        id: 'lot-2kg',
        label: 'Lot Dégustation',
        weightLabel: '2 kg · env. 4 à 5 fruits',
        swatchHex: '#E64815',
      },
      {
        id: 'caisse-5kg',
        label: 'Caisse Famille',
        weightLabel: '5 kg · env. 10 fruits',
        swatchHex: '#F4A918',
        priceDeltaXof: 3000,
      },
    ],
  },
  {
    id: 'corossol-thies',
    slug: 'corossol-thies',
    name: 'Corossol de Thiès',
    wolofName: 'Corossol bu tooy',
    category: 'Fruits frais',
    origin: 'Thiès · Sébikotane',
    seasonText: 'Récolte du jour',
    priceXof: 3000,
    statusText: 'Récolte du jour',
    shortDescription: 'La pièce · env. 1kg · Chair blanche crémeuse',
    story:
      'Cultivé sans traitement dans la région de Thiès, le corossol séduit par sa chair blanche onctueuse, légèrement acidulée, parfaite nature ou en jus frais.',
    harvestWindow: 'Toute l’année',
    packingDetails: 'Protection individuelle antichoc en papier kraft',
    imageSrc: '/assets/aistudio/image_07097519.jpg',
    imageAlt: 'Corossol vert frais entier et coupé en deux révélant sa pulpe blanche crémeuse',
    variants: [
      {
        id: 'piece-1kg',
        label: 'La pièce',
        weightLabel: 'env. 1 kg',
        swatchHex: '#4E8F24',
      },
      {
        id: 'lot-2-pieces',
        label: 'Lot 2 pièces',
        weightLabel: 'env. 2 kg',
        swatchHex: '#2F6613',
        priceDeltaXof: 2500,
      },
    ],
  },
  {
    id: 'madd-casamance',
    slug: 'madd-casamance',
    name: 'Madd de Casamance',
    wolofName: 'Màdd bu Casamance',
    category: 'Cueillettes sauvages',
    origin: 'Ziguinchor · Kolda',
    seasonText: 'Sélectionné',
    priceXof: 2500,
    statusText: 'Sélectionné',
    shortDescription: 'Le sachet · 1kg · Gousses mûres à point',
    story:
      'Venu directement des forêts de Casamance, le Madd est l’un des fruits les plus demandés au marché Sandika de Pikine. Gousses lourdes et juteuses, prêtes à savourer.',
    harvestWindow: 'Avril — Août',
    packingDetails: 'Sachet alimentaire scellé + sel-piment en option',
    imageSrc: maddCasamanceCleanImg,
    imageAlt:
      'Madd de Casamance entier et ouvert montrant sa pulpe dorée orangée',
    variants: [
      {
        id: 'sachet-1kg',
        label: 'Le sachet 1 kg',
        weightLabel: '1 kg · 5 à 7 gousses',
        swatchHex: '#E09214',
      },
      {
        id: 'seau-2-5kg',
        label: 'Seau Famille',
        weightLabel: '2,5 kg · 14 gousses',
        swatchHex: '#B86E08',
        priceDeltaXof: 3500,
      },
    ],
  },
  {
    id: 'ditakh-frais-cayor',
    slug: 'ditakh-frais-cayor',
    name: 'Ditakh frais du Cayor',
    wolofName: 'Ditax bu neex',
    category: 'Cueillettes sauvages',
    origin: 'Thiès · Cayor',
    seasonText: 'Prêt à savourer',
    priceXof: 2000,
    statusText: 'Prêt à savourer',
    shortDescription: 'Le panier · env. 1kg · Pulpe vert émeraude',
    story:
      'Récolté sur les arbres du Cayor, le Ditakh est sélectionné avec soin pour sa coque intacte et sa chair verte sucrée-acidulée très riche en vitamine C.',
    harvestWindow: 'Décembre — Avril',
    packingDetails: 'Panier aéré doublé de papier kraft alimentaire',
    imageSrc: '/assets/aistudio/image_e4224f3f.jpg',
    imageAlt:
      'Fruits frais de Ditakh du Cayor entiers et ouverts montrant la pulpe vert émeraude',
    variants: [
      {
        id: 'panier-1kg',
        label: 'Panier 1 kg',
        weightLabel: '1 kg · Calibre supérieur',
        swatchHex: '#4E8F24',
      },
      {
        id: 'panier-3kg',
        label: 'Grand Panier 3 kg',
        weightLabel: '3 kg · Format Famille',
        swatchHex: '#2F6613',
        priceDeltaXof: 3500,
      },
    ],
  },
  {
    id: 'panier-teranga-diaspora',
    slug: 'panier-teranga-diaspora',
    name: 'Panier Teranga Diaspora',
    wolofName: 'Mbagg u Teranga',
    category: 'Paniers Diaspora',
    origin: 'Marché Sandika · Pikine',
    seasonText: 'Pleine saison',
    priceXof: 14500,
    statusText: 'Photo WhatsApp incluse',
    shortDescription: 'Panier tressé · env. 8kg · Assortiment complet famille',
    story:
      'Conçu spécialement pour les Sénégalais de la diaspora souhaitant gâter leurs proches à Pikine, Guédiawaye ou Dakar : mangues Kent, papaye, bananes, citrons verts et bissap, avec photo de remise sur WhatsApp.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: 'Panier tressé + mot personnalisé + photo WhatsApp',
    imageSrc: fruitPanierTerangaImg,
    imageAlt:
      'Panier Teranga tressé rempli de mangues Kent, papayes, bananes, citrons verts et fleurs de bissap',
    variants: [
      {
        id: 'teranga-8kg',
        label: 'Panier Teranga 8 kg',
        weightLabel: '8 kg · 5 à 6 variétés',
        swatchHex: '#E64815',
      },
      {
        id: 'teranga-14kg',
        label: 'Grand Panier Keur Gui',
        weightLabel: '14 kg · Grande famille',
        swatchHex: '#3D7A1C',
        priceDeltaXof: 8500,
      },
    ],
  },
  {
    id: 'solom-senegal',
    slug: 'solom-senegal',
    name: 'Solom',
    wolofName: 'Solom bu neex',
    category: 'Cueillettes sauvages',
    origin: 'Casamance · Kolda',
    seasonText: 'Douce & sucrée',
    priceXof: 1500,
    statusText: 'Douce & sucrée',
    shortDescription: 'Le sachet 1,2kg · Coque velours & pulpe sucrée',
    story:
      'Très apprécié au Sénégal pour sa coque noire veloutée qui renferme une pulpe orangée sucrée et légèrement acidulée, notre Solom est trié grain par grain au stand Sandika de Pikine.',
    harvestWindow: 'Décembre — Mai',
    packingDetails: 'Sachet alimentaire scellé 1,2 kg ou format export 2,5 kg',
    imageSrc: '/assets/aistudio/solom_86887243.jpg',
    imageAlt:
      'Fruits frais de Solom à coque noire veloutée et pulpe orangée sucrée',
    variants: [
      {
        id: 'sachet-1kg-solom',
        label: 'Le sachet 1,2 kg',
        weightLabel: 'Le sachet 1,2kg',
        swatchHex: '#3B2C26',
      },
      {
        id: 'lot-2-5kg-solom',
        label: 'Grand Format 2,5 kg',
        weightLabel: '2,5 kg · Format Famille & Export',
        swatchHex: '#D97B29',
        priceDeltaXof: 2500,
      },
    ],
  },
  {
    id: 'bissap-baobab-bouye',
    slug: 'bissap-baobab-bouye',
    name: 'Coffret Saveurs & Noix',
    wolofName: 'Kofre u Buy, Bisaab ak Gerte',
    category: 'Édition Export',
    origin: 'Louga · Kaolack · Dakar',
    seasonText: 'Prêt à déguster',
    priceXof: 2500,
    statusText: 'Prêt à déguster',
    shortDescription: 'Amandes, cajou, gâteau guerté, mangues séchées, bissap confit & bouye',
    story:
      'Un coffret prêt à savourer à tout moment : amandes et noix de cajou grillées, gâteau guerté caramélisé, lamelles de mangues séchées, pétales de bissap confits et cubes de bouye fondants.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: 'Coffret kraft compartimenté prêt à offrir',
    imageSrc: coffretSaveursNoixImg,
    imageAlt: 'Coffret kraft compartimenté prêt à manger garni d’amandes grillées, noix de cajou, gâteau guerté, mangues séchées, bissap confit et cubes de bouye',
    variants: [
      {
        id: 'duo-750g',
        label: 'Coffret Dégustation',
        weightLabel: '6 douceurs prêtes à manger',
        swatchHex: '#9C1D35',
      },
      {
        id: 'coffret-export-2kg',
        label: 'Coffret Export 2 kg',
        weightLabel: '1 kg Bissap + 1 kg Bouye',
        swatchHex: '#6E1224',
        priceDeltaXof: 4000,
      },
    ],
  },
  {
    id: 'panier-vitamines-dakar',
    slug: 'panier-vitamines-dakar',
    name: 'Panier Vitamines de Pikine',
    wolofName: 'Mbagg u Pikine tey',
    category: 'Paniers Diaspora',
    origin: 'Marché Sandika · Pikine',
    seasonText: 'Prêt à savourer',
    priceXof: 9500,
    statusText: 'Prêt à savourer',
    shortDescription: 'Le panier · env. 5kg · Fruits frais mélangés',
    story:
      'L’essentiel quotidien des familles à Dakar et Pikine : 3 mangues Kent, 1 papaye Solo, un sachet de madd, des ditakh et des citrons verts fraîchement débarqués au stand Sandika.',
    harvestWindow: 'Toute l’année',
    packingDetails: 'Panier de marché réutilisable livré en 2 h à Dakar',
    imageSrc: heroSandikaHarvestImg,
    imageAlt:
      'Panier garni de fruits de saison sénégalais mangues papayes madd et ditakh',
    variants: [
      {
        id: 'panier-5kg',
        label: 'Panier 5 kg',
        weightLabel: '5 kg · Foyer 2 à 4 pers.',
        swatchHex: '#3D7A1C',
      },
      {
        id: 'panier-9kg',
        label: 'Panier 9 kg',
        weightLabel: '9 kg · Grande famille',
        swatchHex: '#E64815',
        priceDeltaXof: 6500,
      },
    ],
  },
  {
    id: 'ananas-victoria-casamance',
    slug: 'ananas-victoria-casamance',
    name: 'Toll (fruit sauvage)',
    wolofName: 'Toll bu neex',
    category: 'Cueillettes sauvages',
    origin: 'Casamance · Saloum',
    seasonText: 'Pleine saison',
    priceXof: 1500,
    statusText: 'Pleine saison',
    shortDescription: 'Le lot · env. 1,2kg · Fruits jaunes parfumés',
    story:
      'Fruit sauvage emblématique du Sénégal, le toll séduit par sa chair acidulée et rafraîchissante. Trié chaque matin au stand N° 18 du marché Sandika pour ses fruits bien mûrs et parfumés.',
    harvestWindow: 'Selon arrivages de saison',
    packingDetails: 'Sachet aéré 1,2 kg ou lot de 3 sachets',
    imageSrc: boutiqueAnanasImg,
    imageAlt: 'Fruits de toll frais jaunes-orangés du Sénégal avec leurs tiges naturelles',
    variants: [
      {
        id: 'piece-1-2kg',
        label: 'Le lot',
        weightLabel: 'env. 1,2 kg',
        swatchHex: '#F4A918',
      },
      {
        id: 'lot-3-ananas',
        label: 'Lot 3 sachets',
        weightLabel: 'env. 3,6 kg',
        swatchHex: '#E64815',
        priceDeltaXof: 2500,
      },
    ],
  },
  {
    id: 'goyave-rose-niayes',
    slug: 'goyave-rose-niayes',
    name: 'Goyave rose des Niayes',
    wolofName: 'Guyaab bu xonq',
    category: 'Fruits frais',
    origin: 'Niayes · Sangalkam',
    seasonText: 'Récolte du jour',
    priceXof: 2000,
    statusText: 'Récolte du jour',
    shortDescription: 'Le panier · env. 1kg · Chair rose parfumée',
    story:
      'Cueillies à la rosée dans les vergers de Sangalkam, nos goyaves roses embaument tout le panier dès l’ouverture. Idéales fraîches ou en jus vitaminé.',
    harvestWindow: 'Novembre — Mars',
    packingDetails: 'Barquette aérée de 1 kg ou 2 kg',
    imageSrc: '/assets/aistudio/image_13b6d23f.jpg',
    imageAlt: 'Goyaves roses fraîches entières et coupées montrant leur chair rose parfumée',
    variants: [
      {
        id: 'panier-1kg-goyave',
        label: 'Panier 1 kg',
        weightLabel: '1 kg · 6 à 8 fruits',
        swatchHex: '#E64815',
      },
      {
        id: 'panier-2kg-goyave',
        label: 'Panier 2 kg',
        weightLabel: '2 kg · Format Famille',
        swatchHex: '#C9380C',
        priceDeltaXof: 1800,
      },
    ],
  },
  {
    id: 'coco-trio-senegal',
    slug: 'coco-trio-senegal',
    name: 'Coco Lait, Coco Gingembre & Coco Menthe',
    wolofName: 'Koko Lait, Jinjer ak Naanaa',
    category: 'Édition Export',
    origin: 'Dakar · Sénégal',
    seasonText: 'Fabrication artisanale',
    priceXof: 3000,
    statusText: 'Sélectionné',
    shortDescription: 'Trio · 3 sachets gourmands · Prêt à savourer ou exporter',
    story:
      'Lamelles de noix de coco croquantes délicatement enrobées selon trois recettes sénégalaises irrésistibles : douceur au lait (Coco Lait), caractère épicé (Coco Gingembre) et fraîcheur végétale (Coco Menthe).',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: '3 sachets scellés (Lait, Gingembre, Menthe)',
    imageSrc: coffretCocoTrioImg,
    imageAlt:
      'Coffret kraft compartimenté garni de lamelles de coco lait, coco gingembre et coco menthe avec menthe fraîche',
    variants: [
      {
        id: 'trio-3-sachets',
        label: 'Trio 3 saveurs',
        weightLabel: '3 sachets · Lait, Gingembre & Menthe',
        swatchHex: '#E5C675',
      },
      {
        id: 'lot-6-sachets-export',
        label: 'Lot Export 6 sachets',
        weightLabel: '6 sachets assortis · format voyage',
        swatchHex: '#3B7A21',
        priceDeltaXof: 2500,
      },
    ],
  },
  {
    id: 'gingembre-citron-sandika',
    slug: 'gingembre-citron-sandika',
    name: 'Coffret Croquant Gingembre & Fruits',
    wolofName: 'Kofre u Jinjer ak Meññeef',
    category: 'Édition Export',
    origin: 'Casamance · Dakar',
    seasonText: 'Prêt à déguster',
    priceXof: 2500,
    statusText: 'Prêt à déguster',
    shortDescription: 'Gingembre confit, ananas séché, coco toasté, cajou, figues & gâteau guerté',
    story:
      'Un coffret croquant et énergisant prêt à croquer dès l’ouverture : lamelles de gingembre confit, rondelles d’ananas séché, copeaux de coco dorés, noix de cajou grillées, figues moelleuses et gâteau guerté caramélisé.',
    harvestWindow: 'Toute l’année',
    packingDetails: 'Coffret kraft compartimenté hermétique',
    imageSrc: coffretCroquantFruitsImg,
    imageAlt: 'Coffret kraft compartimenté garni de gingembre confit, ananas séché, copeaux de coco toasté, noix de cajou, figues et gâteau guerté',
    variants: [
      {
        id: 'duo-1-5kg',
        label: 'Coffret Croquant',
        weightLabel: '6 assortiments prêts à croquer',
        swatchHex: '#3B7A21',
      },
      {
        id: 'duo-3kg',
        label: 'Format Famille 3 kg',
        weightLabel: '2 kg citrons + 1 kg gingembre',
        swatchHex: '#193B17',
        priceDeltaXof: 2200,
      },
    ],
  },
  {
    id: 'panier-ndiambour-decouverte',
    slug: 'panier-ndiambour-decouverte',
    name: 'Panier Découverte du Marché',
    wolofName: 'Mbagg u Découverte',
    category: 'Paniers Diaspora',
    origin: 'Marché Sandika · Pikine',
    seasonText: 'Pleine saison',
    priceXof: 7500,
    statusText: 'Idéal petit foyer',
    shortDescription: 'Panier tressé · env. 4kg · Mangues, ananas, bananes & citrons',
    story:
      'Un panier généreux et accessible pour se faire plaisir à Dakar ou envoyer une attention spontanée à un proche : mangues Kent, ananas Victoria, bananes douces et citrons verts.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: 'Panier tressé 4 kg + mot personnalisé offert',
    imageSrc: panierNdiambourImg,
    imageAlt:
      'Panier tressé sénégalais rempli de mangues Kent, ananas Victoria, bananes douces et citrons verts',
    variants: [
      {
        id: 'decouverte-4kg',
        label: 'Panier 4 kg',
        weightLabel: '4 kg · 4 variétés fraîches',
        swatchHex: '#F4A918',
      },
      {
        id: 'decouverte-8kg',
        label: 'Double Panier 8 kg',
        weightLabel: '8 kg · Format Famille',
        swatchHex: '#E64815',
        priceDeltaXof: 6000,
      },
    ],
  },
  {
    id: 'panier-prestige-maman',
    slug: 'panier-prestige-maman',
    name: 'Panier Prestige « Spécial Yaay »',
    wolofName: 'Mbagg u Yaay ak Teranga',
    category: 'Paniers Diaspora',
    origin: 'Marché Sandika · Pikine',
    seasonText: 'Édition Cérémonie',
    priceXof: 22000,
    statusText: 'Photo WhatsApp incluse',
    shortDescription: 'Grand panier ruban · env. 12kg · Récolte prestige & fleurs',
    story:
      'Notre plus beau panier cadeau avec ruban en satin et carte calligraphiée : mangues Kent, papaye Solo, corossol de Thiès, ananas Victoria, oranges douces et fleurs d’hibiscus. Remise avec preuve photo WhatsApp.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: 'Grand panier rubané 12 kg + carte + livraison offerte Dakar',
    imageSrc: panierPrestigeMamanImg,
    imageAlt:
      'Grand panier cadeau sénégalais noué d’un ruban terracotta rempli de mangues, papayes, corossol, ananas et hibiscus',
    variants: [
      {
        id: 'prestige-12kg',
        label: 'Panier Prestige 12 kg',
        weightLabel: '12 kg · Livraison offerte Dakar',
        swatchHex: '#C94A14',
      },
      {
        id: 'prestige-royal-18kg',
        label: 'Corbeille Royale 18 kg',
        weightLabel: '18 kg · Spécial Fête & Tabaski',
        swatchHex: '#8E2806',
        priceDeltaXof: 9000,
      },
    ],
  },
  {
    id: 'panier-saveurs-sauvages',
    slug: 'panier-saveurs-sauvages',
    name: 'Panier Saveurs Sauvages du Terroir',
    wolofName: 'Mbagg u Áll bi',
    category: 'Paniers Diaspora',
    origin: 'Casamance · Cayor · Saloum',
    seasonText: 'Récolte rare',
    priceXof: 8500,
    statusText: '100 % Cueillettes',
    shortDescription: 'Panier tressé · env. 4,5kg · Ditakh, Madd, Dakhar & Bouye',
    story:
      'Le panier préféré des amoureux des fruits authentiques du Sénégal : ditakh vert du Cayor, gousses de madd de Casamance, tamarin sucré du Saloum et pains de singe (bouye).',
    harvestWindow: 'Selon arrivages de saison',
    packingDetails: 'Panier tressé 4,5 kg avec sachets séparés + sel-piment',
    imageSrc: panierTerroirLuxeImg,
    imageAlt:
      'Panier tressé lumineux garni de madd de Casamance, ditakh verts, tamarin dakhar, bouye et fleurs de bissap',
    variants: [
      {
        id: 'sauvage-4-5kg',
        label: 'Panier Terroir 4,5 kg',
        weightLabel: '4,5 kg · 4 cueillettes sauvages',
        swatchHex: '#3B7A21',
      },
      {
        id: 'sauvage-8kg',
        label: 'Grand Panier Terroir 8 kg',
        weightLabel: '8 kg · Format Famille',
        swatchHex: '#193B17',
        priceDeltaXof: 6500,
      },
    ],
  },
  {
    id: 'panier-jus-vitalite',
    slug: 'panier-jus-vitalite',
    name: 'Panier Jus & Vitalité Maison',
    wolofName: 'Mbagg u Ndox mi neex',
    category: 'Paniers Diaspora',
    origin: 'Marché Sandika · Pikine',
    seasonText: 'Prêt à presser',
    priceXof: 11000,
    statusText: 'Spécial Jus Maison',
    shortDescription: 'Panier 6 kg · Corossol, Bissap, Gingembre, Citrons & Ananas',
    story:
      'Tout le nécessaire dans un seul panier pour préparer vos grands pichets de bissap, gnamakoudji et jus de corossol-ananas maison avec de la menthe fraîche et des citrons verts.',
    harvestWindow: 'Toute l’année',
    packingDetails: 'Panier tressé 6 kg + calices de bissap triés',
    imageSrc: panierJusVitaliteImg,
    imageAlt:
      'Panier sénégalais garni de corossol, ananas, gingembre, citrons verts, menthe fraîche et fleurs de bissap',
    variants: [
      {
        id: 'vitalite-6kg',
        label: 'Panier Jus 6 kg',
        weightLabel: '6 kg · env. 10 litres de jus',
        swatchHex: '#9C1D35',
      },
      {
        id: 'vitalite-11kg',
        label: 'Format Réception 11 kg',
        weightLabel: '11 kg · env. 20 litres de jus',
        swatchHex: '#6E1224',
        priceDeltaXof: 8000,
      },
    ],
  },
  {
    id: 'sideme-senegal',
    slug: 'sideme-senegal',
    name: 'Sidème',
    wolofName: 'Sidém bu neex',
    category: 'Cueillettes sauvages',
    origin: 'Louga · Ferlo',
    seasonText: 'Sélectionné',
    priceXof: 1000,
    statusText: 'Sélectionné',
    shortDescription: 'Sachet de 500g · Petits fruits ambrés croquants',
    story:
      'Récoltés dans le Ferlo et autour de Louga, nos Sidèm séduisent par leur peau lisse couleur caramel-ambre et leur goût doux et parfumé, parfaits à déguster nature ou en farine traditionnelle.',
    harvestWindow: 'Décembre — Avril',
    packingDetails: 'Sachet alimentaire scellé 500 g ou format famille 2,5 kg',
    imageSrc: '/assets/aistudio/sideme_29fcc764.jpg',
    imageAlt:
      'Fruits frais de Sidèm ambrés et brillants du Sénégal',
    variants: [
      {
        id: 'sachet-1kg-sideme',
        label: 'Sachet de 500 g',
        weightLabel: 'Sachet de 500g',
        swatchHex: '#C96A27',
      },
      {
        id: 'lot-2-5kg-sideme',
        label: 'Lot Famille 2,5 kg',
        weightLabel: '2,5 kg · Format Famille & Export',
        swatchHex: '#8E4312',
        priceDeltaXof: 2500,
      },
    ],
  },
  {
    id: 'orange-senegal',
    slug: 'orange-senegal',
    name: 'Orange fraîche',
    wolofName: 'Soraas bu neex',
    category: 'Fruits frais',
    origin: 'Niayes · Casamance',
    seasonText: 'Juteuse & sucrée',
    priceXof: 1500,
    statusText: 'Juteuse & sucrée',
    shortDescription: 'Le kg · env. 5 à 6 fruits · Parfaite à presser',
    story:
      'Cueillies bien mûres dans les vergers des Niayes et de Casamance, nos oranges séduisent par leur jus abondant, sucré et parfumé, idéales au petit-déjeuner ou en jus frais maison.',
    harvestWindow: 'Toute l’année',
    packingDetails: 'Filet aéré 1 kg ou lot famille 3 kg trié à la main',
    imageSrc: boutiqueOrangeImg,
    imageAlt:
      'Oranges fraîches dorées avec feuilles vertes et une orange coupée en deux bien juteuse',
    variants: [
      {
        id: 'orange-1kg',
        label: 'Le kg',
        weightLabel: '1 kg · env. 5 à 6 fruits',
        swatchHex: '#F48C14',
      },
      {
        id: 'orange-3kg',
        label: 'Lot Famille 3 kg',
        weightLabel: '3 kg · Spécial jus frais',
        swatchHex: '#D96B08',
        priceDeltaXof: 2500,
      },
    ],
  },
  {
    id: 'sideme-mali-senegal',
    slug: 'sideme-mali-senegal',
    name: 'Sidème Mali',
    wolofName: 'Sidém bu Mali',
    category: 'Cueillettes sauvages',
    origin: 'Mali · Marché Sandika',
    seasonText: 'Douce & poudreuse',
    priceXof: 1500,
    statusText: 'Douce & poudreuse',
    shortDescription: 'Sachet de 500g · Petites étoiles de sidème moulées',
    story:
      'Grand classique très recherché au marché Sandika, le Sidème Mali est préparé à partir de poudre de jujube finement tamisée et moulée en jolies petites étoiles fondantes et sucrées-acidulées.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: 'Sachet alimentaire scellé 500 g ou format famille 1,5 kg',
    imageSrc: boutiqueSidemeMaliImg,
    imageAlt:
      'Sidème Mali traditionnel moulé en petites étoiles beiges dorées fondantes',
    variants: [
      {
        id: 'sideme-mali-500g',
        label: 'Sachet de 500 g',
        weightLabel: 'Sachet de 500g',
        swatchHex: '#D2A66D',
      },
      {
        id: 'sideme-mali-1-5kg',
        label: 'Lot Famille 1,5 kg',
        weightLabel: '1,5 kg · Format Famille & Export',
        swatchHex: '#A6783F',
        priceDeltaXof: 2500,
      },
    ],
  },
  {
    id: 'soumpou-senegal',
    slug: 'soumpou-senegal',
    name: 'Soumpou (Sump)',
    wolofName: 'Sump bu neex',
    category: 'Cueillettes sauvages',
    origin: 'Ferlo · Louga',
    seasonText: 'Trésor du terroir',
    priceXof: 1500,
    statusText: 'Trésor du terroir',
    shortDescription: 'Sachet de 500g · Dattes du désert au goût caramélisé',
    story:
      'Fruit sauvage emblématique du Ferlo et de la région de Louga, le Soumpou (Sump) est apprécié pour sa pulpe brune naturellement sucrée au goût légèrement caramélisé.',
    harvestWindow: 'Décembre — Mai',
    packingDetails: 'Sachet alimentaire scellé 500 g ou format famille 1,5 kg',
    imageSrc: boutiqueSoumpouImg,
    imageAlt:
      'Fruits secs de Soumpou (sump) dorés et ambrés récoltés au Sénégal',
    variants: [
      {
        id: 'soumpou-500g',
        label: 'Sachet de 500 g',
        weightLabel: 'Sachet de 500g',
        swatchHex: '#C59A5B',
      },
      {
        id: 'soumpou-1-5kg',
        label: 'Lot Famille 1,5 kg',
        weightLabel: '1,5 kg · Format Famille & Export',
        swatchHex: '#8E6734',
        priceDeltaXof: 2500,
      },
    ],
  },
  {
    id: 'papaye-locale-niayes',
    slug: 'papaye-locale-niayes',
    name: 'Papaye locale',
    wolofName: 'Papaye bu neex',
    category: 'Fruits frais',
    origin: 'Niayes · Dakar',
    seasonText: 'Douce & sucrée',
    priceXof: 2000,
    statusText: 'Douce & sucrée',
    shortDescription: 'La pièce · env. 1,5kg · Chair corail fondante',
    story:
      'Cueillie à belle maturité dans la zone des Niayes, notre papaye locale Solo offre une chair rouge-corail généreuse, parfumée et très digeste, prête dès le petit-déjeuner.',
    harvestWindow: 'Toute l’année',
    packingDetails: 'Protection papier kraft antichoc à l’unité',
    imageSrc: '/assets/aistudio/image_dc455a74.jpg',
    imageAlt: 'Papaye locale mûre entière, coupée en deux et en tranches orange vif sur bois avec feuilles fraîches',
    variants: [
      {
        id: 'papaye-1-5kg',
        label: 'La pièce',
        weightLabel: 'La pièce · env. 1,5kg',
        swatchHex: '#F4A918',
      },
      {
        id: 'papaye-lot-2',
        label: 'Lot 2 pièces',
        weightLabel: 'env. 3 kg · Format Famille',
        swatchHex: '#E64815',
        priceDeltaXof: 1800,
      },
    ],
  },
  {
    id: 'panier-teranga-soleil',
    slug: 'panier-teranga-soleil',
    name: 'Panier Teranga',
    wolofName: 'Mbagg u Teranga',
    category: 'Paniers Diaspora',
    origin: 'Marché Sandika · Pikine',
    seasonText: 'Le préféré des familles',
    priceXof: 12000,
    statusText: 'Le préféré des familles',
    shortDescription: 'Mangues, corossol, papaye et madd. La générosité du marché à partager.',
    story:
      'Notre panier emblématique préparé chaque matin au stand N° 18 : mangues Kent mûres à point, corossol parfumé, papaye locale et madd de Casamance pour 4 à 6 personnes, avec message cadeau et photo WhatsApp à la remise.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: '5 kg environ · 4 à 6 personnes',
    imageSrc: heroSandikaHarvestImg,
    imageAlt: 'Panier Teranga rempli de mangues Kent, corossol, madd de Casamance et papaye',
    variants: [
      {
        id: 'teranga-5kg',
        label: '5 kg environ · 4 à 6 personnes',
        weightLabel: '5 kg environ · 4 à 6 personnes',
        swatchHex: '#3B7A21',
      },
    ],
  },
  {
    id: 'panier-vitamines-soleil',
    slug: 'panier-vitamines-soleil',
    name: 'Panier Vitamines',
    wolofName: 'Mbagg u Vitamines',
    category: 'Paniers Diaspora',
    origin: 'Marché Sandika · Pikine',
    seasonText: 'Un concentré de soleil',
    priceXof: 8500,
    statusText: 'Un concentré de soleil',
    shortDescription: 'Mangues, papaye et oranges. Le plein de fraîcheur au quotidien.',
    story:
      'Un concentré de vitamines cueillies le matin même : mangues Kent juteuses, papaye Solo et oranges douces, idéal pour un foyer de 2 à 3 personnes.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: '3 kg environ · 2 à 3 personnes',
    imageSrc: panierVitaminesSoleilImg,
    imageAlt: 'Panier tressé rempli de mangues Kent, oranges et papaye fraîchement coupée',
    variants: [
      {
        id: 'vitamines-3kg',
        label: '3 kg environ · 2 à 3 personnes',
        weightLabel: '3 kg environ · 2 à 3 personnes',
        swatchHex: '#F4A918',
      },
    ],
  },
  {
    id: 'panier-famille-genereux',
    slug: 'panier-famille-genereux',
    name: 'Panier Famille',
    wolofName: 'Mbagg u Keur Gui',
    category: 'Paniers Diaspora',
    origin: 'Marché Sandika · Pikine',
    seasonText: 'Pour les grandes tablées',
    priceXof: 18000,
    statusText: 'Pour les grandes tablées',
    shortDescription: 'Mangues, corossols, papayes et madd. Encore plus de plaisir à partager.',
    story:
      'Format généreux pensé pour les grandes maisons de Dakar et Pikine : mangues Kent en abondance, corossols de Thiès, papayes locales et gousses de madd pour régaler 6 à 8 personnes.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: '8 kg environ · 6 à 8 personnes',
    imageSrc: panierFamilleGenereuxImg,
    imageAlt: 'Grand panier tressé familial rempli de mangues, corossol, papaye et madd',
    variants: [
      {
        id: 'famille-8kg',
        label: '8 kg environ · 6 à 8 personnes',
        weightLabel: '8 kg environ · 6 à 8 personnes',
        swatchHex: '#C94A14',
      },
    ],
  },
  {
    id: 'panier-teranga-hibiscus',
    slug: 'panier-teranga-hibiscus',
    name: 'Panier Teranga Prestige',
    wolofName: 'Mbagg u Teranga ak Bisaab',
    category: 'Paniers Diaspora',
    origin: 'Marché Sandika · Pikine',
    seasonText: 'Cérémonie & Cadeau',
    priceXof: 12000,
    statusText: 'Photo WhatsApp incluse',
    shortDescription: 'Mangues, corossol, papaye et madd. La générosité du marché à partager.',
    story:
      'Présentation soignée avec fleurs d’hibiscus fraîches, mangues dorées, ananas, papaye locale et agrumes pour marquer une visite, un retour ou une fête familiale.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: '5 kg environ · 4 à 6 personnes',
    imageSrc: fruitPanierTerangaImg,
    imageAlt: 'Panier Teranga fleuri d’hibiscus garni de mangues, ananas, papaye et agrumes',
    variants: [
      {
        id: 'teranga-hibiscus-5kg',
        label: '5 kg environ · 4 à 6 personnes',
        weightLabel: '5 kg environ · 4 à 6 personnes',
        swatchHex: '#9C1D35',
      },
    ],
  },
  {
    id: 'coffret-terroir-ndir',
    slug: 'coffret-terroir-ndir',
    name: 'Coffret Ruban Rouge Sandika',
    wolofName: 'Kofre u Terroir',
    category: 'Édition Export',
    origin: 'Marché Sandika · Pikine · Casamance',
    seasonText: 'Sélection artisanale',
    priceXof: 8500,
    statusText: 'Édition Coffret',
    shortDescription: 'Bouye carré, coco gingembre, coco lait, sidème Mali, solom, cajou, gâteau guerté & guerté soukeur',
    story:
      'Coffret kraft à fenêtre noué à la ficelle avec boîte cadeau ruban rouge siglée SANDIKA délices, garni de vrais trésors du marché Sandika : bouye carré, coco gingembre, coco lait, solom, sidème, noix de cajou, sidème Mali, gâteau guerté et guerté soukeur.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: 'Coffret fenêtre + boîte cadeau ruban rouge SANDIKA délices',
    imageSrc: coffretTerroirNdirImg,
    imageAlt: 'Coffret kraft fenêtre garni de bouye carré, coco gingembre, coco lait, sidème Mali, solom, noix de cajou, gâteau guerté et guerté soukeur avec boîte ruban rouge siglée SANDIKA délices',
    variants: [
      {
        id: 'coffret-3kg',
        label: '3 kg environ · 2 à 3 personnes',
        weightLabel: '3 kg environ · 2 à 3 personnes',
        swatchHex: '#8E4312',
      },
    ],
  },
  {
    id: 'coffret-gourmand-noix',
    slug: 'coffret-gourmand-noix',
    name: 'Coffret Royal Bois & Miel',
    wolofName: 'Kofre u Njàgg',
    category: 'Édition Export',
    origin: 'Marché Sandika · Pikine · Casamance',
    seasonText: 'Grand Coffret Cadeau',
    priceXof: 18000,
    statusText: 'Édition Prestige',
    shortDescription: 'Bouye carré, guerté soukeur, sidème Mali, cajou, coco lait, gâteau guerté, solom, sidème & 2 miels purs',
    story:
      'Notre grand coffret hexagonal en bois noble siglé SANDIKA délices réunit les classiques du marché Sandika : guerté soukeur, sidème Mali, noix de cajou, coco lait, gâteau guerté, bouye carré, solom et sidème, accompagnés de deux pots de miel pur.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: 'Coffret bois hexagonal vitré avec carte SANDIKA délices',
    imageSrc: coffretGourmandNoixImg,
    imageAlt: 'Coffret hexagonal en bois siglé SANDIKA délices garni de guerté soukeur, sidème Mali, cajou, coco lait, gâteau guerté, bouye carré, solom, sidème et deux pots de miel pur',
    variants: [
      {
        id: 'coffret-8kg',
        label: '8 kg environ · 6 à 8 personnes',
        weightLabel: '8 kg environ · 6 à 8 personnes',
        swatchHex: '#C96A27',
      },
    ],
  },
  {
    id: 'dank-senegal',
    slug: 'dank-senegal',
    name: 'Dank',
    wolofName: 'Dank bu neex',
    category: 'Cueillettes sauvages',
    origin: 'Cayor · Thiès',
    seasonText: 'Récolte locale',
    priceXof: 500,
    statusText: 'Sélectionné',
    shortDescription: 'Le sachet de 500g · Pulpe verte sucrée-acidulée',
    story:
      'Très apprécié au marché Sandika en sachet de 500 g, le Dank (ou Ditakh de format dégustation) offre une chair verte fraîche et parfumée.',
    harvestWindow: 'Décembre — Mai',
    packingDetails: 'Sachet alimentaire 500g',
    imageSrc: boutiqueDankImg,
    imageAlt: 'Fruits de Dank du Sénégal entiers et ouverts montrant la pulpe verte',
    variants: [
      {
        id: 'dank-500g',
        label: 'Le sachet de 500g',
        weightLabel: 'Le sachet de 500g',
        swatchHex: '#4E8F24',
      },
    ],
  },
  {
    id: 'coco-frais-sandika',
    slug: 'coco-frais-sandika',
    name: 'Coco',
    wolofName: 'Koko bu tooy',
    category: 'Fruits frais',
    origin: 'Niayes · Casamance',
    seasonText: 'Toute l’année',
    priceXof: 1000,
    statusText: 'Frais du jour',
    shortDescription: 'La pièce · Noix de coco fraîche pleine d’eau',
    story:
      'Noix de coco fraîchement sélectionnée pour son eau douce et sa chair blanche croquante, parfaite nature ou en cuisine.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: 'La pièce entière',
    imageSrc: boutiqueCocoImg,
    imageAlt: 'Noix de coco fraîche entière et fendue montrant la chair blanche',
    variants: [
      {
        id: 'coco-piece',
        label: 'La pièce',
        weightLabel: 'La pièce',
        swatchHex: '#6E4917',
      },
    ],
  },
  {
    id: 'baobab-pain-singe',
    slug: 'baobab-pain-singe',
    name: 'Melon (Pastèque)',
    wolofName: 'Xàal · Melon d’eau',
    category: 'Fruits frais',
    origin: 'Niayes · Dakar',
    seasonText: 'Frais du jour',
    priceXof: 2000,
    statusText: 'Frais du jour',
    shortDescription: 'La pièce · Chair rouge juteuse et sucrée',
    story:
      'Pastèque fraîchement récoltée dans les Niayes, à la chair rouge croquante, gorgée d’eau et très sucrée. Idéale bien fraîche pour toute la famille ou en jus maison.',
    harvestWindow: 'Toute l’année',
    packingDetails: '1 belle pièce entière (ou tranchée à la demande)',
    imageSrc: boutiqueBaobabImg,
    imageAlt: 'Melons d’eau pastèques verts striés entiers et tranchés révélant leur chair rouge juteuse',
    variants: [
      {
        id: 'baobab-1kg',
        label: 'La pièce',
        weightLabel: '1 belle pièce',
        swatchHex: '#D9382E',
      },
    ],
  },
  {
    id: 'amande-senegal',
    slug: 'amande-senegal',
    name: 'Coffret Amandes & Fruits Séchés',
    wolofName: 'Kofre u Amandes ak Sidém',
    category: 'Édition Export',
    origin: 'Dakar · Sénégal',
    seasonText: 'Prêt à déguster',
    priceXof: 2000,
    statusText: 'Prêt à déguster',
    shortDescription: 'Amandes croquantes, arachides, sidèm & mangues séchées',
    story:
      'Un coffret apéritif et goûter prêt à partager : amandes entières croquantes, arachides grillées, sidèm du terroir et mangues séchées.',
    harvestWindow: 'Toute l’année',
    packingDetails: 'Coffret kraft compartimenté',
    imageSrc: coffretAmandeTerroirImg,
    imageAlt: 'Coffret kraft compartimenté garni d’amandes entières dorées, arachides en coque, sidèm et mangues séchées',
    variants: [
      {
        id: 'amande-1kg',
        label: '1kg',
        weightLabel: '1kg',
        swatchHex: '#C97B36',
      },
    ],
  },
  {
    id: 'arachide-guerte-senegal',
    slug: 'arachide-guerte-senegal',
    name: 'Arachide',
    wolofName: 'Guerté bu neex',
    category: 'Cueillettes sauvages',
    origin: 'Kaolack · Bassin arachidier',
    seasonText: 'Récolte fraîche',
    priceXof: 700,
    statusText: 'Terroir',
    shortDescription: '1 kg · Arachides en coque du Sénégal',
    story:
      'Arachides sénégalaises récoltées dans le bassin de Kaolack, séchées au soleil et triées avec soin pour leur goût doux et généreux.',
    harvestWindow: 'Toute l’année',
    packingDetails: 'Sachet 1 kg',
    imageSrc: boutiqueArachideImg,
    imageAlt: 'Arachides sénégalaises en coque dans un panier tressé',
    variants: [
      {
        id: 'arachide-1kg',
        label: '1 kg',
        weightLabel: '1 kg',
        swatchHex: '#B88952',
      },
    ],
  },
  {
    id: 'gateau-coco-sandika',
    slug: 'gateau-coco-sandika',
    name: 'Coffret Gâteau Coco & Guerté',
    wolofName: 'Kofre u Gâteau koko ak guerté',
    category: 'Édition Export',
    origin: 'Dakar · Pikine',
    seasonText: 'Prêt à déguster',
    priceXof: 500,
    statusText: 'Artisanal',
    shortDescription: 'Gâteaux coco blancs & roses, gâteau guerté & mangues séchées',
    story:
      'Nos douceurs traditionnelles prêtes à savourer : gâteaux coco blancs et roses fondants, gâteau guerté caramélisé et lamelles de mangues séchées.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: 'Coffret kraft fraîcheur',
    imageSrc: coffretGateauCocoImg,
    imageAlt: 'Coffret kraft compartimenté rempli de gâteaux coco blancs et roses, gâteau guerté et mangues séchées',
    variants: [
      {
        id: 'gateau-coco-sachet',
        label: 'Le sachet',
        weightLabel: 'Le sachet',
        swatchHex: '#E89AB0',
      },
    ],
  },
  {
    id: 'gingembre-frais-sandika',
    slug: 'gingembre-frais-sandika',
    name: 'Gingembre',
    wolofName: 'Jinjer bu xasan',
    category: 'Fruits frais',
    origin: 'Casamance · Niayes',
    seasonText: 'Corsé & frais',
    priceXof: 2500,
    statusText: 'Récolte du jour',
    shortDescription: 'Le sachet · 1kg · Racines fraîches pour gnamakoudji',
    story:
      'Racines de gingembre frais bien parfumées et relevées, idéales pour préparer votre jus de gnamakoudji maison.',
    harvestWindow: 'Toute l’année',
    packingDetails: 'Le sachet · 1kg',
    imageSrc: boutiqueGingembreImg,
    imageAlt: 'Racines de gingembre frais du Sénégal',
    variants: [
      {
        id: 'gingembre-1kg',
        label: 'Le sachet · 1kg',
        weightLabel: 'Le sachet · 1kg',
        swatchHex: '#C8A35A',
      },
    ],
  },
  {
    id: 'bissap-rouge-sandika',
    slug: 'bissap-rouge-sandika',
    name: 'Coffret Bissap, Dattes & Gâteaux',
    wolofName: 'Kofre u Bisaab, Tàndarma ak Gâteau',
    category: 'Édition Export',
    origin: 'Louga · Dakar',
    seasonText: 'Prêt à déguster',
    priceXof: 2000,
    statusText: 'Prêt à déguster',
    shortDescription: 'Dattes, sidèm, gâteaux coco & guerté, amandes & bissap confit',
    story:
      'Un coffret généreux prêt à déguster avec le thé ou à offrir : dattes charnues, sidèm brillants du Ferlo, gâteaux coco blancs et roses, amandes grillées, gâteau guerté et pétales de bissap confits.',
    harvestWindow: 'Toute l’année',
    packingDetails: 'Coffret kraft compartimenté prêt à offrir',
    imageSrc: coffretBissapDattesImg,
    imageAlt: 'Coffret kraft compartimenté garni de dattes, sidèm ambrés, gâteaux coco blancs et roses, amandes grillées, gâteau guerté et bissap confit',
    variants: [
      {
        id: 'bissap-1kg',
        label: 'Coffret Dégustation',
        weightLabel: '6 douceurs prêtes à manger',
        swatchHex: '#8E162B',
      },
    ],
  },
  {
    id: 'bouye-pulpe-senegal',
    slug: 'bouye-pulpe-senegal',
    name: 'Coffret Douceurs du Terroir',
    wolofName: 'Kofre u Buy ak Njàgg',
    category: 'Édition Export',
    origin: 'Louga · Ferlo · Dakar',
    seasonText: 'Prêt à déguster',
    priceXof: 1500,
    statusText: 'Coup de cœur',
    shortDescription: 'Bouye en cubes, cajou, sidèm, mangues séchées, guerté & coco',
    story:
      'Notre coffret signature noué à la ficelle naturelle, prêt à ouvrir et savourer : cubes fondants de bouye, noix de cajou grillées, sidèm ambrés, mangues séchées, gâteau guerté et gâteaux coco blancs et roses.',
    harvestWindow: 'Toute l’année',
    packingDetails: 'Coffret kraft compartimenté noué à la ficelle',
    imageSrc: coffretPrestigeDouceursImg,
    imageAlt: 'Coffret kraft noué à la ficelle garni de cubes de bouye, noix de cajou grillées, sidèm ambrés, mangues séchées, gâteau guerté et gâteaux coco blancs et roses',
    variants: [
      {
        id: 'bouye-500g',
        label: 'Coffret Signature',
        weightLabel: '6 douceurs prêtes à manger',
        swatchHex: '#D8CFC0',
      },
    ],
  },
  {
    id: 'coffret-dakhar-sidem-noix',
    slug: 'coffret-dakhar-sidem-noix',
    name: 'Coffret Dakhar, Sidèm & Noix',
    wolofName: 'Kofre u Daxaar, Sidém ak Gerte',
    category: 'Édition Export',
    origin: 'Saloum · Louga · Dakar',
    seasonText: 'Prêt à déguster',
    priceXof: 3500,
    statusText: 'Prêt à déguster',
    shortDescription: 'Dakhar sucré, sidèm, cajou, gâteau guerté, mangues & bouye',
    story:
      'Un équilibre parfait entre acidulé et croquant, prêt à savourer dès l’ouverture : boules de dakhar sucré, sidèm ambrés, noix de cajou grillées, gâteau guerté caramélisé, mangues séchées et cubes de bouye.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: 'Coffret kraft compartimenté prêt à offrir',
    imageSrc: coffretDakharSidemNoixImg,
    imageAlt: 'Coffret kraft compartimenté garni de boules de dakhar sucré, sidèm ambrés, noix de cajou grillées, gâteau guerté, mangues séchées et cubes de bouye',
    variants: [
      {
        id: 'dakhar-sidem-degustation',
        label: 'Coffret Dégustation',
        weightLabel: '6 douceurs prêtes à manger',
        swatchHex: '#6E3B23',
      },
    ],
  },
  {
    id: 'coffret-pause-ataya-coco',
    slug: 'coffret-pause-ataya-coco',
    name: 'Coffret Pause Ataya & Coco',
    wolofName: 'Kofre u Ataaya ak Koko',
    category: 'Édition Export',
    origin: 'Dakar · Pikine · Kaolack',
    seasonText: 'Prêt à déguster',
    priceXof: 3000,
    statusText: 'Spécial partage',
    shortDescription: 'Arachides salées, gâteau guerté & coco, coco toasté, dattes & papaye',
    story:
      'L’accompagnement rêvé autour du thé ataya ou d’un moment convivial en famille : arachides grillées salées, gâteau guerté croquant, gâteau coco blanc et rose, copeaux de coco toasté, dattes moelleuses et dés de papaye séchée.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: 'Coffret kraft compartimenté fraîcheur',
    imageSrc: coffretPauseAtayaCocoImg,
    imageAlt: 'Coffret kraft compartimenté à côté d’un verre de thé ataya, rempli d’arachides grillées, gâteau guerté, gâteau coco blanc et rose, coco toasté, dattes et papaye séchée',
    variants: [
      {
        id: 'ataya-coco-partage',
        label: 'Coffret Partage',
        weightLabel: '6 douceurs prêtes à manger',
        swatchHex: '#E89AB0',
      },
    ],
  },
  {
    id: 'coffret-plateau-sandika',
    slug: 'coffret-plateau-sandika',
    name: 'Plateau Signature SANDIKA délices',
    wolofName: 'Pulaatoo Sandika',
    category: 'Édition Export',
    origin: 'Dakar · Casamance · Mali',
    seasonText: 'Édition Signature',
    priceXof: 6500,
    statusText: '7 spécialités',
    shortDescription: 'Cajou, sidème, sidème Mali, solom, arachide, gâteau coco & gâteau guerté',
    story:
      'Notre plateau rond siglé SANDIKA délices noué d’un ruban doré réunit 7 spécialités du marché Sandika : noix de cajou grillées, sidème, sidème Mali en étoile, solom, arachides croquantes, gâteau coco doré et gâteau guerté caramélisé.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: 'Plateau rond compartimenté avec ruban doré et logo SANDIKA délices',
    imageSrc: coffretSandikaPlateauImg,
    imageAlt:
      'Plateau rond compartimenté siglé SANDIKA délices avec ruban doré, noix de cajou, sidème, sidème Mali, solom, arachides, gâteau coco et gâteau guerté',
    variants: [
      {
        id: 'plateau-signature-7',
        label: 'Plateau Signature',
        weightLabel: '7 spécialités prêtes à offrir',
        swatchHex: '#D19A36',
      },
    ],
  },
  {
    id: 'coffret-prestige-cajou-fruits',
    slug: 'coffret-prestige-cajou-fruits',
    name: 'Coffret Prestige Émeraude & Or',
    wolofName: 'Kofre u Darkassé ak Meññeef',
    category: 'Édition Export',
    origin: 'Marché Sandika · Pikine · Dakar',
    seasonText: 'Édition Cadeau',
    priceXof: 5500,
    statusText: 'Édition Cadeau',
    shortDescription: 'Guerté soukeur, bouye & bissap, sidème & cajou, coco gingembre, sidème Mali, bouye carré & gâteau guerté',
    story:
      'Notre coffret d’exception vert émeraude et or siglé SANDIKA délices réunit les incontournables du marché Sandika : bocal de guerté soukeur, boîte bouye & bissap, bocal sidème & cajou, sachet coco gingembre, sidème Mali, bouye carré et gâteau guerté.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: 'Coffret anse arquée vert émeraude & or avec ruban satin',
    imageSrc: coffretPrestigeCajouFruitsImg,
    imageAlt: 'Coffret luxe vert émeraude et or siglé SANDIKA délices garni de guerté soukeur, bouye et bissap, sidème et cajou, coco gingembre, sidème Mali, bouye carré et gâteau guerté',
    variants: [
      {
        id: 'prestige-cajou-cadeau',
        label: 'Coffret Cadeau',
        weightLabel: '6 sélections prêtes à offrir',
        swatchHex: '#C97B36',
      },
    ],
  },
  {
    id: 'coffret-trio-marbre-sandika',
    slug: 'coffret-trio-marbre-sandika',
    name: 'Coffret Trio Marbre & Sauge',
    wolofName: 'Kofre u 3 Bóot Marbre',
    category: 'Édition Export',
    origin: 'Marché Sandika · Pikine · Dakar',
    seasonText: 'Édition Prestige',
    priceXof: 9500,
    statusText: '3 boîtes métal',
    shortDescription: 'Guerté soukeur, sidème Mali en étoile & gâteau guerté caramélisé',
    story:
      'Trois boîtes rondes effet marbre blanc coiffées de couvercles vert sauge siglés SANDIKA délices sur coffret baobab & palmiers : guerté soukeur rosé, sidème Mali en étoile et gâteau guerté caramélisé.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: '3 boîtes métal réutilisables + socle cadeau illustré',
    imageSrc: coffretTrioMarbreSandikaImg,
    imageAlt:
      'Trio de boîtes rondes marbre et vert sauge siglées SANDIKA délices garnies de guerté soukeur, sidème Mali et gâteau guerté',
    variants: [
      {
        id: 'trio-marbre-sauge',
        label: 'Trio 3 boîtes',
        weightLabel: '3 spécialités du marché Sandika',
        swatchHex: '#6B7E5C',
      },
    ],
  },
  {
    id: 'coffret-tour-noire-sandika',
    slug: 'coffret-tour-noire-sandika',
    name: 'Coffret Tour Ébène 4 Étages',
    wolofName: 'Kofre u 4 Etaaas Noir',
    category: 'Édition Export',
    origin: 'Marché Sandika · Pikine · Casamance',
    seasonText: 'Édition Luxe',
    priceXof: 12500,
    statusText: '4 étages',
    shortDescription: 'Solom velouté, noix de cajou grillées, sidème & bouye carré',
    story:
      'Un coffret tour noir ébène à 4 tiroirs pivotants siglé SANDIKA délices, pensé comme un cadeau d’exception : solom noir velouté, noix de cajou dorées, sidème croquant et cubes de bouye carré.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: 'Coffret tour 4 étages noir lin avec couvercle SANDIKA délices',
    imageSrc: coffretTourNoireSandikaImg,
    imageAlt:
      'Coffret tour 4 étages noir lin siglé SANDIKA délices garni de solom, noix de cajou, sidème et bouye carré',
    variants: [
      {
        id: 'tour-ebene-4',
        label: 'Tour 4 étages',
        weightLabel: '4 spécialités prêtes à offrir',
        swatchHex: '#242424',
      },
    ],
  },
  {
    id: 'coffret-kraft-duo-sandika',
    slug: 'coffret-kraft-duo-sandika',
    name: 'Coffret Ruban Satin Sandika',
    wolofName: 'Kofre u Ruban Satin',
    category: 'Édition Export',
    origin: 'Marché Sandika · Pikine · Dakar',
    seasonText: 'Cadeau & Entreprise',
    priceXof: 6000,
    statusText: 'Prêt à offrir',
    shortDescription: 'Guerté soukeur, noix de cajou, sidème Mali, bouye carré & gâteau guerté',
    story:
      'Notre coffret kraft à fenêtre noué d’un double ruban satin chocolat et ivoire avec étiquette SANDIKA délices : idéal pour offrir à la famille, aux mariages, baptêmes ou cadeaux d’entreprise.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: 'Coffret kraft fenêtre ruban satin + étiquette SANDIKA délices',
    imageSrc: coffretKraftDuoSandikaImg,
    imageAlt:
      'Coffrets kraft fenêtre à rubans satin chocolat et ivoire siglés SANDIKA délices garnis de guerté soukeur, cajou, sidème Mali, bouye carré et gâteau guerté',
    variants: [
      {
        id: 'ruban-satin-unite',
        label: 'Coffret à l’unité',
        weightLabel: '5 spécialités prêtes à offrir',
        swatchHex: '#6E472B',
      },
      {
        id: 'ruban-satin-lot-4',
        label: 'Lot 4 coffrets',
        weightLabel: 'Idéal fêtes & événements',
        swatchHex: '#D8C7AE',
        priceDeltaXof: 16000,
      },
    ],
  },
  {
    id: 'ndiir-senegal',
    slug: 'ndiir-senegal',
    name: 'Ndiir',
    wolofName: 'Ndiir bu neex',
    category: 'Cueillettes sauvages',
    origin: 'Casamance · Saloum',
    seasonText: 'Récolte sauvage',
    priceXof: 1000,
    statusText: 'Terroir',
    shortDescription: 'Le sachet de 500g · Fruit sauvage doré du terroir',
    story:
      'Petit fruit rond doré très apprécié au Sénégal pour sa saveur douce et authentique, cueilli dans les forêts du Saloum et de Casamance.',
    harvestWindow: 'Décembre — Avril',
    packingDetails: 'Le sachet de 500g',
    imageSrc: boutiqueNdiirImg,
    imageAlt: 'Fruits dorés de Ndiir dans un panier tressé',
    variants: [
      {
        id: 'ndiir-500g',
        label: 'Le sachet de 500g',
        weightLabel: 'Le sachet de 500g',
        swatchHex: '#C88D32',
      },
    ],
  },
  {
    id: 'darkasse-cajou-senegal',
    slug: 'darkasse-cajou-senegal',
    name: 'Darkassé',
    wolofName: 'Darkassé bu Casamance',
    category: 'Fruits frais',
    origin: 'Casamance · Ziguinchor',
    seasonText: 'Juteux & parfumé',
    priceXof: 2000,
    statusText: 'Récolte du jour',
    shortDescription: '1kg · Pommes de cajou fraîches avec noix',
    story:
      'Arrivage direct de Casamance : pommes de cajou rouge-doré très juteuses, sucrées et riches en vitamine C.',
    harvestWindow: 'Mars — Juin',
    packingDetails: '1kg · Barquette fraîcheur',
    imageSrc: boutiqueDarkasseImg,
    imageAlt: 'Pommes de cajou Darkassé rouges et dorées avec noix de cajou',
    variants: [
      {
        id: 'darkasse-1kg',
        label: '1kg',
        weightLabel: '1kg',
        swatchHex: '#D93B1F',
      },
    ],
  },
  {
    id: 'cerise-senegal',
    slug: 'cerise-senegal',
    name: 'Cérise',
    wolofName: 'Cerise du Sénégal',
    category: 'Fruits frais',
    origin: 'Niayes · Dakar',
    seasonText: 'Croquante & acidulée',
    priceXof: 2000,
    statusText: 'Frais du jour',
    shortDescription: 'Le panier · env. 1kg · Petites cerises vertes acidulées',
    story:
      'Petites cerises vert pâle côtelées très rafraîchissantes et croquantes, appréciées nature ou avec une pointe de sel-piment.',
    harvestWindow: 'Toute l’année',
    packingDetails: 'Le panier · env. 1kg',
    imageSrc: boutiqueCeriseImg,
    imageAlt: 'Cerises vertes du Sénégal fraîches dans un panier tressé',
    variants: [
      {
        id: 'cerise-1kg',
        label: 'Le panier · env. 1kg',
        weightLabel: 'Le panier · env. 1kg',
        swatchHex: '#8CBF3F',
      },
    ],
  },
  {
    id: 'panier-royal-sandika',
    slug: 'panier-royal-sandika',
    name: 'Panier Royal Teranga',
    wolofName: 'Mbagg u Buur',
    category: 'Paniers Diaspora',
    origin: 'Marché Sandika · Pikine',
    seasonText: 'Édition Signature',
    priceXof: 19500,
    statusText: 'Photo WhatsApp incluse',
    shortDescription: 'Corbeille rubanée · env. 10kg · Mangues, corossol, papaye, ananas & bissap',
    story:
      'Notre plus généreuse corbeille tressée nouée d’un ruban terracotta : mangues Kent juteuses, corossol de Thiès, papaye corail, ananas Victoria doré, bananes douces, citrons verts et fleurs de bissap fraîches. Preuve photo WhatsApp incluse.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: 'Corbeille tressée rubanée 10 kg + carte personnalisée',
    imageSrc: panierRoyalSandikaImg,
    imageAlt:
      'Corbeille tressée royale nouée d’un ruban terracotta débordant de mangues Kent, corossol coupé, papaye corail, ananas Victoria, bananes et fleurs de bissap',
    variants: [
      {
        id: 'royal-10kg',
        label: 'Corbeille Royale 10 kg',
        weightLabel: '10 kg environ · 6 à 8 personnes',
        swatchHex: '#C4420E',
      },
    ],
  },
  {
    id: 'panier-gourmand-duos',
    slug: 'panier-gourmand-duos',
    name: 'Panier Duo Fruits & Coffret',
    wolofName: 'Mbagg ak Kofre u Njàgg',
    category: 'Paniers Diaspora',
    origin: 'Marché Sandika · Pikine',
    seasonText: 'Nouveauté Cadeau',
    priceXof: 21500,
    statusText: 'Livraison offerte Dakar',
    shortDescription: 'Panier tressé + coffret prêt à déguster (cajou, gâteau coco & guerté)',
    story:
      'Le cadeau complet qui marie la fraîcheur des fruits tropicaux (mangue Kent, papaye Solo, ananas Victoria, bananes rouges et fleurs d’hibiscus) à un coffret gourmand prêt à déguster : noix de cajou grillées, gâteau guerté, gâteau coco blanc et rose et mangues séchées.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: 'Panier tressé + coffret kraft 4 douceurs + livraison offerte Dakar',
    imageSrc: panierGourmandDuosImg,
    imageAlt:
      'Panier tressé élégant réunissant mangues, papaye, ananas, bananes rouges et hibiscus avec un coffret ouvert de cajou, gâteau guerté, gâteau coco et mangues séchées',
    variants: [
      {
        id: 'duo-panier-coffret',
        label: 'Duo Panier + Coffret',
        weightLabel: 'Fruits frais + coffret gourmand',
        swatchHex: '#8E4312',
      },
    ],
  },
  {
    id: 'panier-trio-abondance-sandika',
    slug: 'panier-trio-abondance-sandika',
    name: 'Panier Trio Abondance Sandika',
    wolofName: 'Ñetti Mbagg u Sandika',
    category: 'Paniers Diaspora',
    origin: 'Marché Sandika · Pikine',
    seasonText: 'Nouveauté Famille',
    priceXof: 24500,
    statusText: 'Livraison offerte Dakar',
    shortDescription: '3 paniers tressés · env. 15 kg · 100 % fruits de Sandika',
    story:
      'Trois paniers en osier tressé remplis à ras bord de nos meilleurs fruits du marché Sandika : mangues Kent, corossol de Thiès, papaye locale, oranges fraîches, madd de Casamance, goyave rose, ditakh, solom et sidèm.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: '3 paniers tressés avec anse + photo WhatsApp + livraison offerte Dakar',
    imageSrc: panierTrioAbondanceImg,
    imageAlt:
      'Trio de paniers en osier tressé remplis de mangues Kent, corossol, papaye, oranges, madd, goyaves roses, ditakh, solom et sidèm du marché Sandika',
    variants: [
      {
        id: 'trio-15kg',
        label: 'Trio 3 paniers (~15 kg)',
        weightLabel: '3 paniers garnis · Grande famille',
        swatchHex: '#E64815',
      },
      {
        id: 'trio-prestige-18kg',
        label: 'Grand Trio Prestige (~18 kg)',
        weightLabel: '3 paniers XXL · Fête & Cérémonie',
        swatchHex: '#3D7A1C',
        priceDeltaXof: 4500,
      },
    ],
  },
  {
    id: 'panier-ndiggel-terroir-sandika',
    slug: 'panier-ndiggel-terroir-sandika',
    name: 'Panier Ndiggel Terroir & Noix',
    wolofName: 'Mbagg u Ndiggel Sandika',
    category: 'Paniers Diaspora',
    origin: 'Marché Sandika · Pikine',
    seasonText: 'Nouveauté Terroir',
    priceXof: 16500,
    statusText: 'Photo WhatsApp incluse',
    shortDescription: 'Grand panier raphia · env. 7,5 kg · Fruits, solom, sidèm & cajou',
    story:
      'Grand panier tressé à la main au Sénégal avec sa bordure vert forêt et son nœud en raphia naturel, garni de mangues Kent, corossol, papaye locale, oranges fraîches, goyaves, ditakh et tamarin, accompagnés de trois sachets kraft remplis de sidèm, solom et noix de cajou grillées.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: 'Grand panier artisanal en palme & raphia + photo WhatsApp incluse',
    imageSrc: panierNdiggelSandikaImg,
    imageAlt:
      'Grand panier traditionnel sénégalais tressé avec nœud en raphia rempli de mangues Kent, corossol, papaye, oranges, goyaves, ditakh, tamarin et sachets kraft de sidèm, solom et noix de cajou',
    variants: [
      {
        id: 'ndiggel-7-5kg',
        label: 'Grand Panier (~7,5 kg)',
        weightLabel: '7,5 kg · Famille 4 à 6 pers.',
        swatchHex: '#3D7A1C',
      },
      {
        id: 'ndiggel-11kg',
        label: 'Format Réception (~11 kg)',
        weightLabel: '11 kg · Livraison offerte Dakar',
        swatchHex: '#E64815',
        priceDeltaXof: 5500,
      },
    ],
  },
];

export const HOME_DAILY_MARKET_IDS: string[] = [
  'mangue-kent-senegal',
  'corossol-thies',
  'madd-casamance',
  'papaye-locale-niayes',
  'solom-senegal',
  'sideme-senegal',
  'ditakh-frais-cayor',
  'goyave-rose-niayes',
];

export const SHOP_BOUTIQUE_IDS: string[] = [
  'mangue-kent-senegal',
  'corossol-thies',
  'madd-casamance',
  'dank-senegal',
  'ananas-victoria-casamance',
  'coco-frais-sandika',
  'baobab-pain-singe',
  'amande-senegal',
  'arachide-guerte-senegal',
  'gateau-coco-sandika',
  'gingembre-frais-sandika',
  'bissap-rouge-sandika',
  'bouye-pulpe-senegal',
  'ndiir-senegal',
  'darkasse-cajou-senegal',
  'cerise-senegal',
  'orange-senegal',
  'sideme-mali-senegal',
  'soumpou-senegal',
];

export const HOME_SHOWCASE_COFFRET_IDS: string[] = [
  'coffret-plateau-sandika',
  'coffret-prestige-cajou-fruits',
  'coffret-gourmand-noix',
  'coffret-terroir-ndir',
];

export const HOME_SHOWCASE_PANIER_IDS: string[] = [
  'panier-ndiggel-terroir-sandika',
  'panier-trio-abondance-sandika',
  'panier-royal-sandika',
  'panier-gourmand-duos',
];

export const DIASPORA_SHOWCASE_IDS: string[] = [
  'panier-ndiggel-terroir-sandika',
  'panier-trio-abondance-sandika',
  'panier-royal-sandika',
  'panier-gourmand-duos',
  'panier-teranga-soleil',
  'panier-famille-genereux',
  'panier-saveurs-sauvages',
  'panier-prestige-maman',
];

export const CATEGORIES: Array<'Tout' | Product['category']> = [
  'Tout',
  'Fruits frais',
  'Cueillettes sauvages',
  'Paniers Diaspora',
  'Édition Export',
];

export interface CategoryShowcaseItem {
  category: ProductCategory;
  title: string;
  wolofTag: string;
  subtitle: string;
  badgeText: string;
  imageSrc: string;
  imageAlt: string;
}

export const FRUIT_CATEGORIES_SHOWCASE: CategoryShowcaseItem[] = [
  {
    category: 'Fruits frais',
    title: 'Fruits frais',
    wolofTag: 'Meññeef yu bees',
    subtitle: 'Mangues Kent, Corossol de Thiès, Ananas Victoria & Goyave rose.',
    badgeText: '4 variétés · Saison',
    imageSrc: catFruitsFraisImg,
    imageAlt:
      'Mangues Kent tranchées, corossol vert, papaye Solo et ananas Victoria sur pierre dorée',
  },
  {
    category: 'Cueillettes sauvages',
    title: 'Cueillettes sauvages',
    wolofTag: 'Áll bi ak Cayor',
    subtitle: 'Ditakh, Madd de Casamance, Solom & Sidèm du terroir.',
    badgeText: '4 trésors · Terroir',
    imageSrc: catCueillettesImg,
    imageAlt:
      'Ditakh frais ouverts à pulpe verte, madd doré de Casamance et gousses de tamarin en paniers tressés',
  },
  {
    category: 'Paniers Diaspora',
    title: 'Paniers Teranga',
    wolofTag: 'Mbagg u Teranga',
    subtitle: '14 paniers tressés livrés à vos proches avec photo WhatsApp.',
    badgeText: '14 paniers · Photo incluse',
    imageSrc: panierRoyalSandikaImg,
    imageAlt:
      'Corbeille tressée royale nouée d’un ruban terracotta débordant de mangues Kent, corossol, papaye, ananas, bananes et fleurs de bissap',
  },
  {
    category: 'Édition Export',
    title: 'Coffrets',
    wolofTag: 'Kofre yu neex',
    subtitle: 'Coffrets prêts à déguster : noix, gâteau coco, gâteau guerté, sidèm, bouye & mangues.',
    badgeText: '16 coffrets · Prêts à manger',
    imageSrc: coffretPrestigeDouceursImg,
    imageAlt:
      'Coffret kraft compartimenté prêt à déguster rempli de cubes de bouye, noix de cajou, sidèm, mangues séchées, gâteau guerté et gâteaux coco',
  },
];

export const DAKAR_DELIVERY_ZONES = [
  'Retrait au Marché Sandika (Pikine) — Gratuit',
  'Pikine / Guédiawaye / Thiaroye',
  'Parcelles Assainies / Keur Massar / Rufisque',
  'Dakar Plateau / Médina / Fann / Point E',
  'Almadies / Ngor / Mamelles / Yoff / Mermoz',
  'Expédition Diaspora (Europe / Amérique du Nord — Coffrets Export)',
];

export interface FruitComposerCardItem {
  id: string;
  productId?: string;
  targetCategory?: ProductCategory;
  shortTitle: string;
  subtitlePrefix: string;
}

export const FRUIT_COMPOSER_CARDS: FruitComposerCardItem[] = [
  {
    id: 'card-mangue',
    productId: 'mangue-kent-senegal',
    shortTitle: 'Mangues Kent',
    subtitlePrefix: '2 formats',
  },
  {
    id: 'card-solom',
    productId: 'solom-senegal',
    shortTitle: 'Solom',
    subtitlePrefix: '2 formats',
  },
  {
    id: 'card-sideme',
    productId: 'sideme-senegal',
    shortTitle: 'Sidèm',
    subtitlePrefix: '2 formats',
  },
  {
    id: 'card-ditakh',
    productId: 'ditakh-frais-cayor',
    shortTitle: 'Ditakh',
    subtitlePrefix: '2 formats',
  },
  {
    id: 'card-madd',
    productId: 'madd-casamance',
    shortTitle: 'Madd',
    subtitlePrefix: '2 formats',
  },
  {
    id: 'card-coco',
    productId: 'coco-trio-senegal',
    shortTitle: 'Coco Lait & saveurs',
    subtitlePrefix: '2 formats',
  },
  {
    id: 'card-corossol',
    productId: 'corossol-thies',
    shortTitle: 'Corossol',
    subtitlePrefix: '2 formats',
  },
  {
    id: 'card-ananas',
    productId: 'ananas-victoria-casamance',
    shortTitle: 'Toll',
    subtitlePrefix: '2 formats',
  },
  {
    id: 'card-goyave',
    productId: 'goyave-rose-niayes',
    shortTitle: 'Goyave rose',
    subtitlePrefix: '2 formats',
  },
  {
    id: 'card-bissap-bouye',
    productId: 'bissap-baobab-bouye',
    shortTitle: 'Bouye & Bissap',
    subtitlePrefix: '2 formats',
  },
  {
    id: 'card-gingembre-citron',
    productId: 'gingembre-citron-sandika',
    shortTitle: 'Gingembre & Citrons',
    subtitlePrefix: '2 formats',
  },
  {
    id: 'card-paniers-teranga',
    targetCategory: 'Paniers Diaspora',
    shortTitle: 'Paniers Teranga',
    subtitlePrefix: '6 paniers prêts',
  },
];

export const FREE_SHIPPING_THRESHOLD_XOF = 20000;
export const STANDARD_SHIPPING_FEE_XOF = 1500;
