export type ConseilCategory =
  | 'Énergie & Immunité'
  | 'Digestion & Hydratation'
  | 'Recettes & Jus maison'
  | 'Conservation & Maturité';

export interface ConseilGuide {
  id: string;
  productId: string;
  category: ConseilCategory;
  title: string;
  wolofLabel: string;
  readTime: string;
  summary: string;
  keyBenefits: string[];
  howToUse: string;
  preparationSteps: string[];
  idealMoment: string;
  pairingTip: string;
  storageTip: string;
}

export const CONSEIL_CATEGORIES: Array<'Tout' | ConseilCategory> = [
  'Tout',
  'Énergie & Immunité',
  'Digestion & Hydratation',
  'Recettes & Jus maison',
  'Conservation & Maturité',
];

export const CONSEIL_GUIDES: ConseilGuide[] = [
  {
    id: 'conseil-baobab-bouye',
    productId: 'bouye-pulpe-senegal',
    category: 'Énergie & Immunité',
    title: 'Baobab (Bouye) : l’or blanc pour l’énergie quotidienne',
    wolofLabel: 'Buy · Guy',
    readTime: '2 min',
    summary:
      'Riche en fibres naturelles, en vitamine C et en minéraux, la pulpe de baobab accompagne toute la famille dès le matin sans alourdir.',
    keyBenefits: [
      'Source naturelle de vitamine C pour soutenir le tonus au quotidien',
      'Forte teneur en fibres douces qui favorisent un bon confort digestif',
      'Apport appréciable en potassium et calcium d’origine végétale',
    ],
    howToUse:
      'Faites tremper la pulpe dans de l’eau fraîche sans la faire bouillir afin de préserver tout son parfum et sa vitamine C.',
    preparationSteps: [
      'Placez 250 g de graines de bouye dans 1,5 L d’eau fraîche filtrée.',
      'Laissez tremper 1 h 30 à 2 h en remuant de temps en temps pour détacher la pulpe.',
      'Pressez doucement puis filtrez au tamis fin pour obtenir une boisson veloutée.',
      'Parfumez avec un soupçon de fleur d’oranger, de vanille ou un trait de citron vert.',
    ],
    idealMoment: 'Au petit-déjeuner ou en collation fraîche l’après-midi',
    pairingTip: 'Délicieux avec un peu de lait concentré léger, de la mangue mixée ou de la menthe fraîche.',
    storageTip: 'Conservez les gousses ou graines au sec, à l’abri de l’humidité. Le jus maison se garde 48 h au frais.',
  },
  {
    id: 'conseil-bissap-rouge',
    productId: 'bissap-rouge-sandika',
    category: 'Digestion & Hydratation',
    title: 'Bissap rouge : l’infusion antioxydante qui rafraîchit',
    wolofLabel: 'Bisaab bu xonq',
    readTime: '2 min',
    summary:
      'Les calices d’hibiscus séchés au soleil offrent une boisson rubis désaltérante, naturellement riche en pigments antioxydants.',
    keyBenefits: [
      'Aide à bien s’hydrater par temps chaud grâce à son goût acidulé naturel',
      'Riche en anthocyanes et antioxydants végétaux protecteurs',
      'Agrémenté de peu de sucre, il remplace idéalement les sodas industriels',
    ],
    howToUse:
      'Privilégiez une infusion douce à froid ou à eau frémissante (5 min max hors du feu) pour garder une belle couleur rouge et préserver ses arômes.',
    preparationSteps: [
      'Rincez rapidement 200 g de calices de bissap à l’eau claire pour retirer la poussière.',
      'Plongez-les dans 2 L d’eau portée à frémissement, coupez le feu et couvrez.',
      'Ajoutez une poignée de feuilles de menthe fraîche et laissez infuser 20 minutes.',
      'Filtrez, ajustez légèrement le miel ou le sucre selon votre goût et servez glacé.',
    ],
    idealMoment: 'Pendant le déjeuner ou en fin d’après-midi bien frais',
    pairingTip: 'Associez-le à de l’ananas Victoria, du gingembre râpé ou un zeste d’orange.',
    storageTip: 'Gardez les calices secs dans un bocal hermétique à l’abri de la lumière jusqu’à 12 mois.',
  },
  {
    id: 'conseil-gingembre-citron',
    productId: 'gingembre-citron-sandika',
    category: 'Recettes & Jus maison',
    title: 'Gnamakoudji maison : le duo tonique gingembre & citron vert',
    wolofLabel: 'Jinjer ak Limoŋ',
    readTime: '2 min',
    summary:
      'Réputé dans la cuisine sénégalaise pour sa vivacité, le gingembre frais associé au citron vert réveille les papilles et réchauffe la digestion.',
    keyBenefits: [
      'Soutient le confort digestif après un repas copieux',
      'Effet tonique et rafraîchissant naturel sans caféine',
      'Association classique avec le citron vert riche en vitamine C',
    ],
    howToUse:
      'Mixez le gingembre frais avec son jus filtré avant d’ajouter le citron vert au dernier moment pour conserver toute la fraîcheur des agrumes.',
    preparationSteps: [
      'Lavez soigneusement 300 g de gingembre frais (inutile de tout peler s’il est bien jeune).',
      'Mixez-le avec 1 L d’eau fraîche puis pressez à travers un linge propre ou une passoire fine.',
      'Incorporez le jus de 3 à 4 citrons verts et quelques feuilles de menthe froissées.',
      'Allongez avec de l’eau fraîche ou du jus d’ananas pour adoucir le côté corsé.',
    ],
    idealMoment: 'Après le déjeuner ou en petite gorgée tonique le matin',
    pairingTip: 'Ajoutez une rondelle d’ananas Victoria ou une pincée de clou de girofle pour une note gourmande.',
    storageTip: 'Les racines fermes se conservent 2 à 3 semaines au bas du réfrigérateur dans un sac kraft.',
  },
  {
    id: 'conseil-corossol-thies',
    productId: 'corossol-thies',
    category: 'Digestion & Hydratation',
    title: 'Corossol de Thiès : douceur crémeuse et pause détente',
    wolofLabel: 'Corossol bu tooy',
    readTime: '2 min',
    summary:
      'Apprécié pour sa chair blanche veloutée, le corossol est une source douce de fibres, d’eau et de vitamines pour toute la maison.',
    keyBenefits: [
      'Riche en eau et en fibres pour une dégustation légère et rassasiante',
      'Saveur naturellement douce-acidulée qui demande peu ou pas de sucre ajouté',
      'Idéal en dessert du soir ou en boisson onctueuse après le repas',
    ],
    howToUse:
      'Attendez que la peau cède légèrement sous le doigt : la chair est alors fondante à la cuillère et se mixe facilement sans amertume.',
    preparationSteps: [
      'Coupez le corossol mûr en deux et prélevez la chair blanche à la cuillère.',
      'Retirez soigneusement les graines noires avant de déguster ou de mixer.',
      'Mixez la pulpe avec un peu d’eau fraîche, un trait de citron vert et une pincée de muscade.',
      'Servez immédiatement bien frais dans des verres givrés.',
    ],
    idealMoment: 'En dessert ou en pause apaisante en fin de journée',
    pairingTip: 'Merveilleux en duo avec de la papaye bien mûre ou un filet de citron vert.',
    storageTip: 'Faites mûrir à température ambiante ; une fois tendre, placez-le au frais et consommez sous 24 à 48 h.',
  },
  {
    id: 'conseil-mangue-kent',
    productId: 'mangue-kent-senegal',
    category: 'Conservation & Maturité',
    title: 'Mangues Kent : reconnaître la maturité idéale et bien conserver',
    wolofLabel: 'Mango Kent',
    readTime: '2 min',
    summary:
      'Sans fibres et gorgée de bêta-carotène, la mangue Kent révèle tout son parfum quand elle est dégustée au bon moment.',
    keyBenefits: [
      'Source de vitamine A (bêta-carotène) et de vitamine C',
      'Chair tendre sans fibres, facile à savourer par les enfants et les aînés',
      'Apporte une énergie fruitée naturelle idéale avant ou après un effort',
    ],
    howToUse:
      'Ne vous fiez pas seulement à la couleur rouge : sentez le pédoncule (parfum sucré) et testez une légère souplesse sous la pression du pouce.',
    preparationSteps: [
      'Pour une dégustation le jour même, choisissez des fruits souples et parfumés.',
      'Pour étaler sur 3 à 4 jours, gardez les mangues un peu plus fermes à température ambiante.',
      'Coupez deux joues de chaque côté du noyau puis quadrillez la chair sans percer la peau.',
      'Retournez la peau pour déguster les dés en « hérisson » sans gaspiller une goutte.',
    ],
    idealMoment: 'Au petit-déjeuner, en dessert ou en smoothie frais',
    pairingTip: 'Sublimez vos tranches avec un filet de citron vert ou quelques feuilles de menthe.',
    storageTip: 'Ne réfrigérez jamais une mangue encore ferme (le froid bloque sa maturation). Placez-la au frais seulement une fois mûre.',
  },
  {
    id: 'conseil-ditakh-cayor',
    productId: 'ditakh-frais-cayor',
    category: 'Énergie & Immunité',
    title: 'Ditakh frais du Cayor : concentré vert de vitamine C',
    wolofLabel: 'Ditax bu neex',
    readTime: '2 min',
    summary:
      'Trésor des cueillettes sauvages sénégalaises, le ditakh séduit par sa pulpe vert émeraude parfumée et très riche en micronutriments.',
    keyBenefits: [
      'Parmi les fruits locaux les plus riches en vitamine C naturelle',
      'Apporte des fibres intéressantes pour le bien-être intestinal',
      'Saveur unique sucrée-acidulée qui rafraîchit immédiatement',
    ],
    howToUse:
      'Dégustez la pulpe directement à la main après ouverture de la coque, ou préparez un jus sans cuisson pour préserver sa couleur verte éclatante.',
    preparationSteps: [
      'Cassez la coque sèche et récupérez la pulpe verte autour du noyau.',
      'Rincez vos mains puis plongez la pulpe dans de l’eau fraîche quelques minutes.',
      'Mélangez à la cuillère pour détacher la chair sans écraser les fibres amères.',
      'Filtrez, ajoutez un filet de citron vert et servez bien frais sans attendre.',
    ],
    idealMoment: 'En pause fraîcheur de milieu de journée',
    pairingTip: 'Exquis mélangé à un peu de sucre de canne léger ou d’extrait de menthe fraîche.',
    storageTip: 'Gardez les fruits entiers dans un panier aéré et frais ; une fois ouvert, consommez le jus dans la journée.',
  },
  {
    id: 'conseil-papaye-locale',
    productId: 'papaye-locale-niayes',
    category: 'Digestion & Hydratation',
    title: 'Papaye locale : l’alliée légère dès le petit-déjeuner',
    wolofLabel: 'Papaye bu neex',
    readTime: '2 min',
    summary:
      'Fondante, douce et peu calorique, la papaye Solo des Niayes est particulièrement appréciée pour la légèreté qu’elle apporte à table.',
    keyBenefits: [
      'Contient naturellement des enzymes digestives (papaïne) appréciées après les repas',
      'Riche en vitamine C, vitamine A et eau désaltérante',
      'Texture moelleuse idéale pour les enfants comme pour les personnes âgées',
    ],
    howToUse:
      'Coupez-la dans la longueur, retirez les graines et arrosez la chair corail de quelques gouttes de citron vert pour réveiller toute sa douceur.',
    preparationSteps: [
      'Choisissez une papaye à peau majoritairement jaune-orangée et légèrement souple.',
      'Fendez-la en deux, épépinez-la délicatement à la cuillère.',
      'Coupez en quartiers ou en cubes pour une salade de fruits du matin.',
      'Pour un smoothie express, mixez-la avec du corossol ou de l’ananas frais.',
    ],
    idealMoment: 'À jeun ou au petit-déjeuner pour démarrer en douceur',
    pairingTip: 'Un simple filet de citron vert transforme le parfum de la papaye locale.',
    storageTip: 'Laissez mûrir hors du frigo. Une fois coupée, emballez les quartiers et dégustez sous 48 h au frais.',
  },
  {
    id: 'conseil-madd-casamance',
    productId: 'madd-casamance',
    category: 'Conservation & Maturité',
    title: 'Madd de Casamance : bien choisir et savourer sa pulpe dorée',
    wolofLabel: 'Màdd bu Casamance',
    readTime: '2 min',
    summary:
      'Fruit emblématique de Casamance, le madd offre une pulpe généreuse et acidulée qui invite au partage en famille.',
    keyBenefits: [
      'Apport naturel en glucides fruités et en vitamine C',
      'Format convivial à déguster nature ou assaisonné selon les envies',
      'Excellente base pour des jus acidulés très rafraîchissants',
    ],
    howToUse:
      'Choisissez des gousses lourdes et bien souples. Ouvrez-les pour déguster la pulpe autour des graines, nature ou avec une pointe de sel-piment.',
    preparationSteps: [
      'Tapotez légèrement la gousse pour repérer une coque fine et une pulpe juteuse.',
      'Coupez la coque sur le tour pour libérer les quartiers de pulpe dorée.',
      'Assaisonnez très légèrement avec un peu de sucre, sel ou piment selon la tradition.',
      'Pour en faire un jus, laissez tremper la pulpe dans l’eau froide puis filtrez avant de servir.',
    ],
    idealMoment: 'À partager l’après-midi entre proches',
    pairingTip: 'Un petit bol de sucre et une pincée de sel-piment relèvent toute son acidité naturelle.',
    storageTip: 'Conservez les gousses entières au frais dans un sachet perforé pour éviter qu’elles ne sèchent.',
  },
  {
    id: 'conseil-darkasse-cajou',
    productId: 'darkasse-cajou-senegal',
    category: 'Recettes & Jus maison',
    title: 'Darkassé (pomme de cajou) : jus frais ultra-vitaminé',
    wolofLabel: 'Darkassé',
    readTime: '2 min',
    summary:
      'Très juteuse et parfumée, la pomme de cajou fraîche de Casamance se déguste vite après récolte pour profiter de toute sa fraîcheur.',
    keyBenefits: [
      'Très riche en eau et source remarquable de vitamine C',
      'Goût fruité unique légèrement astringent très désaltérant',
      'Parfaitement adaptée aux jus maison express',
    ],
    howToUse:
      'Rincez bien les fruits à l’eau fraîche et pressez-les le jour même pour adoucir leur côté astringent et capturer tout le jus sucré.',
    preparationSteps: [
      'Retirez délicatement la noix fixée à l’extrémité et rincez les pommes.',
      'Coupez-les en morceaux puis mixez brièvement avec un peu d’eau glacée.',
      'Filtrez bien afin d’obtenir un jus limpide et doré.',
      'Ajoutez un trait de citron vert et quelques glaçons avant de servir.',
    ],
    idealMoment: 'Bien frais en milieu de journée',
    pairingTip: 'Une touche de gingembre ou d’ananas adoucit naturellement l’astringence du darkassé.',
    storageTip: 'Fruit fragile : placez-le dès réception au frais et consommez-le dans les 24 à 48 h.',
  },
  {
    id: 'conseil-solom-senegal',
    productId: 'solom-senegal',
    category: 'Conservation & Maturité',
    title: 'Solom : la gourmandise sèche naturelle à garder à portée de main',
    wolofLabel: 'Solom bu neex',
    readTime: '2 min',
    summary:
      'Avec sa coque velours noire et sa pulpe orangée sucrée-acidulée, le solom se transporte facilement et se conserve longtemps sans réfrigération.',
    keyBenefits: [
      'En-cas naturel pratique pour le bureau, l’école ou les voyages',
      'Riche en saveurs acidulées qui remplacent les bonbons industriels',
      'Conservation longue durée sans additifs ni réfrigération',
    ],
    howToUse:
      'Croquez délicatement la fine coque veloutée pour libérer la pulpe orangée poudreuse et savoureuse.',
    preparationSteps: [
      'Dégustez-les nature à température ambiante pour savourer toute leur douceur.',
      'Versez une poignée dans un bol en verre pour l’accueil des invités.',
      'Pour une infusion acidulée, faites tremper les fruits décortiqués 1 h dans l’eau froide.',
      'Conservez le reste dans un sachet bien refermé pour préserver leur moelleux.',
    ],
    idealMoment: 'À tout moment de la journée comme petite pause gourmande',
    pairingTip: 'Parfait dans un assortiment terroir avec du sidèm et des arachides grillées.',
    storageTip: 'Stockez au sec et au frais dans un contenant hermétique : le solom se garde plusieurs semaines.',
  },
];
