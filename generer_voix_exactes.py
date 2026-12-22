import asyncio
import hashlib
import os
import re
import edge_tts

DOSSIER_OUT = "assets/voix_exactes"
FICHIER_TS = "src/utils/catalogueVoixExactes.ts"
os.makedirs(DOSSIER_OUT, exist_ok=True)

VOIX_DRO = "fr-FR-RemyMultilingualNeural"
VOIX_MAHIKA = "fr-FR-EloiseNeural"

TEXTES = set()

# 1. Extraire automatiquement toutes les chaines fr: '...' ou fr: "..." dans src/
for root, _, files in os.walk("src"):
    for fn in files:
        if fn.endswith((".ts", ".tsx")):
            path = os.path.join(root, fn)
            content = open(path, encoding="utf-8").read()
            for m in re.findall(r"fr:\s*'([^']{4,400})'", content):
                TEXTES.add(m.strip())
            for m in re.findall(r'fr:\s*"([^"]{4,400})"', content):
                TEXTES.add(m.strip())

# 2. Ajouter les nombres de 1 a 100 pour MathsScreen
for n in range(1, 101):
    TEXTES.add(str(n))

# 3. Ajouter les tables 1 a 12 (+, -, x, div)
for t in range(1, 13):
    TEXTES.add(f"Table de {t}")
    for i in range(1, 13):
        TEXTES.add(f"{t} plus {i} égale {t + i}")
        TEXTES.add(f"{t + i} moins {t} égale {i}")
        TEXTES.add(f"{t} fois {i} égale {t * i}")
        TEXTES.add(f"{t * i} divisé par {t} égale {i}")

# 4. Ajouter les textes exacts des 26 lettres (Majuscules et Minuscules)
ALPHABET = [
    ("A", "Ananas"), ("B", "Banane"), ("C", "Cacao"), ("D", "Drapeau"),
    ("E", "Éléphant"), ("F", "Forêt"), ("G", "Girafe"), ("H", "Hibou"),
    ("I", "Igname"), ("J", "Jardin"), ("K", "Korhogo"), ("L", "Lion"),
    ("M", "Mangue"), ("N", "Nature"), ("O", "Orange"), ("P", "Papillon"),
    ("Q", "Question"), ("R", "Rivière"), ("S", "Soleil"), ("T", "Tortue"),
    ("U", "Univers"), ("V", "Village"), ("W", "Wari"), ("X", "Xylophone"),
    ("Y", "Yamoussoukro"), ("Z", "Zèbre"),
]
for maj, mot in ALPHABET:
    TEXTES.add(f"Majuscule {maj}, comme {mot} !")
    TEXTES.add(f"Minuscule {maj.lower()}, comme {mot} !")
    TEXTES.add(f"{maj}, comme {mot} !")

# Nettoyer et trier
LISTE_FINALE = sorted([t for t in TEXTES if not any(c in t for c in ["{", "}", "$"])])
print(f"Total phrases exactes à générer : {len(LISTE_FINALE)}")

def get_id(texte: str) -> str:
    return "v_" + hashlib.md5(texte.encode("utf-8")).hexdigest()[:12]

async def generer_tout():
    sem = asyncio.Semaphore(3)

    async def traiter(idx: int, texte: str):
        fid = get_id(texte)
        chemin = os.path.join(DOSSIER_OUT, f"{fid}.mp3")
        if os.path.exists(chemin) and os.path.getsize(chemin) > 500:
            return fid, texte
        async with sem:
            voix = VOIX_MAHIKA if idx % 2 == 0 else VOIX_DRO
            pitch = "+12Hz" if voix == VOIX_MAHIKA else "+36Hz"
            comm = edge_tts.Communicate(texte, voix, pitch=pitch, rate="-5%")
            for _ in range(5):
                try:
                    await edge_tts.Communicate(texte, voix, pitch=pitch, rate="-5%").save(chemin)
                    break
                except Exception:
                    await asyncio.sleep(2)
        return fid, texte

    taches = [traiter(i, txt) for i, txt in enumerate(LISTE_FINALE)]
    resultats = []
    for coro in asyncio.as_completed(taches):
        res = await coro
        resultats.append(res)
        if len(resultats) % 50 == 0:
            print(f"Progression : {len(resultats)} / {len(LISTE_FINALE)} audios IA générés...")

    # Écrire le catalogue TypeScript exact
    with open(FICHIER_TS, "w", encoding="utf-8") as f:
        f.write("// Catalogue généré automatiquement — 100% fidèle aux textes écrits\n")
        f.write("export const CATALOGUE_VOIX_EXACTES: Record<string, any> = {\n")
        for fid, txt in sorted(resultats):
            cle_safe = txt.lower().strip().replace("\\", "\\\\").replace('"', '\\"').replace("\n", " ")
            f.write(f'  "{cle_safe}": require("../../assets/voix_exactes/{fid}.mp3"),\n')
        f.write("};\n")
    print(f"TERMINÉ ! {len(resultats)} audios IA exacts prêts dans {FICHIER_TS}")

if __name__ == "__main__":
    asyncio.run(generer_tout())
