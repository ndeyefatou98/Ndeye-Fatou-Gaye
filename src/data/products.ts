import boutiqueAmandeImg from '../assets/images/boutique_amande.jpg';
import boutiqueAnanasImg from '../assets/images/boutique_ananas.jpg';
import boutiqueArachideImg from '../assets/images/boutique_arachide.jpg';
import boutiqueBaobabImg from '../assets/images/boutique_baobab.jpg';
import boutiqueBissapImg from '../assets/images/boutique_bissap.jpg';
import boutiqueBouyeImg from '../assets/images/boutique_bouye.jpg';
import boutiqueCeriseImg from '../assets/images/boutique_cerise.jpg';
import boutiqueCocoImg from '../assets/images/boutique_coco.jpg';
import boutiqueDankImg from '../assets/images/boutique_dank.jpg';
import boutiqueDarkasseImg from '../assets/images/boutique_darkasse.jpg';
import boutiqueGateauCocoImg from '../assets/images/boutique_gateau_coco.jpg';
import boutiqueGingembreImg from '../assets/images/boutique_gingembre.jpg';
import boutiqueNdiirImg from '../assets/images/boutique_ndiir.jpg';
import catCueillettesImg from '../assets/images/cat_cueillettes_sauvages_1796821963644.jpg';
import catExportImg from '../assets/images/cat_edition_export_1796821964664.jpg';
import catFruitsFraisImg from '../assets/images/cat_fruits_frais_1796821963766.jpg';
import catPaniersDiasporaImg from '../assets/images/cat_paniers_diaspora_1796821964191.jpg';
import coffretGourmandNoixImg from '../assets/images/coffret_gourmand_noix_1797600108412.jpg';
import coffretTerroirNdirImg from '../assets/images/coffret_terroir_ndir_1797600106862.jpg';
import fruitBissapBouyeImg from '../assets/images/fruit_bissap_bouye_1796899012662.jpg';
import fruitCorossolThiesImg from '../assets/images/fruit_corossol_thies_1797599761420.jpg';
import fruitGingembreCitronsImg from '../assets/images/fruit_gingembre_citrons_1796899013034.jpg';
import fruitGoyaveRoseImg from '../assets/images/fruit_goyave_rose_1796899010186.jpg';
import fruitMangueKentImg from '../assets/images/fruit_mangue_kent_1796738198123.jpg';
import fruitPanierTerangaImg from '../assets/images/fruit_panier_teranga_1796738199556.jpg';
import fruitPapayeLocaleImg from '../assets/images/fruit_papaye_locale_1797598406688.jpg';
import heroSandikaHarvestImg from '../assets/images/hero_sandika_harvest_1796738198439.jpg';
import panierFamilleGenereuxImg from '../assets/images/panier_famille_genereux_1797600106992.jpg';
import panierJusVitaliteImg from '../assets/images/panier_jus_vitalite_1796824752816.jpg';
import panierNdiambourImg from '../assets/images/panier_ndiambour_decouverte_1796824751469.jpg';
import panierPrestigeMamanImg from '../assets/images/panier_prestige_maman_1796824751019.jpg';
import panierSaveursSauvagesImg from '../assets/images/panier_saveurs_sauvages_1796824751672.jpg';
import panierVitaminesSoleilImg from '../assets/images/panier_vitamines_soleil_1797600106476.jpg';
import { Product, ProductCategory } from '../types/shop';

export const SANDIKA_LOGO_PATH = '/assets/aistudio/image_4f6ad148.png';

export const HERO_SANDIKA_IMAGE = {
  src: '/assets/aistudio/image_b151ed88.png',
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
    imageSrc: fruitMangueKentImg,
    imageAlt:
      'Mangues Kent du Sénégal rouges et dorées avec demi-mangue fraîchement coupée',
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
    imageSrc: fruitCorossolThiesImg,
    imageAlt: 'Corossol vert frais entier et coupé en deux montrant sa chair blanche crémeuse',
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
    imageSrc: '/assets/aistudio/image_b357f187.png',
    imageAlt:
      'Madd de Casamance entier et ouvert montrant la pulpe dorée',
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
    imageSrc: '/assets/aistudio/image_e4224f3f.png',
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
    imageSrc: '/src/assets/images/fruit_panier_teranga_1796738199556.jpg',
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
    name: 'Baobab (Bouye) & Bissap rouge',
    wolofName: 'Buy ak Bisaab bu xonq',
    category: 'Édition Export',
    origin: 'Louga · Kaolack',
    seasonText: 'Sélectionné',
    priceXof: 2500,
    statusText: 'Sélectionné',
    shortDescription: 'Le duo · 750g · Calices et pulpe naturelle',
    story:
      'Calices d’hibiscus rouge vif et pains de singe (bouye) soigneusement triés et séchés au soleil pour préparer des jus maison authentiques ou voyager facilement vers la diaspora.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: 'Sachets kraft alimentaires hermétiques',
    imageSrc: fruitBissapBouyeImg,
    imageAlt: 'Calices rouges de bissap séchés en panier tressé et gousses de baobab bouye',
    variants: [
      {
        id: 'duo-750g',
        label: 'Duo 750 g',
        weightLabel: '500 g Bissap + 250 g Bouye',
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
    imageSrc: '/src/assets/images/hero_sandika_harvest_1796738198439.jpg',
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
    name: 'Ananas Victoria parfumé',
    wolofName: 'Ananaas bu neex',
    category: 'Fruits frais',
    origin: 'Casamance · Guinée-Bissau',
    seasonText: 'Pleine saison',
    priceXof: 1500,
    statusText: 'Pleine saison',
    shortDescription: 'La pièce · env. 1,2kg · Cœur tendre et sucré',
    story:
      'Petit ananas doré ultra-parfumé dont même le cœur se croque. Trié chaque matin au stand N° 18 du marché Sandika pour sa robe ambrée et son jus sucré.',
    harvestWindow: 'Toute l’année',
    packingDetails: 'Protection kraft individuelle ou lot de 3',
    imageSrc: boutiqueAnanasImg,
    imageAlt: 'Ananas Victoria doré entier et tranché sur pierre naturelle',
    variants: [
      {
        id: 'piece-1-2kg',
        label: 'La pièce',
        weightLabel: 'env. 1,2 kg',
        swatchHex: '#F4A918',
      },
      {
        id: 'lot-3-ananas',
        label: 'Lot 3 pièces',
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
    imageSrc: fruitGoyaveRoseImg,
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
    imageSrc: '/assets/aistudio/coco_mew_173cb46d.jpg',
    imageAlt:
      'Sachets artisanaux de Coco Lait, Coco Gingembre et Coco Menthe sur plateau tressé',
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
    name: 'Duo Gingembre & Citrons verts',
    wolofName: 'Jinjer ak Limoŋ bu vert',
    category: 'Édition Export',
    origin: 'Casamance · Niayes',
    seasonText: 'Prêt à savourer',
    priceXof: 2500,
    statusText: 'Prêt à savourer',
    shortDescription: 'Le duo · 1,5kg · Pour jus gnamakoudji maison',
    story:
      'Gingembre frais bien corsé associé aux citrons verts juteux de Casamance : l’indispensable du marché Sandika pour vos jus gnamakoudji maison.',
    harvestWindow: 'Toute l’année',
    packingDetails: 'Sachet kraft double 1 kg citrons + 500 g gingembre',
    imageSrc: fruitGingembreCitronsImg,
    imageAlt: 'Racines de gingembre frais et citrons verts juteux coupés en deux',
    variants: [
      {
        id: 'duo-1-5kg',
        label: 'Duo 1,5 kg',
        weightLabel: '1 kg citrons + 500 g gingembre',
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
    imageSrc: panierSaveursSauvagesImg,
    imageAlt:
      'Panier tressé garni de ditakh verts ouverts, madd de Casamance, tamarin dakhar et fruits de baobab bouye',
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
    imageSrc: fruitPapayeLocaleImg,
    imageAlt: 'Papayes locales fraîches du Sénégal entières et coupées montrant leur chair corail',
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
    name: 'Coffret Terroir',
    wolofName: 'Kofre u Terroir',
    category: 'Édition Export',
    origin: 'Louga · Casamance · Dakar',
    seasonText: 'Sélection artisanale',
    priceXof: 8500,
    statusText: 'Édition Coffret',
    shortDescription: 'Ndir, Soumpou et Dégué. Le plein de fraîcheur au quotidien.',
    story:
      'Coffret compartimenté présentant les saveurs sèches authentiques du Sénégal : ndir, soumpou, perles de dégué, bouye en dés et arachides grillées. Conservation longue durée et voyage facile.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: '3 kg environ · 2 à 3 personnes',
    imageSrc: coffretTerroirNdirImg,
    imageAlt: 'Coffret kraft compartimenté de saveurs sénégalaises ndir, soumpou, dégué, bouye et arachides',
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
    name: 'Coffret Gourmand',
    wolofName: 'Kofre u Njàgg',
    category: 'Édition Export',
    origin: 'Dakar · Casamance',
    seasonText: 'Grand Coffret Cadeau',
    priceXof: 18000,
    statusText: 'Édition Prestige',
    shortDescription: 'Mangues, noix, gâteau coco et gâteau guerté. Encore plus de plaisir à partager.',
    story:
      'Notre grand coffret gourmand idéal à offrir à Dakar ou à expédier : lamelles de mangues séchées, noix de cajou grillées, gâteau coco, gâteau guerté caramélisé et bocaux artisanaux.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: '8 kg environ · 6 à 8 personnes',
    imageSrc: coffretGourmandNoixImg,
    imageAlt: 'Grand coffret cadeau garni de mangues séchées, noix de cajou, gâteau coco et gâteau guerté',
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
    name: 'Baobab (pain de singe)',
    wolofName: 'Guy · Bouye entier',
    category: 'Cueillettes sauvages',
    origin: 'Louga · Thiès',
    seasonText: 'Récolte du terroir',
    priceXof: 2000,
    statusText: 'Terroir',
    shortDescription: '1 kg · Gousses entières naturelles de baobab',
    story:
      'Pains de singe entiers récoltés à pleine maturité, riches en fibres et vitamine C pour préparer vos jus de bouye authentiques.',
    harvestWindow: 'Décembre — Juin',
    packingDetails: '1 kg (2 à 3 gousses)',
    imageSrc: boutiqueBaobabImg,
    imageAlt: 'Gousses de baobab pain de singe entières et ouvertes montrant les graines blanches',
    variants: [
      {
        id: 'baobab-1kg',
        label: '1 kg',
        weightLabel: '1 kg',
        swatchHex: '#8E6D49',
      },
    ],
  },
  {
    id: 'amande-senegal',
    slug: 'amande-senegal',
    name: 'Amande',
    wolofName: 'Amandes grillées',
    category: 'Édition Export',
    origin: 'Dakar · Sénégal',
    seasonText: 'Sélection croquante',
    priceXof: 2000,
    statusText: 'Sélectionné',
    shortDescription: '1kg · Amandes entières croquantes',
    story:
      'Amandes entières soigneusement triées et conditionnées au stand N° 18, idéales à grignoter ou offrir en coffret.',
    harvestWindow: 'Toute l’année',
    packingDetails: 'Sachet 1kg',
    imageSrc: boutiqueAmandeImg,
    imageAlt: 'Amandes entières dorées dans un panier tressé',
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
    name: 'Gateau coco',
    wolofName: 'Gâteau koko',
    category: 'Édition Export',
    origin: 'Dakar · Pikine',
    seasonText: 'Fabrication du jour',
    priceXof: 500,
    statusText: 'Artisanal',
    shortDescription: 'Le sachet · Douceurs râpées à la noix de coco',
    story:
      'Confiserie traditionnelle sénégalaise préparée chaque matin avec de la noix de coco fraîchement râpée et légèrement caramélisée.',
    harvestWindow: 'Disponible toute l’année',
    packingDetails: 'Le sachet fraîcheur',
    imageSrc: boutiqueGateauCocoImg,
    imageAlt: 'Gâteaux coco sénégalais blancs et roses à la noix de coco râpée',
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
    name: 'Bissap',
    wolofName: 'Bisaab bu xonq',
    category: 'Édition Export',
    origin: 'Louga · Kaolack',
    seasonText: 'Calices rouges triés',
    priceXof: 2000,
    statusText: 'Sélectionné',
    shortDescription: 'Le sachet de 1kg · Fleurs d’hibiscus rouge',
    story:
      'Calices de bissap rouge profond séchés au soleil et dépoussiérés à la main pour un jus maison intense et parfumé.',
    harvestWindow: 'Toute l’année',
    packingDetails: 'Le sachet de 1kg',
    imageSrc: boutiqueBissapImg,
    imageAlt: 'Fleurs séchées de bissap rouge dans un panier tressé',
    variants: [
      {
        id: 'bissap-1kg',
        label: 'Le sachet de 1kg',
        weightLabel: 'Le sachet de 1kg',
        swatchHex: '#8E162B',
      },
    ],
  },
  {
    id: 'bouye-pulpe-senegal',
    slug: 'bouye-pulpe-senegal',
    name: 'Bouye',
    wolofName: 'Buy bu neex',
    category: 'Édition Export',
    origin: 'Louga · Ferlo',
    seasonText: 'Pulpe pure',
    priceXof: 1500,
    statusText: 'Sélectionné',
    shortDescription: '500g · Graines de baobab blanches naturelles',
    story:
      'Graines de bouye triées blanches et poudreuses, prêtes à être infusées pour obtenir un jus de baobab onctueux et naturel.',
    harvestWindow: 'Toute l’année',
    packingDetails: '500g · Sachet scellé',
    imageSrc: boutiqueBouyeImg,
    imageAlt: 'Graines blanches naturelles de bouye dans un bol en céramique',
    variants: [
      {
        id: 'bouye-500g',
        label: '500g',
        weightLabel: '500g',
        swatchHex: '#D8CFC0',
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
];

export const DIASPORA_SHOWCASE_IDS: string[] = [
  'panier-teranga-soleil',
  'panier-vitamines-soleil',
  'panier-famille-genereux',
  'panier-teranga-hibiscus',
  'coffret-terroir-ndir',
  'coffret-gourmand-noix',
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
    title: 'Paniers Diaspora',
    wolofTag: 'Mbagg u Teranga',
    subtitle: '6 paniers tressés livrés à vos proches avec photo WhatsApp.',
    badgeText: '6 paniers · Photo incluse',
    imageSrc: catPaniersDiasporaImg,
    imageAlt:
      'Grand panier tressé Teranga garni de mangues, papayes, bananes, citrons verts et fleurs d’hibiscus',
  },
  {
    category: 'Édition Export',
    title: 'Édition Export',
    wolofTag: 'Buy, Bisaab & Koko',
    subtitle: 'Bissap, Bouye, Coco Lait/Gingembre/Menthe & Gingembre-Citrons.',
    badgeText: '3 coffrets · Voyage',
    imageSrc: catExportImg,
    imageAlt:
      'Fleurs de bissap rouge séchées, poudre de baobab bouye, gingembre frais et citrons verts',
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
    shortTitle: 'Ananas Victoria',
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
