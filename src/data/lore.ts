export type LoreTheme = 'Histoire' | 'Rivalités' | 'Factions' | 'Événements' | 'Régions';

export interface LoreQuestion {
  id: string;
  theme: LoreTheme;
  question: string;
  choices: [string, string, string, string];
  answer: number;
  explanation: string;
}

export const LORE_QUESTIONS: LoreQuestion[] = [
  {
    id: 'q1', theme: 'Rivalités',
    question: "Quelle technologie Jayce et Viktor ont-ils mise au point ensemble avant que leurs chemins ne se séparent ?",
    choices: ['La chimie-tech', "L'hextech", 'Le Z-Drive', 'La pétricite'], answer: 1,
    explanation: "Jayce et Viktor ont co-inventé l'hextech, l'art de canaliser la magie à travers des cristaux. Jayce voulait la protéger et l'encadrer ; Viktor rêvait de l'utiliser pour transcender la chair — un désaccord qui les a rendus ennemis.",
  },
  {
    id: 'q2', theme: 'Rivalités',
    question: 'Quel lien unit Jinx et Vi ?',
    choices: ['Elles sont mère et fille', 'Elles sont sœurs', 'Elles sont cousines', 'Aucun, ce sont de simples rivales'], answer: 1,
    explanation: "Jinx et Vi sont sœurs, orphelines des bas-fonds de Zaun. Séparées dans leur enfance, l'une est devenue une criminelle instable, l'autre une agente de Piltover — une fracture que la série Arcane a rendue célèbre.",
  },
  {
    id: 'q3', theme: 'Rivalités',
    question: 'Pourquoi Shen et Zed sont-ils devenus ennemis ?',
    choices: [
      'Zed a volé la lame de Shen',
      "Zed a tué Kusho, le père de Shen et leur maître",
      'Shen a banni Zed de Ionia',
      'Ils se disputaient la main d\'Akali',
    ], answer: 1,
    explanation: "Zed, élève de l'Ordre Kinkou, s'est tourné vers les arts interdits de l'ombre et a assassiné Kusho, leur maître et père de Shen. Il a ensuite fondé l'Ordre de l'Ombre, opposé à l'équilibre défendu par Shen.",
  },
  {
    id: 'q4', theme: 'Rivalités',
    question: "Comment Xerath a-t-il trahi l'empereur Azir ?",
    choices: [
      'Il a livré Shurima au Néant',
      "Il a interrompu le rituel d'Ascension pour s'en emparer",
      'Il a empoisonné Azir lors d\'un banquet',
      'Il a pactisé avec les Darkin',
    ], answer: 1,
    explanation: "Esclave et conseiller d'Azir, Xerath a détourné le rituel d'Ascension sous le Disque solaire : Azir a été tué et Xerath est devenu un être d'énergie pure. Des millénaires plus tard, Azir est revenu à la vie pour venger cette trahison.",
  },
  {
    id: 'q5', theme: 'Événements',
    question: "Quel événement cataclysmique a transformé les Îles Bénies en Îles Obscures ?",
    choices: ['La Grande Invasion', 'La Ruine', 'La Guerre des Runes', "L'Éveil du Néant"], answer: 1,
    explanation: "La Ruine a été déclenchée par le roi Viego qui voulait ressusciter sa défunte épouse Isolde. Le rituel a répandu la Brume Noire, faisant des Îles Bénies un royaume maudit peuplé de spectres.",
  },
  {
    id: 'q6', theme: 'Histoire',
    question: "Qui a fondé le royaume de Demacia ?",
    choices: [
      'Des réfugiés fuyant la magie destructrice de la Guerre des Runes',
      'Un ordre de mages de Targon',
      'Les rois-guerriers de Noxus',
      'Les Ascendants de Shurima',
    ], answer: 0,
    explanation: "Demacia a été fondée par des réfugiés traumatisés par la Guerre des Runes. Protégés par la pétricite, une pierre qui absorbe la magie, ils ont bâti un royaume méfiant envers toute forme de sorcellerie.",
  },
  {
    id: 'q7', theme: 'Factions',
    question: 'Quel minerai protège Demacia de la magie ?',
    choices: ['Le cristal hextech', 'La glace pure', 'La pétricite', "L'obsidienne du Néant"], answer: 2,
    explanation: "La pétricite est une pierre blanche capable d'absorber et de neutraliser la magie. Elle forme les murailles de Demacia et sert aussi à enfermer les mages, comme Sylas l'a appris à ses dépens.",
  },
  {
    id: 'q8', theme: 'Événements',
    question: "Quel pays Noxus a-t-il envahi, provoquant la résistance d'Irelia ?",
    choices: ['Demacia', 'Ionia', 'Le Freljord', 'Shurima'], answer: 1,
    explanation: "L'invasion noxienne d'Ionia a déchiré la Première Terre. Irelia est devenue un symbole de résistance après la bataille du monastère de Placidium, en faisant danser ses lames contre les soldats noxiens.",
  },
  {
    id: 'q9', theme: 'Factions',
    question: "Qui dirige Noxus aujourd'hui depuis le renversement de Boram Darkwill ?",
    choices: ['Darius', 'LeBlanc', 'Swain', 'Mordekaiser'], answer: 2,
    explanation: "Jericho Swain a renversé l'empereur Boram Darkwill lors d'un coup d'État. Il gouverne en tant que Grand général et partage le pouvoir au sein du Triumvirat, avec Darius en bras armé.",
  },
  {
    id: 'q10', theme: 'Régions',
    question: 'Qui sont les trois reines-sœurs légendaires du Freljord ?',
    choices: [
      'Ashe, Sejuani et Lissandra',
      'Avarosa, Serylda et Lissandra',
      'Anivia, Ashe et Avarosa',
      'Serylda, Sejuani et Braum',
    ], answer: 1,
    explanation: "Avarosa, Serylda et Lissandra régnaient sur le Freljord antique. Lissandra a trahi ses sœurs en s'alliant aux Observateurs. Aujourd'hui, Ashe se réclame d'Avarosa et Sejuani de Serylda.",
  },
  {
    id: 'q11', theme: 'Régions',
    question: 'Quelle ville est séparée en deux mondes, l\'un en surface, l\'autre en contrebas ?',
    choices: ['Bilgewater et Serpentine', 'Piltover et Zaun', 'Demacia et Fossbarrow', 'Nashramae et Bel\'zhun'], answer: 1,
    explanation: "Piltover, la Cité du Progrès, s'élève au-dessus de Zaun, la ville souterraine aux brumes chimiques. Les deux cités sont liées par le commerce mais séparées par d'immenses inégalités.",
  },
  {
    id: 'q12', theme: 'Histoire',
    question: "Qu'est-ce que la Guerre des Runes ?",
    choices: [
      'Une guerre civile ionienne',
      'Un conflit dévastateur mené avec les Runes Telluriques',
      'La rébellion des Darkin contre Shurima',
      'Une guerre commerciale entre Piltover et Bilgewater',
    ], answer: 1,
    explanation: "La Guerre des Runes opposa de puissants mages s'arrachant les Runes Telluriques, fragments du pouvoir de création. Ses ravages faillirent détruire Runeterra et poussèrent à la création des Gardiens et de Demacia.",
  },
  {
    id: 'q13', theme: 'Factions',
    question: "Comment s'appelle l'ordre ninja dirigé par Shen ?",
    choices: ["L'Ordre de l'Ombre", "L'Ordre Kinkou", 'Les Sentinelles de la Lumière', 'La Confrérie Navori'], answer: 1,
    explanation: "L'Ordre Kinkou, composé de Shen, Kennen et anciennement d'Akali, veille à l'équilibre entre le royaume spirituel et le monde matériel en Ionia.",
  },
  {
    id: 'q14', theme: 'Factions',
    question: "Quels champions font partie des Sentinelles de la Lumière qui combattent la Ruine ?",
    choices: ['Lucian, Senna et Vayne', 'Garen, Lux et Jarvan IV', 'Thresh, Viego et Kalista', 'Darius, Draven et Swain'], answer: 0,
    explanation: "Les Sentinelles de la Lumière sont un ordre ancien voué à combattre la Brume Noire. Lucian et Senna en sont les figures emblématiques ; Vayne, Akshan ou Olaf les ont rejoints lors de la Ruine.",
  },
  {
    id: 'q15', theme: 'Histoire',
    question: "Comment Pyke est-il revenu d'entre les morts ?",
    choices: [
      'Ressuscité par la Brume Noire de Viego',
      "Laissé pour mort et englouti, il est revenu des profondeurs de la Fosse aux mouchards",
      'Grâce à un pacte avec Nami',
      'Par la magie de Nautilus',
    ], answer: 1,
    explanation: "Harponneur de Bilgewater, Pyke a été trahi par son équipage et dévoré par une créature des profondeurs. Il est revenu, rongé par les abysses, pour éliminer tous les noms de sa liste.",
  },
  {
    id: 'q16', theme: 'Régions',
    question: "Où se trouve le Disque solaire d'où Azir est réapparu ?",
    choices: ['À Targon', 'À Shurima', 'Au Freljord', 'À Ixtal'], answer: 1,
    explanation: "Le Disque solaire flotte au-dessus de la capitale de Shurima. Lorsque le sang d'Azir l'a réveillé grâce à Sivir, sa descendante, l'empereur s'est relevé et l'ancienne cité est sortie des sables.",
  },
  {
    id: 'q17', theme: 'Histoire',
    question: "Que sont les Darkin ?",
    choices: [
      'Des démons du Néant',
      "D'anciens Ascendants de Shurima corrompus et emprisonnés dans des armes",
      'Des esprits du Freljord',
      'Des cyborgs zaunites',
    ], answer: 1,
    explanation: "Les Darkin étaient des Ascendants de Shurima. Corrompus, ils ont semé la guerre avant d'être emprisonnés dans leurs armes. Aatrox, Varus, Naafiri et Rhaast, la faux de Kayn, en font partie.",
  },
  {
    id: 'q18', theme: 'Régions',
    question: "Quel est le surnom de Bilgewater ?",
    choices: ['La Cité du Progrès', 'La Cité des Serpents', 'Le Cœur de glace', 'La Cité Éternelle'], answer: 1,
    explanation: "Bilgewater est surnommée la Cité des Serpents, du nom des serpents de mer chassés dans ses eaux. Port pirate sans loi, elle a vu Miss Fortune renverser Gangplank pour en prendre le contrôle.",
  },
  {
    id: 'q19', theme: 'Événements',
    question: "Quel acte de Miss Fortune a provoqué la chute de Gangplank ?",
    choices: [
      'Elle a fait exploser son navire, le Massacre',
      'Elle l\'a vendu à Noxus',
      'Elle lui a volé ses oranges',
      'Elle l\'a défié en duel public',
    ], answer: 0,
    explanation: "Pour venger la mort de sa famille, Miss Fortune a fait exploser le Massacre, le navire de Gangplank. Il a survécu, défiguré et affaibli, mais a perdu son trône de roi pirate.",
  },
  {
    id: 'q20', theme: 'Rivalités',
    question: "Quel lien unit Yasuo et Yone ?",
    choices: ['Maître et élève', 'Frères', 'Rivaux au sein de Noxus', 'Père et fils'], answer: 1,
    explanation: "Yone est le frère aîné de Yasuo. Croyant Yasuo coupable du meurtre de leur maître, il l'a affronté et a péri de sa lame. Revenu d'entre les morts, il chasse désormais les démons.",
  },
  {
    id: 'q21', theme: 'Factions',
    question: "Qui sont les Aspects de Targon ?",
    choices: [
      'Des mages de Demacia',
      "Des êtres célestes qui habitent les corps de mortels choisis",
      'Des yordles anciens',
      'Des prêtres du Néant',
    ], answer: 1,
    explanation: "Les Aspects sont des entités célestes qui s'incarnent dans des mortels ayant gravi le mont Targon. Leona porte l'Aspect du Soleil, Diana celui de la Lune, Pantheon celui de la Guerre.",
  },
  {
    id: 'q22', theme: 'Régions',
    question: "Quel peuple vient de la ville cachée de Bandle ?",
    choices: ['Les Vastaya', 'Les Yordles', 'Les Trolls', 'Les Minotaures'], answer: 1,
    explanation: "Bandle est la terre féerique des Yordles, comme Teemo, Tristana ou Lulu. Elle n'est accessible que par des portails mystérieux disséminés à travers Runeterra.",
  },
  {
    id: 'q23', theme: 'Événements',
    question: "Qu'est-ce qui a englouti l'ancienne cité d'Icathia ?",
    choices: ['Une éruption volcanique', 'Le Néant, invoqué par ses propres mages', 'La Brume Noire', 'Les armées d\'Azir'], answer: 1,
    explanation: "Révoltés contre Shurima, les mages d'Icathia ont ouvert une brèche vers le Néant. Les créatures du Néant ont dévoré la cité, et la faille menace toujours Runeterra.",
  },
  {
    id: 'q24', theme: 'Rivalités',
    question: "Pourquoi Lucian traque-t-il Thresh ?",
    choices: [
      'Thresh a volé ses pistolets',
      "Thresh a emprisonné l'âme de sa femme Senna dans sa lanterne",
      'Thresh a tué son frère',
      'Thresh a détruit sa cité natale',
    ], answer: 1,
    explanation: "Thresh a tué Senna et enfermé son âme dans sa lanterne. Lucian l'a traqué sans relâche jusqu'à ce qu'il réussisse à la libérer ; Senna est revenue, transformée par la Brume.",
  },
  {
    id: 'q25', theme: 'Factions',
    question: "Quelle famille noble de Demacia est celle de Garen et Lux ?",
    choices: ['Les Lightshield', 'Les Crownguard', 'Les Buvelle', 'Les Laurent'], answer: 1,
    explanation: "Garen et Lux appartiennent à la famille Crownguard, protectrice historique de la couronne Lightshield. Le secret de la magie de Lux pèse lourd dans ce royaume hostile aux mages.",
  },
  {
    id: 'q26', theme: 'Histoire',
    question: "Quelle substance chimique est à l'origine de nombreuses mutations à Zaun ?",
    choices: ['La pétricite', 'Le shimmer (Lueur)', 'Le cristal hextech', 'La Brume Noire'], answer: 1,
    explanation: "Le shimmer, ou Lueur, est une drogue chimique zaunite qui décuple la force mais déforme le corps. Silco s'en est servi pour bâtir son empire dans les bas-fonds.",
  },
  {
    id: 'q27', theme: 'Événements',
    question: "Qui Sylas a-t-il manipulé pour s'évader de sa prison demacienne ?",
    choices: ['Garen', 'Lux', 'Jarvan IV', 'Fiora'], answer: 1,
    explanation: "Lux rendait visite à Sylas en prison pour apprendre à maîtriser sa magie. Lors de son exécution, il a absorbé sa magie pour briser ses chaînes et lancer une révolution des mages.",
  },
  {
    id: 'q28', theme: 'Régions',
    question: "Quelle région est la terre d'origine de l'Ordre Kinkou et des Vastaya ?",
    choices: ['Ionia', 'Noxus', 'Targon', 'Piltover'], answer: 0,
    explanation: "Ionia, la Première Terre, est imprégnée de magie spirituelle. On y trouve l'Ordre Kinkou, de nombreux Vastaya comme Ahri ou Xayah, et des temples millénaires.",
  },
];
