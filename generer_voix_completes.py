import asyncio
import os
import edge_tts

DOSSIER = "assets/voix_ia"
os.makedirs(DOSSIER, exist_ok=True)

VOIX_DRO = "fr-FR-RemyMultilingualNeural"
VOIX_MAHIKA = "fr-FR-EloiseNeural"

AUDIOS = [
    ("coul_orange.mp3", VOIX_MAHIKA, "+12Hz", "La couleur Orange, comme la mangue mûre et le drapeau de Côte d'Ivoire !"),
    ("coul_vert.mp3", VOIX_DRO, "+38Hz", "La couleur Verte, comme la forêt tropicale et les feuilles d'ananas !"),
    ("coul_jaune.mp3", VOIX_MAHIKA, "+12Hz", "La couleur Jaune, comme le soleil brillant et la banane douce !"),
    ("coul_rouge.mp3", VOIX_DRO, "+38Hz", "La couleur Rouge, comme la fleur d'hibiscus et le cœur !"),
    ("coul_bleu.mp3", VOIX_MAHIKA, "+12Hz", "La couleur Bleue, comme le grand ciel et l'océan Atlantique !"),
    ("coul_violet.mp3", VOIX_DRO, "+38Hz", "La couleur Violette, comme les belles fleurs du jardin !"),
    ("coul_rose.mp3", VOIX_MAHIKA, "+12Hz", "La couleur Rose, douce et joyeuse !"),
    ("coul_marron.mp3", VOIX_DRO, "+38Hz", "La couleur Marron, comme les bonnes fèves de cacao !"),
    ("coul_noir.mp3", VOIX_MAHIKA, "+12Hz", "La couleur Noire, comme la nuit étoilée !"),
    ("coul_blanc.mp3", VOIX_DRO, "+38Hz", "La couleur Blanche, comme les nuages et la paix !"),
    ("forme_cercle.mp3", VOIX_MAHIKA, "+12Hz", "Le Cercle est tout rond comme un ballon ou le soleil !"),
    ("forme_carre.mp3", VOIX_DRO, "+38Hz", "Le Carré a quatre côtés égaux comme un mouchoir !"),
    ("forme_triangle.mp3", VOIX_MAHIKA, "+12Hz", "Le Triangle a trois côtés et trois pointes comme le toit d'une case !"),
    ("forme_rectangle.mp3", VOIX_DRO, "+38Hz", "Le Rectangle a quatre côtés, deux longs et deux courts, comme un cahier !"),
    ("forme_etoile.mp3", VOIX_MAHIKA, "+12Hz", "L'Étoile brille fort dans le ciel la nuit !"),
    ("forme_coeur.mp3", VOIX_DRO, "+38Hz", "Le Cœur représente l'amour et l'amitié !"),
    ("conte_1.mp3", VOIX_MAHIKA, "+8Hz", "Il était une fois dans la savane de Côte d'Ivoire, la petite tortue sage et le lion rapide. La tortue montra que la patience et l'intelligence gagnent toujours !"),
    ("conte_2.mp3", VOIX_DRO, "+35Hz", "Au bord de la lagune, l'araignée Anansi voulut garder toute la sagesse dans une calebasse. Mais en la partageant avec tout le village, tout le monde devint plus intelligent !"),
    ("conte_3.mp3", VOIX_MAHIKA, "+8Hz", "Dans la belle forêt de Taï, le petit éléphant aida un perroquet blessé. Depuis ce jour, tous les animaux de la forêt devinrent les meilleurs amis du monde !"),
    ("langue_bravo.mp3", VOIX_MAHIKA, "+12Hz", "Félicitations ! Tu maîtrises très bien le français et l'anglais ! Bravo !"),
    ("langue_essai.mp3", VOIX_DRO, "+38Hz", "Relis bien la question et essaie encore une fois !"),
    ("maths_lecture.mp3", VOIX_DRO, "+38Hz", "Écoute bien l'opération et compte tranquillement avec tes doigts !"),
    ("sciences_lecture.mp3", VOIX_DRO, "+38Hz", "Observons bien la nature, les plantes et le corps humain avec Dro !"),
    ("histgeo_lecture.mp3", VOIX_MAHIKA, "+12Hz", "Découvrons ensemble les régions, les fleuves et l'histoire de la Côte d'Ivoire !"),
    ("jeu_consigne.mp3", VOIX_MAHIKA, "+12Hz", "Observe bien les cartes et les images pour résoudre le défi !"),
]

async def main():
    for fichier, voix, pitch, texte in AUDIOS:
        chemin = os.path.join(DOSSIER, fichier)
        comm = edge_tts.Communicate(texte, voix, pitch=pitch, rate="-6%")
        await comm.save(chemin)
        print(f"Généré : {chemin}")

if __name__ == "__main__":
    asyncio.run(main())
