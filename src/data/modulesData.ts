 export interface CouleurItem {
  id: string;
  hex: string;
  nom: { fr: string; en: string };
  objet: { fr: string; en: string };
  emoji: string;
}

export interface FormeItem {
  id: string;
  nom: { fr: string; en: string };
  cotes: { fr: string; en: string };
  exemple: { fr: string; en: string };
  emoji: string;
}

export interface AnimalDetailItem {
  id: string;
  emoji: string;
  nom: { fr: string; en: string };
  cri: { fr: string; en: string };
  habitat: { fr: string; en: string };
  description: { fr: string; en: string };
}

export const COULEURS_DATA: CouleurItem[] = [
  { id: 'c1', hex: '#F77F00', nom: { fr: 'Orange', en: 'Orange' }, objet: { fr: 'Comme l’orange et la savane', en: 'Like an orange and the savanna' }, emoji: '🍊' },
  { id: 'c2', hex: '#009E60', nom: { fr: 'Vert', en: 'Green' }, objet: { fr: 'Comme la forêt et les feuilles', en: 'Like the forest and leaves' }, emoji: '🌿' },
  { id: 'c3', hex: '#E53935', nom: { fr: 'Rouge', en: 'Red' }, objet: { fr: 'Comme la fraise et le cœur', en: 'Like a strawberry and heart' }, emoji: '❤️' },
  { id: 'c4', hex: '#1E88E5', nom: { fr: 'Bleu', en: 'Blue' }, objet: { fr: 'Comme l’océan et le ciel', en: 'Like the ocean and sky' }, emoji: '🌊' },
  { id: 'c5', hex: '#FDD835', nom: { fr: 'Jaune', en: 'Yellow' }, objet: { fr: 'Comme le soleil et la banane', en: 'Like the sun and banana' }, emoji: '☀️' },
  { id: 'c6', hex: '#8E24AA', nom: { fr: 'Violet', en: 'Purple' }, objet: { fr: 'Comme le raisin et SavoirCI', en: 'Like grapes and SavoirCI' }, emoji: '🍇' },
  { id: 'c7', hex: '#EC407A', nom: { fr: 'Rose', en: 'Pink' }, objet: { fr: 'Comme le flamant rose et la fleur', en: 'Like a flamingo and flower' }, emoji: '🌸' },
  { id: 'c8', hex: '#6D4C41', nom: { fr: 'Marron', en: 'Brown' }, objet: { fr: 'Comme le cacao et le tronc d’arbre', en: 'Like cocoa and tree trunk' }, emoji: '🍫' },
  { id: 'c9', hex: '#212121', nom: { fr: 'Noir', en: 'Black' }, objet: { fr: 'Comme la nuit étoilée et l’ardoise', en: 'Like starry night and slate' }, emoji: '🌑' },
  { id: 'c10', hex: '#ECEFF1', nom: { fr: 'Blanc', en: 'White' }, objet: { fr: 'Comme la paix et le coton', en: 'Like peace and cotton' }, emoji: '🕊️' },
  { id: 'c11', hex: '#78909C', nom: { fr: 'Gris', en: 'Gray' }, objet: { fr: 'Comme l’éléphant et les nuages', en: 'Like an elephant and clouds' }, emoji: '🐘' },
  { id: 'c12', hex: '#00ACC1', nom: { fr: 'Turquoise', en: 'Turquoise' }, objet: { fr: 'Comme l’eau claire de la lagune', en: 'Like clear lagoon water' }, emoji: '🐬' },
];

export const FORMES_DATA: FormeItem[] = [
  { id: 'f1', nom: { fr: 'Le Cercle (Rond)', en: 'Circle' }, cotes: { fr: '0 coin, tout rond', en: '0 corners, all round' }, exemple: { fr: 'Comme un ballon ou le soleil', en: 'Like a ball or the sun' }, emoji: '🟣' },
  { id: 'f2', nom: { fr: 'Le Carré', en: 'Square' }, cotes: { fr: '4 côtés égaux', en: '4 equal sides' }, exemple: { fr: 'Comme un dé ou un mouchoir', en: 'Like a dice or handkerchief' }, emoji: '🟧' },
  { id: 'f3', nom: { fr: 'Le Triangle', en: 'Triangle' }, cotes: { fr: '3 côtés et 3 pointes', en: '3 sides and 3 corners' }, exemple: { fr: 'Comme le toit d’une case', en: 'Like a house roof' }, emoji: '🔺' },
  { id: 'f4', nom: { fr: 'Le Rectangle', en: 'Rectangle' }, cotes: { fr: '4 côtés (2 longs, 2 courts)', en: '4 sides (2 long, 2 short)' }, exemple: { fr: 'Comme le tableau de la classe', en: 'Like the classroom board' }, emoji: '🟩' },
  { id: 'f5', nom: { fr: 'L’Étoile', en: 'Star' }, cotes: { fr: '5 branches brillantes', en: '5 shining points' }, exemple: { fr: 'Comme les étoiles du ciel', en: 'Like stars in the sky' }, emoji: '⭐' },
  { id: 'f6', nom: { fr: 'Le Losange', en: 'Diamond' }, cotes: { fr: '4 côtés égaux inclinés', en: '4 equal slanted sides' }, exemple: { fr: 'Comme un cerf-volant dans le ciel', en: 'Like a kite in the sky' }, emoji: '🔶' },
  { id: 'f7', nom: { fr: 'L’Ovale', en: 'Oval' }, cotes: { fr: 'Forme allongée sans coin', en: 'Elongated round shape' }, exemple: { fr: 'Comme un œuf ou une mangue', en: 'Like an egg or a mango' }, emoji: '🥚' },
  { id: 'f8', nom: { fr: 'Le Cœur', en: 'Heart' }, cotes: { fr: 'Symbole de l’amour', en: 'Symbol of love' }, exemple: { fr: 'Comme l’amour de maman et papa', en: 'Like mom and dad’s love' }, emoji: '❤️' },
];

export const ANIMAUX_COMPLETS_DATA: AnimalDetailItem[] = [
  { id: 'an1', emoji: '🐘', nom: { fr: 'L’Éléphant', en: 'The Elephant' }, cri: { fr: 'Il barrit : Prouuuu !', en: 'It trumpets: Prouuuu!' }, habitat: { fr: 'La forêt et la savane (Parc de Taï, Comoé)', en: 'Forest and savanna (Taï & Comoé Parks)' }, description: { fr: 'Le plus grand animal terrestre d’Afrique et symbole de la Côte d’Ivoire.', en: 'Africa’s largest land animal and symbol of Côte d’Ivoire.' } },
  { id: 'an2', emoji: '🦁', nom: { fr: 'Le Lion', en: 'The Lion' }, cri: { fr: 'Il rugit : Roaaaar !', en: 'It roars: Roaaaar!' }, habitat: { fr: 'La grande savane africaine', en: 'The great African savanna' }, description: { fr: 'Le roi de la savane, il vit en famille dans les hautes herbes.', en: 'King of the savanna, living in prides in tall grass.' } },
  { id: 'an3', emoji: '🐊', nom: { fr: 'Le Crocodile', en: 'The Crocodile' }, cri: { fr: 'Il grogne : Grrrr !', en: 'It growls: Grrrr!' }, habitat: { fr: 'Les fleuves, lagunes et lacs sacrés (Yamoussoukro)', en: 'Rivers, lagoons and sacred lakes (Yamoussoukro)' }, description: { fr: 'Excellent nageur avec une queue très puissante et de grandes dents.', en: 'Great swimmer with a powerful tail and sharp teeth.' } },
  { id: 'an4', emoji: '🦜', nom: { fr: 'Le Perroquet', en: 'The Parrot' }, cri: { fr: 'Il siffle et parle : Cui-cui !', en: 'It whistles and talks: Chirp!' }, habitat: { fr: 'Les grands arbres de la forêt tropicale', en: 'Tall trees of the tropical forest' }, description: { fr: 'Un oiseau très intelligent aux plumes colorées qui aime les fruits.', en: 'A very smart colorful bird that loves fruits.' } },
  { id: 'an5', emoji: '🐢', nom: { fr: 'La Tortue', en: 'The Turtle' }, cri: { fr: 'Elle souffle doucement : Chhhh !', en: 'It hisses softly: Shhhh!' }, habitat: { fr: 'La forêt, le jardin ou l’océan (Grand-Béréby)', en: 'Forest, garden, or ocean (Grand-Béréby)' }, description: { fr: 'Elle porte sa maison solide sur son dos : sa carapace.', en: 'It carries its solid home on its back: its shell.' } },
  { id: 'an6', emoji: '🦒', nom: { fr: 'La Girafe', en: 'The Giraffe' }, cri: { fr: 'Elle meugle doucement : Mmmm !', en: 'It hums softly: Mmmm!' }, habitat: { fr: 'La savane arborée d’Afrique', en: 'The wooded savanna of Africa' }, description: { fr: 'L’animal le plus grand du monde grâce à son très long cou.', en: 'The tallest animal in the world with a very long neck.' } },
  { id: 'an7', emoji: '🦛', nom: { fr: 'L’Hippopotame', en: 'The Hippopotamus' }, cri: { fr: 'Il grogne fort : Hon-hon-hon !', en: 'It grunts loudly: Honk-honk!' }, habitat: { fr: 'Les grands fleuves (Bandama, Comoé, Sassandra)', en: 'Big rivers (Bandama, Comoé, Sassandra)' }, description: { fr: 'Il passe la journée dans l’eau fraîche et sort la nuit.', en: 'It spends the day in cool river water and comes out at night.' } },
  { id: 'an8', emoji: '🐒', nom: { fr: 'Le Singe (Chimpanzé)', en: 'The Monkey' }, cri: { fr: 'Il crie : Ouh-ouh-ah-ah !', en: 'It chatters: Ooh-ooh-ah-ah!' }, habitat: { fr: 'La forêt tropicale (Parc National de Taï)', en: 'The tropical rainforest (Taï National Park)' }, description: { fr: 'Très agile, il saute de branche en branche et adore les bananes.', en: 'Very agile, jumping from branch to branch and loving bananas.' } },
  { id: 'an9', emoji: '🐆', nom: { fr: 'La Panthère (Léopard)', en: 'The Leopard' }, cri: { fr: 'Elle feule : Rrrr-grrr !', en: 'It snarls: Rrrr-grrr!' }, habitat: { fr: 'La forêt dense et la savane', en: 'Dense forest and savanna' }, description: { fr: 'Un félin très rapide au pelage tacheté qui grimpe aux arbres.', en: 'A fast spotted big cat that climbs trees effortlessly.' } },
  { id: 'an10', emoji: '🦓', nom: { fr: 'Le Zèbre', en: 'The Zebra' }, cri: { fr: 'Il brait : Hi-han-hi !', en: 'It brays: Hee-haw!' }, habitat: { fr: 'Les plaines herbeuses de la savane', en: 'The grassy plains of the savanna' }, description: { fr: 'Il ressemble à un cheval avec de belles rayures noires et blanches.', en: 'It looks like a horse with black and white stripes.' } },
  { id: 'an11', emoji: '🐃', nom: { fr: 'Le Buffle', en: 'The Buffalo' }, cri: { fr: 'Il beugle : Meuhhh !', en: 'It bellows: Moooh!' }, habitat: { fr: 'La savane et les marécages (Parc de la Comoé)', en: 'Savanna and wetlands (Comoé Park)' }, description: { fr: 'Un animal très fort avec de grandes cornes courbées.', en: 'A strong animal with large curved horns.' } },
  { id: 'an12', emoji: '🐓', nom: { fr: 'Le Coq et la Poule', en: 'The Rooster and Hen' }, cri: { fr: 'Le coq chante : Cocoricooo !', en: 'The rooster crows: Cock-a-doodle-doo!' }, habitat: { fr: 'La cour de la maison et le village', en: 'The house yard and village' }, description: { fr: 'Le coq réveille tout le village le matin et la poule pond des œufs.', en: 'The rooster wakes the village at dawn and the hen lays eggs.' } },
  { id: 'an13', emoji: '🐐', nom: { fr: 'La Chèvre (Le Cabri)', en: 'The Goat' }, cri: { fr: 'Elle bêle : Bêêêê !', en: 'It bleats: Baaa!' }, habitat: { fr: 'Le village et la ferme', en: 'The village and farm' }, description: { fr: 'Un animal curieux et joueur qui aime manger des feuilles vertes.', en: 'A curious, playful animal that loves eating green leaves.' } },
  { id: 'an14', emoji: '🐟', nom: { fr: 'Le Poisson (Tilapia)', en: 'The Fish (Tilapia)' }, cri: { fr: 'Il fait des bulles : Bloup-bloup !', en: 'It makes bubbles: Bloop-bloop!' }, habitat: { fr: 'L’océan Atlantique, les lagunes et les rivières', en: 'Atlantic Ocean, lagoons, and rivers' }, description: { fr: 'Il respire sous l’eau avec ses branchies et nage avec ses nageoires.', en: 'It breathes underwater with gills and swims with fins.' } },
  { id: 'an15', emoji: '🐕', nom: { fr: 'Le Chien', en: 'The Dog' }, cri: { fr: 'Il aboie : Ouaf-ouaf !', en: 'It barks: Woof-woof!' }, habitat: { fr: 'La maison et la cour familiale', en: 'The house and family yard' }, description: { fr: 'Le fidèle compagnon de la famille qui garde la maison.', en: 'The loyal family companion that guards the home.' } },
  { id: 'an16', emoji: '🐈', nom: { fr: 'Le Chat', en: 'The Cat' }, cri: { fr: 'Il miaule : Miaouuu !', en: 'It meows: Meowww!' }, habitat: { fr: 'La maison et le village', en: 'The house and village' }, description: { fr: 'Il est très agile, aime dormir au soleil et chasse les souris.', en: 'Very agile, loves sleeping in the sun, and chases mice.' } },
  { id: 'an17', emoji: '🐄', nom: { fr: 'La Vache et le Bœuf', en: 'The Cow and Ox' }, cri: { fr: 'Elle meugle : Meuhhh !', en: 'It moos: Moooh!' }, habitat: { fr: 'Les pâturages et les fermes du Nord (Korhogo)', en: 'Pastures and farms in the North (Korhogo)' }, description: { fr: 'La vache nous donne du bon lait frais pour grandir.', en: 'The cow gives us fresh milk to grow strong.' } },
  { id: 'an18', emoji: '🐑', nom: { fr: 'Le Mouton', en: 'The Sheep' }, cri: { fr: 'Il bêle : Bêêê-bêêê !', en: 'It bleats: Baa-baa!' }, habitat: { fr: 'La ferme et la savane', en: 'The farm and savanna' }, description: { fr: 'Un animal doux qui vit en troupeau et mange l’herbe verte.', en: 'A gentle animal living in flocks and grazing on green grass.' } },
  { id: 'an19', emoji: '🐇', nom: { fr: 'Le Lapin (Le Lièvre)', en: 'The Rabbit (Hare)' }, cri: { fr: 'Il couine doucement : Couic-couic !', en: 'It squeaks softly: Squeak!' }, habitat: { fr: 'Les terriers dans la savane et les jardins', en: 'Burrows in the savanna and gardens' }, description: { fr: 'Avec ses longues oreilles et ses pattes rapides, il bondit vite.', en: 'With long ears and fast legs, it hops very quickly.' } },
  { id: 'an20', emoji: '🐍', nom: { fr: 'Le Serpent (Python)', en: 'The Snake (Python)' }, cri: { fr: 'Il siffle : Sssssss !', en: 'It hisses: Sssssss!' }, habitat: { fr: 'La forêt, les herbes hautes et les rochers', en: 'Forest, tall grass, and rocks' }, description: { fr: 'Il n’a pas de pattes et rampe silencieusement sur le sol.', en: 'It has no legs and slithers silently on the ground.' } },
  { id: 'an21', emoji: '🐸', nom: { fr: 'La Grenouille', en: 'The Frog' }, cri: { fr: 'Elle coasse : Coâ-coâ !', en: 'It croaks: Ribbit-ribbit!' }, habitat: { fr: 'Les mares, rivières et marigots après la pluie', en: 'Ponds, rivers, and streams after rain' }, description: { fr: 'Elle saute très haut grâce à ses longues pattes arrière.', en: 'It jumps high with strong back legs.' } },
  { id: 'an22', emoji: '🦅', nom: { fr: 'L’Aigle', en: 'The Eagle' }, cri: { fr: 'Il glatit : Kiii-kiii !', en: 'It screeches: Screech!' }, habitat: { fr: 'Les hautes montagnes (Mont Tonkpi, Mont Nimba)', en: 'High mountains (Mount Tonkpi, Mount Nimba)' }, description: { fr: 'Le roi des oiseaux avec une vue perçante dans le ciel.', en: 'King of birds with sharp eyesight soaring in the sky.' } },
  { id: 'an23', emoji: '🦉', nom: { fr: 'Le Hibou (La Chouette)', en: 'The Owl' }, cri: { fr: 'Il hulule : Hou-hou !', en: 'It hoots: Hoo-hoo!' }, habitat: { fr: 'Les creux des grands arbres de la forêt', en: 'Hollows of tall forest trees' }, description: { fr: 'Un oiseau de nuit avec de grands yeux ronds.', en: 'A night bird with big round eyes that sees in the dark.' } },
  { id: 'an24', emoji: '🦆', nom: { fr: 'Le Canard', en: 'The Duck' }, cri: { fr: 'Il cancane : Coin-coin !', en: 'It quacks: Quack-quack!' }, habitat: { fr: 'Les étangs, rivières et la basse-cour', en: 'Ponds, rivers, and farmyard' }, description: { fr: 'Ses pattes palmées lui permettent de nager sur l’eau.', en: 'Its webbed feet help it swim easily on water.' } },
  { id: 'an25', emoji: '🦋', nom: { fr: 'Le Papillon', en: 'The Butterfly' }, cri: { fr: 'Il vole en silence : Frou-frou !', en: 'It flies silently: Flutter!' }, habitat: { fr: 'Les jardins fleuris et les clairières', en: 'Flower gardens and forest clearings' }, description: { fr: 'Avant d’avoir ses ailes colorées, il était une chenille.', en: 'Before getting its colorful wings, it was a caterpillar.' } },
  { id: 'an26', emoji: '🐝', nom: { fr: 'L’Abeille', en: 'The Bee' }, cri: { fr: 'Elle bourdonne : Bzzzzz !', en: 'It buzzes: Bzzzzz!' }, habitat: { fr: 'Les ruches dans les arbres et les fleurs', en: 'Hives in trees and flowers' }, description: { fr: 'Elle butine les fleurs et fabrique le bon miel sucré.', en: 'It gathers nectar from flowers and makes sweet honey.' } },
  { id: 'an27', emoji: '🦀', nom: { fr: 'Le Crabe', en: 'The Crab' }, cri: { fr: 'Il claque ses pinces : Clic-clac !', en: 'It snaps its claws: Click-clack!' }, habitat: { fr: 'Les plages (Assinie, Grand-Bassam) et les lagunes', en: 'Beaches (Assinie, Grand-Bassam) and lagoons' }, description: { fr: 'Il marche de côté sur le sable avec deux pinces solides.', en: 'It walks sideways on the sand and has two strong claws.' } },
  { id: 'an28', emoji: '🐬', nom: { fr: 'Le Dauphin', en: 'The Dolphin' }, cri: { fr: 'Il siffle joyeusement : Cli-cli-cli !', en: 'It whistles happily: Click-whistle!' }, habitat: { fr: 'L’océan Atlantique au large de la Côte d’Ivoire', en: 'The Atlantic Ocean off Côte d’Ivoire' }, description: { fr: 'Un mammifère marin très intelligent qui saute hors des vagues.', en: 'A smart marine mammal that leaps out of the waves.' } },
  { id: 'an29', emoji: '🦈', nom: { fr: 'Le Requin', en: 'The Shark' }, cri: { fr: 'Il nage en silence : Plouf !', en: 'It swims silently: Splash!' }, habitat: { fr: 'Les eaux profondes de l’océan', en: 'Deep ocean waters' }, description: { fr: 'Un grand poisson rapide de l’océan avec un aileron.', en: 'A fast, large ocean fish with a dorsal fin.' } },
  { id: 'an30', emoji: '🐗', nom: { fr: 'Le Phacochère (Sanglier)', en: 'The Warthog' }, cri: { fr: 'Il grogne : Groin-groin !', en: 'It grunts: Oink-grunt!' }, habitat: { fr: 'La savane et la forêt claire (Parc de la Comoé)', en: 'Savanna and open woodland (Comoé Park)' }, description: { fr: 'Il court vite avec la queue dressée en l’air.', en: 'It runs fast with its tail straight up.' } },                                                                                                                                     
];
export interface ConteAfricain {
  id: string;
  illustration: string;
  titre: { fr: string; en: string };
  morale: { fr: string; en: string };
  texte: { fr: string[]; en: string[] };
}

export const CONTES_AFRICAINS_DATA: ConteAfricain[] = [
  {
    id: 'conte1',
    illustration: '🕷️🕸️🍯',
    titre: {
      fr: 'Kouakou Anansi l’Araignée et le Pot de Sagesse',
      en: 'Kouakou Anansi the Spider and the Pot of Wisdom',
    },
    morale: {
      fr: '💡 Morale : La sagesse et le savoir grandissent quand on les partage avec les autres !',
      en: '💡 Moral: Wisdom and knowledge grow when we share them with others!',
    },
    texte: {
      fr: [
        'Il était une fois, dans un beau village de Côte d’Ivoire, une petite araignée très maligne nommée Kouakou Anansi.',
        'Un jour, Anansi ramassa toute la sagesse du monde dans une grande calebasse et décida de la cacher tout en haut d’un grand fromager.',
        'Il attacha la calebasse sur son ventre et essaya de grimper, mais le gros pot l’empêchait d’embrasser le tronc de l’arbre.',
        'Son petit fils, qui le regardait d’en bas, lui cria : « Papa, attache plutôt la calebasse sur ton dos ! »',
        'Anansi comprit alors qu’un seul homme ne peut pas posséder toute l’intelligence. Il partagea la sagesse avec tout le village !',
      ],
      en: [
        'Once upon a time, in a lovely village in Côte d’Ivoire, lived a clever little spider named Kouakou Anansi.',
        'One day, Anansi gathered all the wisdom in the world into a big calabash and decided to hide it atop a tall silk-cotton tree.',
        'He tied the calabash to his belly and tried to climb, but the big pot blocked him from hugging the tree trunk.',
        'His little son watching from below shouted: “Dad, tie the calabash on your back instead!”',
        'Anansi realized one person alone cannot hold all wisdom. He shared the wisdom with the entire village!',
      ],
    },
  },
  {
    id: 'conte2',
    illustration: '🐇🐢🏁',
    titre: {
      fr: 'La Course du Lièvre et de la Tortue de la Forêt',
      en: 'The Race of the Hare and the Forest Turtle',
    },
    morale: {
      fr: '💡 Morale : Rien ne sert de courir vite, il faut travailler avec patience et régularité.',
      en: '💡 Moral: Slow and steady wins the race—work with patience and consistency.',
    },
    texte: {
      fr: [
        'Dans la savane, le lièvre rapide se moquait toujours de la tortue qui marchait lentement.',
        'La tortue lui proposa une course jusqu’au grand baobab. Le lièvre partit comme une flèche et prit une grande avance.',
        'Sûr de gagner, le lièvre s’allongea sous un manguier et s’endormit profondément.',
        'Pendant ce temps, la tortue avança pas à pas sans jamais s’arrêter, et franchit la ligne d’arrivée la première sous les applaudissements des animaux !',
      ],
      en: [
        'In the savanna, the fast hare always teased the turtle for walking slowly.',
        'The turtle challenged him to a race to the giant baobab tree. The hare dashed off and took a huge lead.',
        'Sure of winning, the hare lay down under a mango tree and fell fast asleep.',
        'Meanwhile, the turtle walked step by step without stopping, crossing the finish line first to the cheers of all animals!',
      ],
    },
  },
  {
    id: 'conte3',
    illustration: '👑🌊✨',
    titre: {
      fr: 'La Légende de la Reine Abla Pokou',
      en: 'The Legend of Queen Abla Pokou',
    },
    morale: {
      fr: '💡 Morale : Le courage et l’amour d’un chef protègent toute la communauté.',
      en: '💡 Moral: A leader’s courage and love protect the entire community.',
    },
    texte: {
      fr: [
        'Il y a très longtemps, la courageuse Reine Abla Pokou guidait son peuple vers une terre de paix en Côte d’Ivoire.',
        'Arrivés devant le grand fleuve Comoé en crue, les eaux étaient trop hautes pour traverser.',
        'Grâce au grand sacrifice de la Reine et à la solidarité de tous, les arbres géants s’inclinèrent pour former un pont au-dessus du fleuve.',
        'Tout le peuple traversa sain et sauf et fonda un royaume prospère au cœur du pays, autour de Bouaké et Sakassou.',
      ],
      en: [
        'Long ago, brave Queen Abla Pokou led her people toward a land of peace in Côte d’Ivoire.',
        'Reaching the wide Comoé River in flood, the waters were too high to cross.',
        'Through the Queen’s great sacrifice and everyone’s unity, giant trees bent down to form a bridge across the river.',
        'All the people crossed safely and founded a prosperous kingdom in the heart of the country, around Bouaké and Sakassou.',
      ],
    },
  },
  {
    id: 'conte4',
    illustration: '🐘🐜🌳',
    titre: {
      fr: 'Le Grand Éléphant et la Petite Fourmi',
      en: 'The Big Elephant and the Little Ant',
    },
    morale: {
      fr: '💡 Morale : On ne doit jamais mépriser plus petit que soi ; chacun a sa force.',
      en: '💡 Moral: Never look down on someone smaller than you; everyone has their own strength.',
    },
    texte: {
      fr: [
        'Un grand éléphant très fier marchait dans la forêt sans regarder où il posait ses grosses pattes.',
        'Une petite fourmi lui demanda poliment de faire attention à sa fourmilière, mais l’éléphant éclata de rire.',
        'Quelques jours plus tard, l’éléphant se retrouva coincé dans les lianes épaisses d’un chasseur.',
        'La petite fourmi appela toutes ses sœurs qui rongèrent les cordes en quelques minutes et libérèrent l’éléphant, qui devint leur meilleur ami.',
      ],
      en: [
        'A very proud big elephant walked through the forest without watching where he stepped.',
        'A tiny ant politely asked him to mind her anthill, but the elephant laughed out loud.',
        'A few days later, the elephant got trapped in thick vines.',
        'The little ant called all her sisters who chewed through the ropes in minutes and freed the elephant, who became their best friend.',
      ],
    },
  },
  {
    id: 'conte5',
    illustration: '🌳🥭🎶',
    titre: {
      fr: 'Le Baobab Chanteur du Village',
      en: 'The Singing Baobab of the Village',
    },
    morale: {
      fr: '💡 Morale : La politesse et le respect ouvrent toutes les portes.',
      en: '💡 Moral: Politeness and respect open every door.',
    },
    texte: {
      fr: [
        'Au milieu de la savane poussait un baobab magique rempli de fruits sucrés.',
        'Pour que l’arbre ouvre ses branches et offre ses fruits, il fallait d’abord le saluer avec respect : « Bonjour Grand Baobab, comment vas-tu ? »',
        'Les enfants polis qui saluaient l’arbre repartaient toujours avec leurs paniers pleins de délicieux fruits.',
      ],
      en: [
        'In the middle of the savanna grew a magical baobab tree full of sweet fruits.',
        'For the tree to lower its branches and share its fruit, one first had to greet it respectfully: “Good morning Great Baobab, how are you?”',
        'Polite children who greeted the tree always went home with baskets full of delicious fruit.',
      ],
    },
  },
];

export interface ExerciceLangue {
  id: string;
  ageCible: '3-4' | '5-6' | '7-8' | '9-10';
  sujet: { fr: string; en: string };
  question: { fr: string; en: string };
  options: { fr: string[]; en: string[] };
  bonneReponse: number;
}

export const LANGUES_EXERCICES_DATA: ExerciceLangue[] = [
  {
    id: 'lg1',
    ageCible: '3-4',
    sujet: { fr: '🧸 Découverte Mots (3–4 ans)', en: '🧸 Word Discovery (Ages 3–4)' },
    question: { fr: 'Comment dit-on « Bonjour » en Anglais ?', en: 'How do you say "Hello" in French?' },
    options: { fr: ['Hello 👋', 'Goodbye', 'Thank you'], en: ['Bonjour 👋', 'Au revoir', 'Merci'] },
    bonneReponse: 0,
  },
  {
    id: 'lg2',
    ageCible: '3-4',
    sujet: { fr: '🧸 Couleurs & Animaux (3–4 ans)', en: '🧸 Colors & Animals (Ages 3–4)' },
    question: { fr: 'Comment appelle-t-on le « Lion » en Anglais ?', en: 'How do you say "Lion" in French?' },
    options: { fr: ['A Cat', 'A Lion 🦁', 'A Fish'], en: ['Un Chat', 'Un Lion 🦁', 'Un Poisson'] },
    bonneReponse: 1,
  },
  {
    id: 'lg3',
    ageCible: '5-6',
    sujet: { fr: '🌱 Syllabes & Lecture (5–6 ans)', en: '🌱 Syllables & Reading (Ages 5–6)' },
    question: { fr: 'Combien de syllabes y a-t-il dans le mot « BA - NA - NE » ?', en: 'How many syllables are in "BA - NA - NA"?' },
    options: { fr: ['2 syllabes', '3 syllabes 🍌', '4 syllabes'], en: ['2 syllables', '3 syllables 🍌', '4 syllables'] },
    bonneReponse: 1,
  },
  {
    id: 'lg4',
    ageCible: '5-6',
    sujet: { fr: '🌱 Syllabes (5–6 ans)', en: '🌱 Syllables (Ages 5–6)' },
    question: { fr: 'Quelle syllabe manque pour écrire « 🥭 MAN - ___ » ?', en: 'Which syllable completes "🥭 MAN - ___"?' },
    options: { fr: ['GUE', 'TO', 'PI'], en: ['GO', 'TO', 'PI'] },
    bonneReponse: 0,
  },
  {
    id: 'lg5',
    ageCible: '5-6',
    sujet: { fr: '🌱 Syllabes (5–6 ans)', en: '🌱 Syllables (Ages 5–6)' },
    question: { fr: 'Combien de syllabes compte-t-on dans « É - LÉ - PHANT » ?', en: 'How many syllables are in "EL - E - PHANT"?' },
    options: { fr: ['2 syllabes', '3 syllabes 🐘', '5 syllabes'], en: ['2 syllables', '3 syllables 🐘', '5 syllables'] },
    bonneReponse: 1,
  },
  {
    id: 'lg6',
    ageCible: '7-8',
    sujet: { fr: '📚 Vocabulaire Bilingue (7–8 ans)', en: '📚 Bilingual Vocabulary (Ages 7–8)' },
    question: { fr: 'Que signifie le mot anglais « School » en Français ?', en: 'What does the French word "École" mean in English?' },
    options: { fr: ['La maison', 'L’école 🏫', 'Le marché'], en: ['House', 'School 🏫', 'Market'] },
    bonneReponse: 1,
  },
  {
    id: 'lg7',
    ageCible: '7-8',
    sujet: { fr: '📚 Vocabulaire (7–8 ans)', en: '📚 Vocabulary (Ages 7–8)' },
    question: { fr: 'Comment traduit-on « Merci beaucoup » en Anglais ?', en: 'How do you translate "Thank you very much" into French?' },
options: { fr: ['Good night', 'Thank you very much 🙏', 'See you later'], en: ['Bonne nuit', 'Merci beaucoup 🙏', 'À plus tard'] },
bonneReponse: 1,
},
{
id: 'lg8',
ageCible: '7-8',
sujet: { fr: '📚 Lecture & Sens (7–8 ans)', en: '📚 Reading & Meaning (Ages 7–8)' },
question: { fr: 'Quel est le contraire du mot « Grand » ?', en: 'What is the opposite of "Big"?' },
options: { fr: ['Large', 'Petit', 'Haut'], en: ['Large', 'Small', 'Tall'] },
bonneReponse: 1,
},
{
id: 'lg9',
ageCible: '9-10',
sujet: { fr: '🎓 Grammaire & Conjugaison (9–10 ans)', en: '🎓 Grammar & Verbs (Ages 9–10)' },
question: { fr: 'Complète la phrase : « Dro et Mahika ______ à l’école chaque matin. »', en: 'Complete: “Dro and Mahika ______ to school every morning.”' },
options: { fr: ['va', 'vont 🎒', 'allons'], en: ['goes', 'go 🎒', 'going'] },
bonneReponse: 1,
},
{
id: 'lg10',
ageCible: '9-10',
sujet: { fr: '🎓 Grammaire (9–10 ans)', en: '🎓 Grammar (Ages 9–10)' },
question: { fr: 'Quel est le pluriel du mot « Un cheval » ?', en: 'What is the plural of "A child"?' },
options: { fr: ['Des chevals', 'Des chevaux 🐎', 'Des chevaus'], en: ['Childs', 'Children 👧🏾👦🏾', 'Childrens'] },
bonneReponse: 1,
},
{
id: 'lg11',
ageCible: '9-10',
sujet: { fr: '🎓 Grammaire & Accord (9–10 ans)', en: '🎓 Grammar & Agreement (Ages 9–10)' },
question: { fr: 'Accorde l’adjectif : « Une mangue bien ______ . »', en: 'Choose the right form: “She ______ reading a book.”' },
options: { fr: ['sucré', 'sucrée 🥭', 'sucrés'], en: ['am', 'is 📖', 'are'] },
bonneReponse: 1,
},
];
export const MEMORY_CARTES = ['🐘', '🦁', '🥭', '🇨🇮', '🐢', '🦜'];