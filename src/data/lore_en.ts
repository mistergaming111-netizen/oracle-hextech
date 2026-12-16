/** Questions de lore en anglais (version EN du site), mêmes identifiants que LORE_QUESTIONS. */
export const LORE_EN: Record<string, { question: string; choices: [string, string, string, string]; explanation: string }> = {
  q1: {
    question: 'What technology did Jayce and Viktor develop together before their paths split?',
    choices: ['Chemtech', 'Hextech', 'The Z-Drive', 'Petricite'],
    explanation: 'Jayce and Viktor co-invented hextech, the art of channelling magic through crystals. Jayce wanted to protect and regulate it; Viktor dreamed of using it to transcend the flesh — a disagreement that made them enemies.',
  },
  q2: {
    question: 'How are Jinx and Vi related?',
    choices: ['Mother and daughter', 'Sisters', 'Cousins', 'Not at all, they are just rivals'],
    explanation: 'Jinx and Vi are sisters, orphans from the depths of Zaun. Separated as children, one became an unstable criminal and the other a Piltover enforcer — a rift made famous by the series Arcane.',
  },
  q3: {
    question: 'Why did Shen and Zed become enemies?',
    choices: ['Zed stole Shen’s blade', 'Zed killed Kusho, Shen’s father and their master', 'Shen banished Zed from Ionia', 'They fought over Akali'],
    explanation: 'Zed, a student of the Kinkou Order, turned to the forbidden shadow arts and murdered Kusho, their master and Shen’s father. He then founded the Order of Shadow, opposed to the balance Shen defends.',
  },
  q4: {
    question: 'How did Xerath betray Emperor Azir?',
    choices: ['He handed Shurima to the Void', 'He interrupted the Ascension ritual to seize it', 'He poisoned Azir at a banquet', 'He made a pact with the Darkin'],
    explanation: 'A slave and advisor to Azir, Xerath hijacked the Ascension ritual beneath the Sun Disc: Azir was killed and Xerath became a being of pure energy. Millennia later, Azir returned to life to avenge this betrayal.',
  },
  q5: {
    question: 'Which cataclysm turned the Blessed Isles into the Shadow Isles?',
    choices: ['The Great Invasion', 'The Ruination', 'The Rune Wars', 'The Void Awakening'],
    explanation: 'The Ruination was unleashed by King Viego, who wanted to resurrect his late wife Isolde. The ritual spread the Black Mist, turning the Blessed Isles into a cursed realm haunted by spectres.',
  },
  q6: {
    question: 'Who founded the kingdom of Demacia?',
    choices: ['Refugees fleeing the destructive magic of the Rune Wars', 'An order of Targonian mages', 'The warrior kings of Noxus', 'The Ascended of Shurima'],
    explanation: 'Demacia was founded by refugees scarred by the Rune Wars. Protected by petricite, a stone that absorbs magic, they built a kingdom wary of all sorcery.',
  },
  q7: {
    question: 'Which mineral protects Demacia from magic?',
    choices: ['Hextech crystal', 'True Ice', 'Petricite', 'Void obsidian'],
    explanation: 'Petricite is a white stone able to absorb and neutralise magic. It forms Demacia’s walls and is also used to imprison mages, as Sylas learned the hard way.',
  },
  q8: {
    question: 'Which land did Noxus invade, sparking Irelia’s resistance?',
    choices: ['Demacia', 'Ionia', 'The Freljord', 'Shurima'],
    explanation: 'The Noxian invasion of Ionia tore the First Lands apart. Irelia became a symbol of resistance after the battle at the Placidium, her blades dancing against the Noxian soldiers.',
  },
  q9: {
    question: 'Who has ruled Noxus since Boram Darkwill was overthrown?',
    choices: ['Darius', 'LeBlanc', 'Swain', 'Mordekaiser'],
    explanation: 'Jericho Swain overthrew Emperor Boram Darkwill in a coup. He rules as Grand General and shares power within the Trifarix, with Darius as its might.',
  },
  q10: {
    question: 'Who are the three legendary sister queens of the Freljord?',
    choices: ['Ashe, Sejuani and Lissandra', 'Avarosa, Serylda and Lissandra', 'Anivia, Ashe and Avarosa', 'Serylda, Sejuani and Braum'],
    explanation: 'Avarosa, Serylda and Lissandra ruled the ancient Freljord. Lissandra betrayed her sisters by siding with the Watchers. Today Ashe claims Avarosa’s legacy and Sejuani Serylda’s.',
  },
  q11: {
    question: 'Which city is split into two worlds, one above and one below?',
    choices: ['Bilgewater and the Serpent Isles', 'Piltover and Zaun', 'Demacia and Fossbarrow', 'Nashramae and Bel’zhun'],
    explanation: 'Piltover, the City of Progress, rises above Zaun, the underground city of chemical fumes. The two are bound by trade but divided by huge inequality.',
  },
  q12: {
    question: 'What were the Rune Wars?',
    choices: ['An Ionian civil war', 'A devastating conflict fought with the World Runes', 'The Darkin rebellion against Shurima', 'A trade war between Piltover and Bilgewater'],
    explanation: 'The Rune Wars pitted powerful mages against each other over the World Runes, shards of the power of creation. The devastation nearly destroyed Runeterra and led to the Guardians and to Demacia.',
  },
  q13: {
    question: 'What is the name of the ninja order led by Shen?',
    choices: ['The Order of Shadow', 'The Kinkou Order', 'The Sentinels of Light', 'The Navori Brotherhood'],
    explanation: 'The Kinkou Order — Shen, Kennen and formerly Akali — preserves the balance between the spirit realm and the material world in Ionia.',
  },
  q14: {
    question: 'Which champions belong to the Sentinels of Light who fight the Ruination?',
    choices: ['Lucian, Senna and Vayne', 'Garen, Lux and Jarvan IV', 'Thresh, Viego and Kalista', 'Darius, Draven and Swain'],
    explanation: 'The Sentinels of Light are an ancient order sworn to fight the Black Mist. Lucian and Senna are its iconic figures; Vayne, Akshan and Olaf joined them during the Ruination.',
  },
  q15: {
    question: 'How did Pyke come back from the dead?',
    choices: ['Raised by Viego’s Black Mist', 'Left for dead and swallowed by the deep, he returned from the Bloodharbor depths', 'Through a pact with Nami', 'By Nautilus’s magic'],
    explanation: 'A Bilgewater harpooner, Pyke was betrayed by his crew and devoured by a creature of the deep. He returned, consumed by the abyss, to cross out every name on his list.',
  },
  q16: {
    question: 'Where is the Sun Disc from which Azir reappeared?',
    choices: ['In Targon', 'In Shurima', 'In the Freljord', 'In Ixtal'],
    explanation: 'The Sun Disc floats above the capital of Shurima. When Azir’s blood awakened it through Sivir, his descendant, the emperor rose again and the ancient city emerged from the sands.',
  },
  q17: {
    question: 'What are the Darkin?',
    choices: ['Demons of the Void', 'Ancient Ascended of Shurima, corrupted and imprisoned in weapons', 'Spirits of the Freljord', 'Zaunite cyborgs'],
    explanation: 'The Darkin were Ascended of Shurima. Corrupted, they spread war before being imprisoned in their weapons. Aatrox, Varus, Naafiri and Rhaast, Kayn’s scythe, are among them.',
  },
  q18: {
    question: 'What is Bilgewater’s nickname?',
    choices: ['The City of Progress', 'The City of Serpents', 'The Heart of Ice', 'The Eternal City'],
    explanation: 'Bilgewater is known as the City of Serpents, after the sea serpents hunted in its waters. In this lawless pirate port, Miss Fortune overthrew Gangplank to take control.',
  },
  q19: {
    question: 'What did Miss Fortune do to bring down Gangplank?',
    choices: ['She blew up his ship, the Dead Pool', 'She sold him to Noxus', 'She stole his oranges', 'She challenged him to a public duel'],
    explanation: 'To avenge her family, Miss Fortune blew up Gangplank’s ship, the Dead Pool. He survived, scarred and weakened, but lost his throne as pirate king.',
  },
  q20: {
    question: 'How are Yasuo and Yone related?',
    choices: ['Master and student', 'Brothers', 'Rivals within Noxus', 'Father and son'],
    explanation: 'Yone is Yasuo’s older brother. Believing Yasuo guilty of murdering their master, he fought him and died by his blade. Back from the dead, he now hunts demons.',
  },
  q21: {
    question: 'Who are the Aspects of Targon?',
    choices: ['Demacian mages', 'Celestial beings who inhabit the bodies of chosen mortals', 'Ancient yordles', 'Priests of the Void'],
    explanation: 'The Aspects are celestial entities who take mortal hosts that climbed Mount Targon. Leona bears the Aspect of the Sun, Diana that of the Moon, Pantheon that of War.',
  },
  q22: {
    question: 'Which people come from the hidden city of Bandle?',
    choices: ['The Vastaya', 'The Yordles', 'The Trolls', 'The Minotaurs'],
    explanation: 'Bandle City is the fae homeland of the yordles, like Teemo, Tristana and Lulu. It can only be reached through mysterious portals scattered across Runeterra.',
  },
  q23: {
    question: 'What swallowed the ancient city of Icathia?',
    choices: ['A volcanic eruption', 'The Void, summoned by its own mages', 'The Black Mist', 'Azir’s armies'],
    explanation: 'Rebelling against Shurima, Icathia’s mages opened a breach to the Void. Its creatures devoured the city, and the rift still threatens Runeterra.',
  },
  q24: {
    question: 'Why does Lucian hunt Thresh?',
    choices: ['Thresh stole his pistols', 'Thresh imprisoned the soul of his wife Senna in his lantern', 'Thresh killed his brother', 'Thresh destroyed his home city'],
    explanation: 'Thresh killed Senna and trapped her soul in his lantern. Lucian hunted him relentlessly until he freed her; Senna returned, transformed by the Mist.',
  },
  q25: {
    question: 'Which Demacian noble family do Garen and Lux belong to?',
    choices: ['The Lightshields', 'The Crownguards', 'The Buvelles', 'The Laurents'],
    explanation: 'Garen and Lux belong to the Crownguard family, historic protectors of the Lightshield crown. The secret of Lux’s magic weighs heavily in a kingdom hostile to mages.',
  },
  q26: {
    question: 'Which chemical substance causes many mutations in Zaun?',
    choices: ['Petricite', 'Shimmer', 'Hextech crystal', 'The Black Mist'],
    explanation: 'Shimmer is a Zaunite chemical drug that multiplies strength but warps the body. Silco used it to build his empire in the undercity.',
  },
  q27: {
    question: 'Whom did Sylas manipulate to escape his Demacian prison?',
    choices: ['Garen', 'Lux', 'Jarvan IV', 'Fiora'],
    explanation: 'Lux visited Sylas in prison to learn to control her magic. At his execution, he absorbed her magic to break his chains and start a mage revolution.',
  },
  q28: {
    question: 'Which region is home to the Kinkou Order and the Vastaya?',
    choices: ['Ionia', 'Noxus', 'Targon', 'Piltover'],
    explanation: 'Ionia, the First Lands, is steeped in spirit magic. It is home to the Kinkou Order, many Vastaya such as Ahri and Xayah, and ancient temples.',
  },
};
