import asyncio
import os
import edge_tts

DOSSIER = "assets/voix_ia"
os.makedirs(DOSSIER, exist_ok=True)

VOIX_DRO = "fr-FR-RemyMultilingualNeural"
VOIX_MAHIKA = "fr-FR-EloiseNeural"

LECONS_CIVISME = [
    ("civisme_intro.mp3", VOIX_MAHIKA, "+12Hz", "Bienvenue en Éducation Civique et Bonnes Manières ! Apprenons à devenir de bons citoyens de Côte d'Ivoire !"),
    ("civisme_saluer.mp3", VOIX_DRO, "+38Hz", "Règle numéro un : Le matin, je dis toujours bonjour avec respect à Papa, Maman, mes maîtres et mes aînés !"),
    ("civisme_drapeau.mp3", VOIX_MAHIKA, "+12Hz", "Règle numéro deux : Notre drapeau national a trois bandes verticales : Orange, Blanc et Vert. Je le respecte toujours !"),
    ("civisme_route.mp3", VOIX_DRO, "+38Hz", "Règle numéro trois : Pour traverser la route, je regarde à gauche, à droite, puis encore à gauche, et j'utilise le passage piéton !"),
    ("civisme_nature.mp3", VOIX_MAHIKA, "+12Hz", "Règle numéro quatre : Je ne jette jamais mes sachets ou papiers par terre. Je protège la nature et les arbres !"),
    ("civisme_hygiene.mp3", VOIX_DRO, "+38Hz", "Règle numéro cinq : Je me lave bien les mains au savon avant de manger et je me brosse les dents chaque jour !"),
    ("civisme_partage.mp3", VOIX_MAHIKA, "+12Hz", "Règle numéro six : À l'école comme à la maison, je partage avec mes camarades et je dis merci et pardon !"),
]

async def main():
    for fichier, voix, pitch, texte in LECONS_CIVISME:
        chemin = os.path.join(DOSSIER, fichier)
        communicate = edge_tts.Communicate(texte, voix, pitch=pitch, rate="-8%")
        await communicate.save(chemin)
        print(f"Généré : {chemin}")

if __name__ == "__main__":
    asyncio.run(main())
