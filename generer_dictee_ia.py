import asyncio
import os
import edge_tts

DOSSIER = "assets/voix_ia"
os.makedirs(DOSSIER, exist_ok=True)

VOIX_DRO = "fr-FR-RemyMultilingualNeural"
VOIX_MAHIKA = "fr-FR-EloiseNeural"

MOTS_DICTEE = [
    ("dictee_maman.mp3", VOIX_MAHIKA, "+12Hz", "Écris le mot : MAMAN. Ma, man."),
    ("dictee_papa.mp3", VOIX_DRO, "+38Hz", "Écris le mot : PAPA. Pa, pa."),
    ("dictee_ecole.mp3", VOIX_MAHIKA, "+12Hz", "Écris le mot : ÉCOLE. É, co, le."),
    ("dictee_lion.mp3", VOIX_DRO, "+38Hz", "Écris le mot : LION. Li, on."),
    ("dictee_mangue.mp3", VOIX_MAHIKA, "+12Hz", "Écris le mot : MANGUE. Man, gue."),
    ("dictee_cacao.mp3", VOIX_DRO, "+38Hz", "Écris le mot : CACAO. Ca, ca, o."),
    ("dictee_banane.mp3", VOIX_MAHIKA, "+12Hz", "Écris le mot : BANANE. Ba, na, ne."),
    ("dictee_livre.mp3", VOIX_DRO, "+38Hz", "Écris le mot : LIVRE. Li, vre."),
    ("dictee_soleil.mp3", VOIX_MAHIKA, "+12Hz", "Écris le mot : SOLEIL. So, leil."),
    ("dictee_ivoire.mp3", VOIX_DRO, "+38Hz", "Écris le mot : IVOIRE. I, voi, re."),
    ("dictee_bouake.mp3", VOIX_MAHIKA, "+12Hz", "Écris le mot : BOUAKÉ. Bou, a, ké."),
    ("dictee_bravo.mp3", VOIX_DRO, "+38Hz", "Écris le mot : BRAVO. Bra, vo."),
    ("dictee_savane.mp3", VOIX_MAHIKA, "+12Hz", "Écris le mot : SAVANE. Sa, va, ne."),
    ("dictee_foret.mp3", VOIX_DRO, "+38Hz", "Écris le mot : FORÊT. Fo, rêt."),
    ("dictee_famille.mp3", VOIX_MAHIKA, "+12Hz", "Écris le mot : FAMILLE. Fa, mi, lle."),
    ("dictee_oiseau.mp3", VOIX_DRO, "+38Hz", "Écris le mot : OISEAU. Oi, seau."),
    ("dictee_tortue.mp3", VOIX_MAHIKA, "+12Hz", "Écris le mot : TORTUE. Tor, tue."),
    ("dictee_ananas.mp3", VOIX_DRO, "+38Hz", "Écris le mot : ANANAS. A, na, nas."),
    ("dictee_cahier.mp3", VOIX_MAHIKA, "+12Hz", "Écris le mot : CAHIER. Ca, hier."),
    ("dictee_drapeau.mp3", VOIX_DRO, "+38Hz", "Écris le mot : DRAPEAU. Dra, peau."),
]

async def main():
    for fichier, voix, pitch, texte in MOTS_DICTEE:
        chemin = os.path.join(DOSSIER, fichier)
        communicate = edge_tts.Communicate(texte, voix, pitch=pitch, rate="-10%")
        await communicate.save(chemin)
        print(f"Généré : {chemin}")

if __name__ == "__main__":
    asyncio.run(main())
