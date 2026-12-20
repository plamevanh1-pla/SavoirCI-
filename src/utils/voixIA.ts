import { createAudioPlayer } from 'expo-audio';
import * as Speech from 'expo-speech';
import { Langue } from '../data/savoirData';

export type CleVoixIA =
  | 'akwaba_dro'
  | 'akwaba_mahika'
  | 'bravo_dro'
  | 'bravo_mahika'
  | 'essaie_encore'
  | 'module_alphabet'
  | 'module_maths'
  | 'module_animaux'
  | 'module_couleurs'
  | 'module_chansons'
  | 'module_jeux'
  | 'module_histoires'
  | 'module_langues'
  | 'module_sciences'
  | 'module_histoire_geo';

const FICHIERS_VOIX: Record<CleVoixIA, any> = {
  akwaba_dro: require('../../assets/voix_ia/akwaba_dro.mp3'),
  akwaba_mahika: require('../../assets/voix_ia/akwaba_mahika.mp3'),
  bravo_dro: require('../../assets/voix_ia/bravo_dro.mp3'),
  bravo_mahika: require('../../assets/voix_ia/bravo_mahika.mp3'),
  essaie_encore: require('../../assets/voix_ia/essaie_encore.mp3'),
  module_alphabet: require('../../assets/voix_ia/module_alphabet.mp3'),
  module_maths: require('../../assets/voix_ia/module_maths.mp3'),
  module_animaux: require('../../assets/voix_ia/module_animaux.mp3'),
  module_couleurs: require('../../assets/voix_ia/module_couleurs.mp3'),
  module_chansons: require('../../assets/voix_ia/module_chansons.mp3'),
  module_jeux: require('../../assets/voix_ia/module_jeux.mp3'),
  module_histoires: require('../../assets/voix_ia/module_histoires.mp3'),
  module_langues: require('../../assets/voix_ia/module_langues.mp3'),
  module_sciences: require('../../assets/voix_ia/module_sciences.mp3'),
  module_histoire_geo: require('../../assets/voix_ia/module_histoire_geo.mp3'),
};

let lecteurActif: ReturnType<typeof createAudioPlayer> | null = null;

export function arreterVoixIA() {
  Speech.stop();
  if (lecteurActif) {
    try {
      lecteurActif.pause();
      lecteurActif.remove();
    } catch (e) {}
    lecteurActif = null;
  }
}

export function jouerVoixIA(
  cle: CleVoixIA,
  langue: Langue,
  texteSecours: string,
  onFin?: () => void
) {
  arreterVoixIA();

  if (langue === 'fr' && FICHIERS_VOIX[cle]) {
    try {
      const player = createAudioPlayer(FICHIERS_VOIX[cle]);
      lecteurActif = player;
      player.addListener('playbackStatusUpdate', (status) => {
        if (status.didJustFinish) {
          if (onFin) onFin();
        }
      });
      player.play();
      return;
    } catch (e) {}
  }

  Speech.speak(texteSecours, {
    language: langue === 'fr' ? 'fr-FR' : 'en-US',
    pitch: cle.includes('mahika') ? 1.48 : 1.32,
    rate: 0.95,
    onDone: onFin,
    onStopped: onFin,
    onError: onFin,
  });
}
const FICHIERS_LETTRES: Record<string, any> = {
  A: require('../../assets/alphabet_audio/lettre_A.mp3'),
  B: require('../../assets/alphabet_audio/lettre_B.mp3'),
  C: require('../../assets/alphabet_audio/lettre_C.mp3'),
  D: require('../../assets/alphabet_audio/lettre_D.mp3'),
  E: require('../../assets/alphabet_audio/lettre_E.mp3'),
  F: require('../../assets/alphabet_audio/lettre_F.mp3'),
  G: require('../../assets/alphabet_audio/lettre_G.mp3'),
  H: require('../../assets/alphabet_audio/lettre_H.mp3'),
  I: require('../../assets/alphabet_audio/lettre_I.mp3'),
  J: require('../../assets/alphabet_audio/lettre_J.mp3'),
  K: require('../../assets/alphabet_audio/lettre_K.mp3'),
  L: require('../../assets/alphabet_audio/lettre_L.mp3'),
  M: require('../../assets/alphabet_audio/lettre_M.mp3'),
  N: require('../../assets/alphabet_audio/lettre_N.mp3'),
  O: require('../../assets/alphabet_audio/lettre_O.mp3'),
  P: require('../../assets/alphabet_audio/lettre_P.mp3'),
  Q: require('../../assets/alphabet_audio/lettre_Q.mp3'),
  R: require('../../assets/alphabet_audio/lettre_R.mp3'),
  S: require('../../assets/alphabet_audio/lettre_S.mp3'),
  T: require('../../assets/alphabet_audio/lettre_T.mp3'),
  U: require('../../assets/alphabet_audio/lettre_U.mp3'),
  V: require('../../assets/alphabet_audio/lettre_V.mp3'),
  W: require('../../assets/alphabet_audio/lettre_W.mp3'),
  X: require('../../assets/alphabet_audio/lettre_X.mp3'),
  Y: require('../../assets/alphabet_audio/lettre_Y.mp3'),
  Z: require('../../assets/alphabet_audio/lettre_Z.mp3'),
};

export function jouerLettreIA(
  lettre: string,
  langue: Langue,
  texteSecoursEn: string,
  onFin?: () => void
) {
  arreterVoixIA();
  const maj = lettre.toUpperCase();

  if (langue === 'fr' && FICHIERS_LETTRES[maj]) {
    try {
      const player = createAudioPlayer(FICHIERS_LETTRES[maj]);
      lecteurActif = player;
      player.addListener('playbackStatusUpdate', (status) => {
        if (status.didJustFinish) {
          if (onFin) onFin();
        }
      });
      player.play();
      return;
    } catch (e) {}
  }

  Speech.speak(texteSecoursEn, {
    language: langue === 'fr' ? 'fr-FR' : 'en-US',
    pitch: 1.4,
    rate: 0.92,
    onDone: onFin,
    onStopped: onFin,
    onError: onFin,
  });
}
