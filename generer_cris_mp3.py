import os, wave, math, struct, random

DOSSIER = "assets/animaux_audio"
os.makedirs(DOSSIER, exist_ok=True)
RATE = 22050

PROFILS = {
    "lion": (95, 65, 1.3, "roar"),
    "elephant": (320, 680, 1.1, "trumpet"),
    "girafe": (160, 140, 0.8, "hum"),
    "zebre": (480, 320, 0.9, "bark"),
    "hippopotame": (75, 55, 1.2, "roar"),
    "crocodile": (80, 60, 1.0, "roar"),
    "singe": (650, 950, 0.9, "chirp"),
    "chimpanze": (520, 880, 1.1, "chirp"),
    "perroquet": (1200, 1800, 0.9, "chirp"),
    "aigle": (1600, 1100, 1.0, "trumpet"),
    "hibou": (380, 340, 1.1, "hoot"),
    "coq": (700, 1150, 1.3, "cock"),
    "poule": (500, 420, 0.9, "cluck"),
    "canard": (340, 290, 0.9, "quack"),
    "chien": (420, 260, 0.8, "bark"),
    "chat": (580, 760, 1.1, "meow"),
    "vache": (145, 120, 1.3, "moo"),
    "mouton": (280, 250, 1.1, "bleat"),
    "chevre": (360, 330, 1.0, "bleat"),
    "cheval": (450, 620, 1.1, "neigh"),
    "tortue": (220, 190, 0.7, "hum"),
    "serpent": (2400, 2200, 1.1, "hiss"),
    "grenouille": (260, 380, 0.9, "croak"),
    "abeille": (230, 260, 1.1, "buzz"),
    "papillon": (880, 1100, 0.7, "flutter"),
    "dauphin": (1900, 2600, 1.0, "chirp"),
    "baleine": (110, 190, 1.4, "whale"),
    "requin": (90, 70, 0.9, "roar"),
    "panthere": (115, 80, 1.2, "roar"),
    "buffle": (130, 105, 1.2, "moo"),
}

for slug, (f1, f2, dur, style) in PROFILS.items():
    chemin = os.path.join(DOSSIER, f"cri_{slug}.wav")
    n = int(RATE * dur)
    with wave.open(chemin, "w") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(RATE)
        frames = bytearray()
        for i in range(n):
            t = i / RATE
            prog = i / n
            env = math.sin(math.pi * prog) ** 0.6
            if style in ("bark", "cluck", "quack", "croak", "chirp"):
                env *= abs(math.sin(math.pi * 4 * prog))
            elif style == "bleat":
                env *= (0.6 + 0.4 * math.sin(2 * math.pi * 14 * t))
            freq = f1 + (f2 - f1) * prog
            if style == "cock":
                freq = 650 if prog < 0.3 else (950 if prog < 0.6 else 1200 * (1 - 0.3 * prog))
            val = math.sin(2 * math.pi * freq * t) + 0.4 * math.sin(4 * math.pi * freq * t)
            if style in ("roar", "hiss"):
                val = 0.6 * val + 0.4 * random.uniform(-1, 1)
            sample = int(max(-32767, min(32767, val * env * 26000)))
            frames.extend(struct.pack("<h", sample))
        wf.writeframes(frames)
    print(f"Cri généré : {chemin}")
