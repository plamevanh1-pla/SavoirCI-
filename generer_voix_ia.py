import asyncio
import os
import edge_tts

DOSSIER_SORTIE = "assets/voix_ia"
os.makedirs(DOSSIER_SORTIE, exist_ok=True)

VOIX_DRO = "fr-FR-RemyMultilingualNeural"
VOIX_MAHIKA = "fr-FR-EloiseNeural"

PHRASES = [
    ("akwaba_dro.mp3", VOIX_DRO, "+38Hz", "Akwaba dans SavoirCI ! Je suis Dro, prêt à apprendre avec toi !"),
    ("akwaba_mahika.mp3", VOIX_MAHIKA, "+12Hz", "Bonjour ! Moi c'est Mahika ! Amusons-nous ensemble !"),
    ("bravo_dro.mp3", VOIX_DRO, "+40Hz", "Bravo ! Tu es un vrai champion !"),
    ("bravo_mahika.mp3", VOIX_MAHIKA, "+15Hz", "Félicitations ! C'est une excellente réponse !"),
    ("essaie_encore.mp3", VOIX_MAHIKA, "+10Hz", "Presque ! Regarde bien et essaie encore !"),
    ("module_alphabet.mp3", VOIX_DRO, "+38Hz", "Bienvenue dans l'atelier Alphabet, Ardoise et Cahier !"),
    ("module_maths.mp3", VOIX_DRO, "+38Hz", "Bienvenue en Mathématiques ! Révise tes tables et pose tes opérations !"),
    ("module_animaux.mp3", VOIX_DRO, "+38Hz", "Découvrons les trente animaux de la savane et de la forêt !"),
    ("module_couleurs.mp3", VOIX_MAHIKA, "+12Hz", "Apprenons les belles couleurs et les formes géométriques !"),
    ("module_chansons.mp3", VOIX_MAHIKA, "+12Hz", "Chantons en rythme avec nos instruments !"),
    ("module_jeux.mp3", VOIX_MAHIKA, "+12Hz", "C'est l'heure des jeux éducatifs et de la maternelle !"),
    ("module_histoires.mp3", VOIX_MAHIKA, "+10Hz", "Installe-toi bien pour écouter nos beaux contes africains !"),
    ("module_langues.mp3", VOIX_MAHIKA, "+12Hz", "Apprenons le Français et l'Anglais ensemble !"),
    ("module_sciences.mp3", VOIX_DRO, "+38Hz", "Bienvenue en Sciences et Vie de la Terre ! Observons la nature et le corps humain !"),
    ("module_histoire_geo.mp3", VOIX_MAHIKA, "+12Hz", "Découvrons l'histoire et la géographie de notre belle Côte d'Ivoire !"),

]

async def main():
    for fichier, voix, pitch, texte in PHRASES:
        chemin = os.path.join(DOSSIER_SORTIE, fichier)
        communicate = edge_tts.Communicate(texte, voix, pitch=pitch, rate="-5%")
        await communicate.save(chemin)
        print(f"Généré : {chemin}")

if __name__ == "__main__":
    asyncio.run(main())
