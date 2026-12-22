import asyncio
import hashlib
import os
import re
import edge_tts

DOSSIER_OUT = "assets/voix_exactes_en"
FICHIER_TS = "src/utils/catalogueVoixExactesEn.ts"
os.makedirs(DOSSIER_OUT, exist_ok=True)

VOIX_EN_1 = "en-US-AnaNeural"
VOIX_EN_2 = "en-GB-MaisieNeural"

TEXTES = set()

for root, _, files in os.walk("src"):
    for fn in files:
        if fn.endswith((".ts", ".tsx")):
            path = os.path.join(root, fn)
            content = open(path, encoding="utf-8").read()
            for m in re.findall(r"en:\s*'([^']{3,400})'", content):
                TEXTES.add(m.strip())
            for m in re.findall(r'en:\s*"([^"]{3,400})"', content):
                TEXTES.add(m.strip())

for n in range(1, 101):
    TEXTES.add(str(n))

for t in range(1, 13):
    TEXTES.add(f"Table of {t}")

LISTE_FINALE = sorted([t for t in TEXTES if not any(c in t for c in ["{", "}", "$"])])
print(f"Total phrases anglaises exactes à générer : {len(LISTE_FINALE)}")

def get_id(texte: str) -> str:
    return "en_" + hashlib.md5(texte.encode("utf-8")).hexdigest()[:12]

async def generer_tout():
    sem = asyncio.Semaphore(3)

    async def traiter(idx: int, texte: str):
        fid = get_id(texte)
        chemin = os.path.join(DOSSIER_OUT, f"{fid}.mp3")
        if os.path.exists(chemin) and os.path.getsize(chemin) > 500:
            return fid, texte
        async with sem:
            voix = VOIX_EN_1 if idx % 2 == 0 else VOIX_EN_2
            for _ in range(5):
                try:
                    await edge_tts.Communicate(texte, voix, rate="-5%").save(chemin)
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
            print(f"Progression EN : {len(resultats)} / {len(LISTE_FINALE)} audios IA générés...")

    with open(FICHIER_TS, "w", encoding="utf-8") as f:
        f.write("// Catalogue Anglais généré automatiquement — 100% Voix IA Enfants\n")
        f.write("export const CATALOGUE_VOIX_EXACTES_EN: Record<string, any> = {\n")
        for fid, txt in sorted(resultats):
            cle_safe = txt.lower().strip().replace("\\", "\\\\").replace('"', '\\"').replace("\n", " ")
            f.write(f'  "{cle_safe}": require("../../assets/voix_exactes_en/{fid}.mp3"),\n')
        f.write("};\n")
    print(f"TERMINÉ ! {len(resultats)} audios IA anglais prêts dans {FICHIER_TS}")

if __name__ == "__main__":
    asyncio.run(generer_tout())
