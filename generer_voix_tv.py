import asyncio
import os
import edge_tts

DOSSIER = "assets/tv_audio"
os.makedirs(DOSSIER, exist_ok=True)

VOIX_DRO_FR = "fr-FR-RemyMultilingualNeural"
VOIX_MAHIKA_FR = "fr-FR-EloiseNeural"
VOIX_DRO_EN = "en-US-AnaNeural"
VOIX_MAHIKA_EN = "en-GB-MaisieNeural"

EPISODES = [
    ("tv_1", VOIX_DRO_FR, "+36Hz", VOIX_DRO_EN,
     "Bienvenue sur SavoirCI Télévision ! Aujourd'hui, apprenons à lire avec les voyelles A, E, I, O, U et les syllabes comme BA, BE, BI, BO, BU. Ensemble, lisons le mot BANANE et ANANAS !",
     "Welcome to SavoirCI Television! Today, let us learn to read with vowels A, E, I, O, U and syllables like BA, BE, BI, BO, BU. Together, let us read BANANA and PINEAPPLE!"),
    ("tv_2", VOIX_MAHIKA_FR, "+12Hz", VOIX_MAHIKA_EN,
     "Bonjour les amis ! Dans cette émission, nous apprenons à bien écrire. Tiens bien ton crayon, trace de haut en bas pour les lignes droites et tourne doucement pour les belles lettres rondes comme O et A !",
     "Hello friends! In this show, we learn how to write neatly. Hold your pencil well, trace from top to bottom for straight lines, and curve gently for round letters like O and A!"),
    ("tv_3", VOIX_DRO_FR, "+36Hz", VOIX_DRO_EN,
     "Place aux mathématiques sur SavoirCI TV ! Comptons ensemble de 10 en 10 : 10, 20, 30, 40, 50, jusqu'à 100 ! Et souviens-toi : 5 mangues plus 5 mangues font 10 délicieuses mangues !",
     "Time for mathematics on SavoirCI TV! Let us count by tens: 10, 20, 30, 40, 50, all the way to 100! And remember: 5 mangoes plus 5 mangoes equal 10 delicious mangoes!"),
    ("tv_4", VOIX_MAHIKA_FR, "+12Hz", VOIX_MAHIKA_EN,
     "Partons explorer les animaux du monde ! En Afrique vivent le lion et l'éléphant. Dans l'océan nagent le dauphin et la baleine. En Australie saute le kangourou, et sur la banquise marche le manchot !",
     "Let us explore animals around the world! In Africa live the lion and the elephant. In the ocean swim the dolphin and the whale. In Australia jumps the kangaroo, and on the ice walks the penguin!"),
    ("tv_5", VOIX_DRO_FR, "+36Hz", VOIX_DRO_EN,
     "Bienvenue dans le tour du monde des pays et des villes ! En Côte d'Ivoire, nous avons Abidjan la perle des lagunes, Yamoussoukro, Bouaké et Abengourou. Découvrons aussi Paris, Dakar, Accra, Tokyo et New York !",
     "Welcome to our world tour of countries and cities! In Côte d'Ivoire, we have Abidjan, Yamoussoukro, Bouaké, and Abengourou. Let us also discover Paris, Dakar, Accra, Tokyo, and New York!"),
    ("tv_6", VOIX_MAHIKA_FR, "+12Hz", VOIX_MAHIKA_EN,
     "Découvrons l'histoire et la géographie de notre belle Côte d'Ivoire ! Notre drapeau est Orange, Blanc et Vert. Nos grands fleuves sont le Bandama, la Comoé, le Sassandra et le Cavally, et notre devise est Union, Discipline, Travail !",
     "Let us discover the history and geography of our beautiful Côte d'Ivoire! Our flag is Orange, White, and Green. Our great rivers are Bandama, Comoé, Sassandra, and Cavally, and our motto is Unity, Discipline, Work!"),
    ("tv_7", VOIX_DRO_FR, "+36Hz", VOIX_DRO_EN,
     "Quel métier feras-tu quand tu seras grand ? Le docteur soigne les malades, le maître enseigne à l'école, le planteur cultive le bon cacao et le café, l'ingénieur construit des ponts et des applications !",
     "What job will you do when you grow up? The doctor heals patients, the teacher teaches at school, the farmer grows delicious cocoa and coffee, and the engineer builds bridges and apps!"),
    ("tv_8", VOIX_MAHIKA_FR, "+12Hz", VOIX_MAHIKA_EN,
     "Pour finir notre journal télévisé, rappelons les règles d'or : dis toujours bonjour, merci et pardon, lave-toi les mains avant de manger, et protège les arbres et les animaux de notre planète !",
     "To finish our TV broadcast, remember the golden rules: always say hello, thank you, and please, wash your hands before eating, and protect the trees and animals of our planet!"),
]

async def main():
    for code, v_fr, pitch, v_en, txt_fr, txt_en in EPISODES:
        f_fr = os.path.join(DOSSIER, f"{code}_fr.mp3")
        f_en = os.path.join(DOSSIER, f"{code}_en.mp3")
        await edge_tts.Communicate(txt_fr, v_fr, pitch=pitch, rate="-5%").save(f_fr)
        await edge_tts.Communicate(txt_en, v_en, rate="-5%").save(f_en)
        print(f"Émission générée : {code} (FR + EN)")

if __name__ == "__main__":
    asyncio.run(main())
