import asyncio
import os
import edge_tts

DOSSIER = "assets/voix_ia"
os.makedirs(DOSSIER, exist_ok=True)

VOIX_DRO = "fr-FR-RemyMultilingualNeural"
VOIX_MAHIKA = "fr-FR-EloiseNeural"

PHRASES_GLOBALES = [
    ("age_3_4.mp3", VOIX_MAHIKA, "+12Hz", "Programme 3 à 4 ans activé ! Amusons-nous ensemble !"),
    ("age_5_6.mp3", VOIX_DRO, "+38Hz", "Programme 5 à 6 ans activé ! C'est parti !"),
    ("age_7_8.mp3", VOIX_MAHIKA, "+12Hz", "Programme 7 à 8 ans activé ! En avant les champions !"),
    ("age_9_10.mp3", VOIX_DRO, "+38Hz", "Programme 9 à 10 ans activé ! Prêt pour les grands défis !"),
    ("pause_ecran.mp3", VOIX_MAHIKA, "+12Hz", "Le temps de jeu est terminé ! Repose tes yeux et appelle Papa ou Maman."),
    ("defi_go.mp3", VOIX_DRO, "+38Hz", "C'est parti ! Attrape vite les étoiles et les mangues, mais évite les nuages !"),
    ("defi_bravo.mp3", VOIX_MAHIKA, "+12Hz", "Bravo ! Tu as décroché le super bonus avec des réflexes de champion !"),
    ("defi_essai.mp3", VOIX_DRO, "+38Hz", "Bien joué ! Essaie d'atteindre dix points pour gagner le super bonus !"),
    ("guide_jeu.mp3", VOIX_MAHIKA, "+12Hz", "Bienvenue dans SavoirCI ! Touche un module pour apprendre en t'amusant avec Dro et Mahika !"),
    ("lecon_jour.mp3", VOIX_DRO, "+38Hz", "Voici la leçon du jour ! Écoute bien et gagne tes étoiles !"),
    ("coloriage_vide.mp3", VOIX_MAHIKA, "+12Hz", "Colorie d'abord ton dessin avec ton doigt avant de valider !"),
    ("coloriage_conseil.mp3", VOIX_MAHIKA, "+12Hz", "Utilise les beaux feutres de couleur pour remplir ton dessin !"),
    ("maths_bravo.mp3", VOIX_DRO, "+38Hz", "Excellent calcul ! Tu es un vrai as des mathématiques !"),
    ("maths_erreur.mp3", VOIX_MAHIKA, "+12Hz", "Compton bien sur nos doigts et essayons encore !"),
    ("couleurs_bravo.mp3", VOIX_MAHIKA, "+12Hz", "Magnifique ! Tu connais parfaitement tes couleurs et tes formes !"),
    ("jeux_paire.mp3", VOIX_MAHIKA, "+12Hz", "Super ! Tu as trouvé la bonne paire !"),
    ("jeux_puzzle.mp3", VOIX_DRO, "+38Hz", "Excellent ! Puzzle résolu avec succès !"),
    ("histoire_lecture.mp3", VOIX_MAHIKA, "+10Hz", "Écoutons ensemble cette belle histoire africaine !"),
    ("diplome_bravo.mp3", VOIX_DRO, "+38Hz", "Félicitations pour ton diplôme officiel SavoirCI ! Continue comme ça !"),
]

async def main():
    for fichier, voix, pitch, texte in PHRASES_GLOBALES:
        chemin = os.path.join(DOSSIER, fichier)
        comm = edge_tts.Communicate(texte, voix, pitch=pitch, rate="-6%")
        await comm.save(chemin)
        print(f"Généré : {chemin}")

if __name__ == "__main__":
    asyncio.run(main())
