import asyncio
import math
import os
import random
import struct
import wave
import edge_tts

DOSSIER = "assets/animaux_audio"
os.makedirs(DOSSIER, exist_ok=True)

VOIX_DRO = "fr-FR-RemyMultilingualNeural"
VOIX_MAHIKA = "fr-FR-EloiseNeural"

ANIMAUX_30 = [
    ("lion", "Le Lion", "Il vit dans la savane africaine !", "rugissement"),
    ("elephant", "L'Éléphant", "C'est le plus grand animal terrestre !", "barrissement"),
    ("girafe", "La Girafe", "Elle a un très long cou pour manger les feuilles !", "doux"),
    ("zebre", "Le Zèbre", "Il porte un beau pyjama rayé noir et blanc !", "hennissement"),
    ("hippopotame", "L'Hippopotame", "Il adore se baigner dans les rivières !", "rugissement"),
    ("crocodile", "Le Crocodile", "Il nage dans les fleuves et les marigots !", "grognement"),
    ("singe", "Le Singe", "Il saute d'arbre en arbre et adore les bananes !", "cri_singe"),
    ("chimpanze", "Le Chimpanzé", "Il est très intelligent et vit dans la forêt !", "cri_singe"),
    ("perroquet", "Le Perroquet", "Il a de belles plumes colorées et imite les voix !", "oiseau"),
    ("aigle", "L'Aigle", "Il vole très haut dans le ciel !", "oiseau"),
    ("hibou", "Le Hibou", "Il voit très bien la nuit et fait hou hou !", "hibou"),
    ("coq", "Le Coq", "Il chante cocorico tôt le matin pour réveiller le village !", "coq"),
    ("poule", "La Poule", "Elle pond de bons œufs et protège ses poussins !", "poule"),
    ("canard", "Le Canard", "Il nage dans la mare et fait coin coin !", "canard"),
    ("chien", "Le Chien", "C'est le fidèle ami qui garde la maison !", "chien"),
    ("chat", "Le Chat", "Il ronronne doucement et attrape les souris !", "chat"),
    ("vache", "La Vache", "Elle nous donne du bon lait frais !", "meuglement"),
    ("mouton", "Le Mouton", "Il a une laine douce et fait bêêê !", "bellement"),
    ("chevre", "La Chèvre", "Elle est agile et saute partout !", "bellement"),
    ("cheval", "Le Cheval", "Il galope très vite dans la plaine !", "hennissement"),
    ("tortue", "La Tortue", "Elle marche lentement avec sa maison sur le dos !", "doux"),
    ("serpent", "Le Serpent", "Il rampe silencieusement dans l'herbe !", "sifflement"),
    ("grenouille", "La Grenouille", "Elle saute au bord de l'eau et fait coâ coâ !", "grenouille"),
    ("abeille", "L'Abeille", "Elle butine les fleurs et fabrique le miel sucré !", "bourdonnement"),
    ("papillon", "Le Papillon", "Il vole de fleur en fleur avec ses belles ailes !", "doux"),
    ("dauphin", "Le Dauphin", "Il saute joyeusement dans les vagues de l'océan !", "dauphin"),
    ("baleine", "La Baleine", "C'est le plus grand animal de tous les océans !", "baleine"),
    ("requin", "Le Requin", "Il nage très vite dans les mers profondes !", "grognement"),
    ("panthere", "La Panthère", "Elle est rapide et grimpe facilement aux arbres !", "rugissement"),
    ("buffle", "Le Buffle", "Il a de grandes cornes solides dans la savane !", "meuglement"),
]
def generer_cri_wav(chemin_wav, type_cri):
    sample_rate = 22050
    duree = 1.6
    nb_samples = int(sample_rate * duree)
    frames = bytearray()

    for i in range(nb_samples):
        t = i / sample_rate
        env = math.sin(math.pi * min(1.0, t / duree))
        val = 0.0

        if type_cri == "rugissement":
            freq = 95 - 25 * (t / duree) + 12 * math.sin(2 * math.pi * 18 * t)
            bruit = random.uniform(-0.35, 0.35)
            val = (0.65 * math.sin(2 * math.pi * freq * t) + 0.35 * math.sin(2 * math.pi * freq * 1.5 * t) + bruit) * env
        elif type_cri == "barrissement":
            freq = 320 + 480 * math.sin(math.pi * (t / duree)) + 25 * math.sin(2 * math.pi * 14 * t)
            val = (0.7 * math.sin(2 * math.pi * freq * t) + 0.3 * math.sin(2 * math.pi * freq * 2 * t)) * env
        elif type_cri == "grognement":
            freq = 75 + 10 * math.sin(2 * math.pi * 22 * t)
            val = (0.7 * math.sin(2 * math.pi * freq * t) + random.uniform(-0.25, 0.25)) * env
        elif type_cri == "cri_singe":
            cycle = (t * 5.5) % 1.0
            pulse = math.sin(math.pi * cycle) ** 2
            freq = 680 + 420 * math.sin(math.pi * cycle)
            val = math.sin(2 * math.pi * freq * t) * pulse * 0.85
        elif type_cri == "oiseau":
            cycle = (t * 6.0) % 1.0
            pulse = math.sin(math.pi * cycle)
            freq = 1650 + 650 * math.sin(2 * math.pi * 12 * t)
            val = math.sin(2 * math.pi * freq * t) * pulse * 0.75
        elif type_cri == "hibou":
            pulse = 1.0 if (0.1 < t < 0.55 or 0.75 < t < 1.35) else 0.0
            freq = 390 - 30 * (t % 0.6)
            val = math.sin(2 * math.pi * freq * t) * pulse * 0.8
        elif type_cri == "coq":
            freq = 550 + 480 * math.sin(math.pi * min(1.0, t / 1.3)) + 30 * math.sin(2 * math.pi * 15 * t)
            val = (0.65 * math.sin(2 * math.pi * freq * t) + 0.35 * math.sin(2 * math.pi * freq * 2 * t)) * env
        elif type_cri == "poule":
            cycle = (t * 7.0) % 1.0
            pulse = math.sin(math.pi * cycle) ** 2
            freq = 440 + 180 * cycle
            val = math.sin(2 * math.pi * freq * t) * pulse * 0.75
        elif type_cri == "canard":
            cycle = (t * 3.2) % 1.0
            pulse = math.sin(math.pi * cycle)
            freq = 310 + 90 * math.sin(2 * math.pi * 28 * t)
            val = (0.6 * math.sin(2 * math.pi * freq * t) + 0.4 * math.sin(2 * math.pi * freq * 3 * t)) * pulse
        elif type_cri == "chien":
            cycle = (t * 2.8) % 1.0
            pulse = math.exp(-5.0 * cycle)
            freq = 280 - 110 * cycle
            val = (0.7 * math.sin(2 * math.pi * freq * t) + random.uniform(-0.2, 0.2)) * pulse
        elif type_cri == "chat":
            freq = 520 + 260 * math.sin(math.pi * (t / duree)) - 140 * (t / duree)
            val = (0.75 * math.sin(2 * math.pi * freq * t) + 0.25 * math.sin(2 * math.pi * freq * 2 * t)) * env
        elif type_cri in ("meuglement", "bellement"):
            base = 145 if type_cri == "meuglement" else 260
            vib = 18 * math.sin(2 * math.pi * 16 * t) if type_cri == "bellement" else 0
            freq = base + vib
            val = (0.65 * math.sin(2 * math.pi * freq * t) + 0.35 * math.sin(2 * math.pi * freq * 2 * t)) * env
        elif type_cri == "hennissement":
            freq = 750 - 380 * (t / duree) + 45 * math.sin(2 * math.pi * 14 * t)
            val = math.sin(2 * math.pi * freq * t) * env * 0.8
        elif type_cri == "sifflement":
            val = random.uniform(-0.55, 0.55) * env
        elif type_cri == "grenouille":
            cycle = (t * 3.5) % 1.0
            pulse = math.sin(math.pi * cycle) ** 2
            freq = 220 + 140 * cycle + 35 * math.sin(2 * math.pi * 35 * t)
            val = math.sin(2 * math.pi * freq * t) * pulse * 0.8
        elif type_cri == "bourdonnement":
            freq = 195 + 25 * math.sin(2 * math.pi * 5 * t)
            val = (0.5 * math.sin(2 * math.pi * freq * t) + 0.5 * math.sin(2 * math.pi * freq * 3 * t)) * env * 0.7
        elif type_cri == "dauphin":
            freq = 1900 + 900 * math.sin(2 * math.pi * 8 * t)
            val = math.sin(2 * math.pi * freq * t) * env * 0.7
        elif type_cri == "baleine":
            freq = 160 - 70 * (t / duree)
            val = math.sin(2 * math.pi * freq * t) * env * 0.85
        else:
            freq = 520 + 180 * math.sin(2 * math.pi * 4 * t)
            val = math.sin(2 * math.pi * freq * t) * env * 0.65

        sample_int = max(-32767, min(32767, int(val * 28000)))
        frames.extend(struct.pack("<h", sample_int))

    with wave.open(chemin_wav, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)
        wf.writeframes(frames)

async def main():
    for idx, (slug, nom, desc, type_cri) in enumerate(ANIMAUX_30):
        chemin_cri = os.path.join(DOSSIER, f"cri_{slug}.wav")
        generer_cri_wav(chemin_cri, type_cri)

        voix = VOIX_DRO if idx % 2 == 0 else VOIX_MAHIKA
        pitch = "+38Hz" if idx % 2 == 0 else "+12Hz"
        chemin_voix = os.path.join(DOSSIER, f"voix_{slug}.mp3")
        comm = edge_tts.Communicate(f"{nom} ! {desc}", voix, pitch=pitch, rate="-6%")
        await comm.save(chemin_voix)
        print(f"OK : {slug} (cri + voix IA)")

if __name__ == "__main__":
    asyncio.run(main())
