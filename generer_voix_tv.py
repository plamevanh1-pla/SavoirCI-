import asyncio
import os
import edge_tts

DOSSIER = "assets/tv_audio"
os.makedirs(DOSSIER, exist_ok=True)

VOIX_DRO_FR = "fr-FR-RemyMultilingualNeural"
VOIX_MAHIKA_FR = "fr-FR-EloiseNeural"
VOIX_DRO_EN = "en-US-AnaNeural"
VOIX_MAHIKA_EN = "en-GB-MaisieNeural"

EPISODES_LONGS = [
    ("tv_1", VOIX_DRO_FR, "+34Hz", VOIX_DRO_EN, [
        ("Bienvenue sur SavoirCI Télévision ! Je suis Dro, et aujourd'hui nous allons prendre le temps d'apprendre à lire ensemble.",
         "Welcome to SavoirCI Television! I am Dro, and today we will take our time to learn how to read together."),
        ("Commençons par les six voyelles magiques : A comme Ananas, E comme Éléphant, I comme Igname, O comme Orange, U comme Usine, et Y comme Yamoussoukro.",
         "Let us start with the six magic vowels: A for Apple, E for Elephant, I for Island, O for Orange, U for Umbrella, and Y for Yam."),
        ("Maintenant, marions la consonne B avec les voyelles : B et A font BA, B et E font BE, B et I font BI, B et O font BO, B et U font BU.",
         "Now let us combine the letter B with vowels: B and A make BA, B and E make BE, B and I make BI, B and O make BO, B and U make BU."),
        ("Lisons ensemble nos premiers mots : BA-NA-NE fait Banane ! MA-MAN fait Maman ! PA-PA fait Papa ! Tu sais déjà lire des syllabes !",
         "Let us read our first words together: BA-NA-NA makes Banana! MA-MA makes Mama! PA-PA makes Papa! You are already reading!"),
        ("Bravo les amis ! Répétez ces voyelles à voix haute et répondez au petit quiz juste en dessous de la télé pour gagner 5 étoiles !",
         "Well done friends! Repeat these vowels out loud and answer the short quiz right below the TV to earn 5 stars!")
    ]),
    ("tv_2", VOIX_MAHIKA_FR, "+12Hz", VOIX_MAHIKA_EN, [
        ("Bonjour les petits artistes ! C'est Mahika sur SavoirCI TV. Aujourd'hui, nous apprenons à bien écrire comme de grands élèves.",
         "Hello little artists! It is Mahika on SavoirCI TV. Today, we learn how to write neatly like great students."),
        ("D'abord, assieds-toi bien droit devant ton ardoise ou ton cahier, et tiens ton crayon doucement entre le pouce et l'index.",
         "First, sit up straight in front of your slate or notebook, and hold your pencil gently between your thumb and index finger."),
        ("Pour tracer la lettre A majuscule, monte une ligne penchée vers le sommet, redescends de l'autre côté, puis trace le petit pont au milieu.",
         "To trace uppercase A, draw a slanted line up to the peak, go down the other side, then draw the little bridge in the middle."),
        ("Pour les lettres rondes comme O, C et G, tourne toujours de droite à gauche comme une belle roue bien fermée sans dépasser la ligne.",
         "For round letters like O, C, and G, always curve from right to left like a smooth wheel without crossing the line."),
        ("Entraîne-toi chaque jour sur la vraie ardoise de SavoirCI. Plus tu traces doucement, plus ton écriture devient magnifique !",
         "Practice every day on the SavoirCI slate. The more slowly you trace, the more beautiful your handwriting becomes!")
    ]),
    ("tv_3", VOIX_DRO_FR, "+34Hz", VOIX_DRO_EN, [
        ("Place aux mathématiques sur SavoirCI TV ! Aujourd'hui, comptons et calculons ensemble pas à pas sans nous presser.",
         "Time for mathematics on SavoirCI TV! Today, let us count and calculate together step by step without rushing."),
        ("Comptons d'abord de un à dix avec nos doigts : un, deux, trois, quatre, cinq, six, sept, huit, neuf et dix !",
         "First let us count from one to ten on our fingers: one, two, three, four, five, six, seven, eight, nine, and ten!"),
        ("Maintenant, comptons par dizaines jusqu'à cent : dix, vingt, trente, quarante, cinquante, soixante, soixante-dix, quatre-vingts, quatre-vingt-dix et cent !",
         "Now let us count by tens up to one hundred: ten, twenty, thirty, forty, fifty, sixty, seventy, eighty, ninety, and one hundred!"),
        ("Faisons un petit problème : si maman te donne 5 mangues le matin et 5 mangues le soir, 5 plus 5 égale 10 délicieuses mangues !",
         "Let us solve a problem: if mom gives you 5 mangoes in the morning and 5 in the evening, 5 plus 5 equals 10 delicious mangoes!"),
        ("Les mathématiques sont un jeu passionnant ! Entraîne-toi dans le module Maths pour devenir un champion du calcul mental !",
         "Mathematics is an exciting game! Practice in the Math module to become a mental calculation champion!")
    ]),
    ("tv_4", VOIX_MAHIKA_FR, "+12Hz", VOIX_MAHIKA_EN, [
        ("Bienvenue dans le grand documentaire animalier de SavoirCI TV ! Partons à la découverte des animaux du monde entier.",
         "Welcome to the grand wildlife documentary on SavoirCI TV! Let us discover animals from all around the world."),
        ("En Afrique, dans la savane et les forêts de Côte d'Ivoire, vivent le lion majestueux, le grand éléphant, la girafe au long cou et le chimpanzé malin.",
         "In Africa, in the savanna and forests of Côte d'Ivoire, live the majestic lion, the big elephant, the tall giraffe, and the clever chimpanzee."),
        ("Dans les grands océans bleus nagent le dauphin joueur et la gigantesque baleine qui respire par un jet d'eau sur son dos.",
         "In the deep blue oceans swim the playful dolphin and the giant whale that breathes through a water spout on its back."),
        ("En Australie bondit le kangourou qui porte son bébé dans sa poche, tandis que sur la banquise glacée marche le manchot.",
         "In Australia hops the kangaroo carrying its baby in its pouch, while on the icy polar ice walks the penguin."),
        ("Tous les animaux ont besoin d'une nature propre pour vivre. Protégeons les forêts, les rivières et les animaux de la Terre !",
         "All animals need a clean nature to live. Let us protect the forests, rivers, and animals of the Earth!")
    ]),
    ("tv_5", VOIX_DRO_FR, "+34Hz", VOIX_DRO_EN, [
        ("Attachez vos ceintures ! SavoirCI TV décolle pour un grand tour du monde des pays et des plus belles villes.",
         "Fasten your seatbelts! SavoirCI TV is taking off for a grand world tour of countries and the most beautiful cities."),
        ("En Côte d'Ivoire, visitons Abidjan la perle des lagunes, Yamoussoukro la capitale politique, Bouaké au centre, et Abengourou à l'est.",
         "In Côte d'Ivoire, let us visit Abidjan the pearl of lagoons, Yamoussoukro the political capital, Bouaké in the center, and Abengourou in the east."),
        ("En Afrique de l'Ouest, découvrons nos voisins : Dakar au Sénégal, Accra au Ghana, Bamako au Mali et Ouagadougou au Burkina Faso.",
         "In West Africa, let us discover our neighbors: Dakar in Senegal, Accra in Ghana, Bamako in Mali, and Ouagadougou in Burkina Faso."),
        ("Voyageons maintenant sur les autres continents : Paris en France, New York en Amérique, et Tokyo au Japon en Asie !",
         "Now let us travel to other continents: Paris in France, New York in America, and Tokyo in Japan in Asia!"),
        ("Le monde est vaste et merveilleux ! Apprendre le français et l'anglais te permettra de voyager et de te faire des amis partout !",
         "The world is vast and wonderful! Learning French and English will help you travel and make friends everywhere!")
    ]),
    ("tv_6", VOIX_MAHIKA_FR, "+12Hz", VOIX_MAHIKA_EN, [
        ("Bienvenue dans notre émission spéciale consacrée à l'histoire et à la géographie de notre chère Côte d'Ivoire !",
         "Welcome to our special show dedicated to the history and geography of our beloved Côte d'Ivoire!"),
        ("Notre drapeau national possède trois bandes verticales : Orange pour la savane du nord, Blanc pour la paix, et Vert pour la forêt du sud.",
         "Our national flag has three vertical stripes: Orange for the northern savanna, White for peace, and Green for the southern forest."),
        ("Quatre grands fleuves traversent notre pays du nord au sud : le Bandama, la Comoé, le Sassandra et le Cavally.",
         "Four great rivers cross our country from north to south: the Bandama, the Comoé, the Sassandra, and the Cavally."),
        ("La Côte d'Ivoire est le premier producteur mondial de cacao et possède des trésors comme la Basilique de Yamoussoukro et le Parc National de Taï.",
         "Côte d'Ivoire is the world's leading cocoa producer and has treasures like the Basilica of Yamoussoukro and Taï National Park."),
        ("Retiens bien notre devise nationale : Union, Discipline, Travail ! Soyons fiers de notre beau pays !",
         "Remember our national motto: Unity, Discipline, Work! Let us be proud of our beautiful country!")
    ]),
    ("tv_7", VOIX_DRO_FR, "+34Hz", VOIX_DRO_EN, [
        ("Quel métier exerceras-tu quand tu seras grand ? Découvrons ensemble les beaux métiers qui construisent notre société !",
         "What job will you do when you grow up? Let us discover together the wonderful jobs that build our society!"),
        ("À l'hôpital, le docteur et l'infirmière soignent les malades avec courage pour que tout le monde reste en bonne santé.",
         "At the hospital, the doctor and nurse care for sick people with courage so that everyone stays healthy."),
        ("À l'école, le maître et la maîtresse apprennent aux enfants à lire, écrire, compter et devenir des citoyens responsables.",
         "At school, teachers teach children how to read, write, count, and become responsible citizens."),
        ("Dans les champs, le planteur cultive le cacao, le café, le riz et la banane, tandis que l'ingénieur crée des ponts et des applications.",
         "In the fields, the farmer grows cocoa, coffee, rice, and bananas, while the engineer builds bridges and mobile apps."),
        ("Chaque métier est utile et noble quand on travaille avec sérieux et passion. Crois en tes rêves !",
         "Every job is useful and noble when we work with dedication and passion. Believe in your dreams!")
    ]),
    ("tv_8", VOIX_MAHIKA_FR, "+12Hz", VOIX_MAHIKA_EN, [
        ("Pour terminer notre journal télévisé SavoirCI TV, révisons les règles d'or de la politesse et de la santé.",
         "To conclude our SavoirCI TV broadcast, let us review the golden rules of good manners and health."),
        ("Le matin au réveil et en arrivant à l'école, dis toujours bonjour avec le sourire à tes parents, tes maîtres et tes camarades.",
         "In the morning when waking up and arriving at school, always say good morning with a smile to your parents, teachers, and classmates."),
        ("N'oublie jamais les trois mots magiques : S'il te plaît quand tu demandes quelque chose, Merci quand on t'aide, et Pardon si tu fais une erreur.",
         "Never forget the three magic words: Please when asking for something, Thank you when helped, and Sorry if you make a mistake."),
        ("Avant chaque repas et après avoir joué, lave-toi soigneusement les mains avec de l'eau propre et du savon pour chasser les microbes.",
         "Before every meal and after playing, wash your hands thoroughly with clean water and soap to keep germs away."),
        ("Félicitations ! Tu as regardé toute l'émission. Réponds au quiz ci-dessous pour remporter tes étoiles !",
         "Congratulations! You watched the whole show. Answer the quiz below to win your stars!")
    ]),
]

async def main():
    for code, v_fr, pitch, v_en, scenes in EPISODES_LONGS:
        for idx, (txt_fr, txt_en) in enumerate(scenes, start=1):
            f_fr = os.path.join(DOSSIER, f"{code}_s{idx}_fr.mp3")
            f_en = os.path.join(DOSSIER, f"{code}_s{idx}_en.mp3")
            for _ in range(4):
                try:
                    await edge_tts.Communicate(txt_fr, v_fr, pitch=pitch, rate="-12%").save(f_fr)
                    break
                except Exception:
                    await asyncio.sleep(2)
            for _ in range(4):
                try:
                    await edge_tts.Communicate(txt_en, v_en, rate="-12%").save(f_en)
                    break
                except Exception:
                    await asyncio.sleep(2)
        print(f"Émission 1 minute générée : {code} (5 scènes FR + EN)")

if __name__ == "__main__":
    asyncio.run(main())
