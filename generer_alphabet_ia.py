import asyncio
import os
import edge_tts

DOSSIER = "assets/alphabet_audio"
os.makedirs(DOSSIER, exist_ok=True)

VOIX_DRO = "fr-FR-RemyMultilingualNeural"
VOIX_MAHIKA = "fr-FR-EloiseNeural"

LETTRES_26 = [
    ("A", "A, comme Ananas !"),
    ("B", "B, comme Banane !"),
    ("C", "C, comme Cacao !"),
    ("D", "D, comme Dro !"),
    ("E", "E, comme Éléphant !"),
    ("F", "F, comme Forêt !"),
    ("G", "G, comme Girafe !"),
    ("H", "H, comme Hibou !"),
    ("I", "I, comme Côte d'Ivoire !"),
    ("J", "J, comme Jardin !"),
    ("K", "K, comme Karité !"),
    ("L", "L, comme Lion !"),
    ("M", "M, comme Mahika et Mangue !"),
    ("N", "N, comme Nuage !"),
    ("O", "O, comme Orange !"),
    ("P", "P, comme Perroquet !"),
    ("Q", "Q, comme Quatre !"),
    ("R", "R, comme Rivière !"),
    ("S", "S, comme SavoirCI et Soleil !"),
    ("T", "T, comme Tortue !"),
    ("U", "U, comme Univers !"),
    ("V", "V, comme Vélo !"),
    ("W", "W, comme Wagon !"),
    ("X", "X, comme Xylophone !"),
    ("Y", "Y, comme Yamoussoukro !"),
    ("Z", "Z, comme Zèbre !"),
]

async def main():
    for idx, (lettre, phrase) in enumerate(LETTRES_26):
        voix = VOIX_DRO if idx % 2 == 0 else VOIX_MAHIKA
        pitch = "+38Hz" if idx % 2 == 0 else "+12Hz"
        chemin = os.path.join(DOSSIER, f"lettre_{lettre}.mp3")
        comm = edge_tts.Communicate(phrase, voix, pitch=pitch, rate="-8%")
        await comm.save(chemin)
        print(f"Généré : {chemin}")

if __name__ == "__main__":
    asyncio.run(main())
