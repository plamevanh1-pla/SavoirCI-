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
  | 'module_histoire_geo'
  | 'age_3_4'
  | 'age_5_6'
  | 'age_7_8'
  | 'age_9_10'
  | 'pause_ecran'
  | 'defi_go'
  | 'defi_bravo'
  | 'defi_essai'
  | 'guide_jeu'
  | 'lecon_jour'
  | 'coloriage_vide'
  | 'coloriage_conseil'
  | 'maths_bravo'
  | 'maths_erreur'
  | 'couleurs_bravo'
  | 'jeux_paire'
  | 'jeux_puzzle'
  | 'histoire_lecture'
  | 'diplome_bravo'
  | 'coul_orange'
  | 'coul_vert'
  | 'coul_jaune'
  | 'coul_rouge'
  | 'coul_bleu'
  | 'coul_violet'
  | 'coul_rose'
  | 'coul_marron'
  | 'coul_noir'
  | 'coul_blanc'
  | 'forme_cercle'
  | 'forme_carre'
  | 'forme_triangle'
  | 'forme_rectangle'
  | 'forme_etoile'
  | 'forme_coeur'
  | 'conte_1'
  | 'conte_2'
  | 'conte_3'
  | 'langue_bravo'
  | 'langue_essai'
  | 'maths_lecture'
  | 'sciences_lecture'
  | 'histgeo_lecture'
  | 'jeu_consigne';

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
  age_3_4: require('../../assets/voix_ia/age_3_4.mp3'),
  age_5_6: require('../../assets/voix_ia/age_5_6.mp3'),
  age_7_8: require('../../assets/voix_ia/age_7_8.mp3'),
  age_9_10: require('../../assets/voix_ia/age_9_10.mp3'),
  pause_ecran: require('../../assets/voix_ia/pause_ecran.mp3'),
  defi_go: require('../../assets/voix_ia/defi_go.mp3'),
  defi_bravo: require('../../assets/voix_ia/defi_bravo.mp3'),
  defi_essai: require('../../assets/voix_ia/defi_essai.mp3'),
  guide_jeu: require('../../assets/voix_ia/guide_jeu.mp3'),
  lecon_jour: require('../../assets/voix_ia/lecon_jour.mp3'),
  coloriage_vide: require('../../assets/voix_ia/coloriage_vide.mp3'),
  coloriage_conseil: require('../../assets/voix_ia/coloriage_conseil.mp3'),
  maths_bravo: require('../../assets/voix_ia/maths_bravo.mp3'),
  maths_erreur: require('../../assets/voix_ia/maths_erreur.mp3'),
  couleurs_bravo: require('../../assets/voix_ia/couleurs_bravo.mp3'),
  jeux_paire: require('../../assets/voix_ia/jeux_paire.mp3'),
  jeux_puzzle: require('../../assets/voix_ia/jeux_puzzle.mp3'),
  histoire_lecture: require('../../assets/voix_ia/histoire_lecture.mp3'),
  diplome_bravo: require('../../assets/voix_ia/diplome_bravo.mp3'),
  coul_orange: require('../../assets/voix_ia/coul_orange.mp3'),
  coul_vert: require('../../assets/voix_ia/coul_vert.mp3'),
  coul_jaune: require('../../assets/voix_ia/coul_jaune.mp3'),
  coul_rouge: require('../../assets/voix_ia/coul_rouge.mp3'),
  coul_bleu: require('../../assets/voix_ia/coul_bleu.mp3'),
  coul_violet: require('../../assets/voix_ia/coul_violet.mp3'),
  coul_rose: require('../../assets/voix_ia/coul_rose.mp3'),
  coul_marron: require('../../assets/voix_ia/coul_marron.mp3'),
  coul_noir: require('../../assets/voix_ia/coul_noir.mp3'),
  coul_blanc: require('../../assets/voix_ia/coul_blanc.mp3'),
  forme_cercle: require('../../assets/voix_ia/forme_cercle.mp3'),
  forme_carre: require('../../assets/voix_ia/forme_carre.mp3'),
  forme_triangle: require('../../assets/voix_ia/forme_triangle.mp3'),
  forme_rectangle: require('../../assets/voix_ia/forme_rectangle.mp3'),
  forme_etoile: require('../../assets/voix_ia/forme_etoile.mp3'),
  forme_coeur: require('../../assets/voix_ia/forme_coeur.mp3'),
  conte_1: require('../../assets/voix_ia/conte_1.mp3'),
  conte_2: require('../../assets/voix_ia/conte_2.mp3'),
  conte_3: require('../../assets/voix_ia/conte_3.mp3'),
  langue_bravo: require('../../assets/voix_ia/langue_bravo.mp3'),
  langue_essai: require('../../assets/voix_ia/langue_essai.mp3'),
  maths_lecture: require('../../assets/voix_ia/maths_lecture.mp3'),
  sciences_lecture: require('../../assets/voix_ia/sciences_lecture.mp3'),
  histgeo_lecture: require('../../assets/voix_ia/histgeo_lecture.mp3'),
  jeu_consigne: require('../../assets/voix_ia/jeu_consigne.mp3'),
};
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

export function parlerEnfantIA(texte: string, langue: Langue, onFin?: () => void) {
  arreterVoixIA();

  if (langue === 'fr') {
    const t = texte.toLowerCase();
    let cle: CleVoixIA = 'jeu_consigne';

    if (t.includes('3-4')) cle = 'age_3_4';
    else if (t.includes('5-6')) cle = 'age_5_6';
    else if (t.includes('7-8')) cle = 'age_7_8';
    else if (t.includes('9-10')) cle = 'age_9_10';
    else if (t.includes('temps de jeu') || t.includes('repose')) cle = 'pause_ecran';
    else if (t.includes('attrape vite')) cle = 'defi_go';
    else if (t.includes('super bonus') && t.includes('essaie')) cle = 'defi_essai';
    else if (t.includes('réflexe') || t.includes('défi quotidien')) cle = 'defi_bravo';
    else if (t.includes('diplôme') || t.includes('grade')) cle = 'diplome_bravo';
    else if (t.includes('colorie d’abord') || t.includes("colorie d'abord")) cle = 'coloriage_vide';
    else if (t.includes('feutre') || t.includes('crinière') || t.includes('carapace') || t.includes('colorie')) cle = 'coloriage_conseil';
    else if (t.includes('orange')) cle = 'coul_orange';
    else if (t.includes('vert')) cle = 'coul_vert';
    else if (t.includes('jaune')) cle = 'coul_jaune';
    else if (t.includes('rouge')) cle = 'coul_rouge';
    else if (t.includes('bleu')) cle = 'coul_bleu';
    else if (t.includes('violet')) cle = 'coul_violet';
    else if (t.includes('rose')) cle = 'coul_rose';
    else if (t.includes('marron')) cle = 'coul_marron';
    else if (t.includes('noir')) cle = 'coul_noir';
    else if (t.includes('blanc')) cle = 'coul_blanc';
    else if (t.includes('cercle') || t.includes('rond')) cle = 'forme_cercle';
    else if (t.includes('carré')) cle = 'forme_carre';
    else if (t.includes('triangle')) cle = 'forme_triangle';
    else if (t.includes('rectangle')) cle = 'forme_rectangle';
    else if (t.includes('étoile')) cle = 'forme_etoile';
    else if (t.includes('cœur') || t.includes('coeur')) cle = 'forme_coeur';
    else if (t.includes('tortue')) cle = 'conte_1';
    else if (t.includes('anansi') || t.includes('araignée')) cle = 'conte_2';
    else if (t.includes('forêt') || t.includes('taï') || t.includes('conte') || t.includes('il était une fois')) cle = 'conte_3';
    else if (t.includes('langue')) cle = 'langue_bravo';
    else if (t.includes('relis bien')) cle = 'langue_essai';
    else if (t.includes('calcul') || t.includes('addition') || t.includes('table') || t.includes('fois') || t.includes('égale')) cle = 'maths_lecture';
    else if (t.includes('plante') || t.includes('corps') || t.includes('science') || t.includes('eau')) cle = 'sciences_lecture';
    else if (t.includes('côte d’ivoire') || t.includes('abidjan') || t.includes('yamoussoukro') || t.includes('fleuve')) cle = 'histgeo_lecture';
    else if (t.includes('paire')) cle = 'jeux_paire';
    else if (t.includes('puzzle')) cle = 'jeux_puzzle';
    else if (t.includes('leçon')) cle = 'lecon_jour';
    else if (t.includes('akwaba') || t.includes('bienvenue')) cle = 'akwaba_dro';
    else if (t.includes('essaie') || t.includes('presque') || t.includes('regarde bien') || t.includes('réfléchis')) cle = 'essaie_encore';
    else if (t.includes('bravo') || t.includes('félicitations') || t.includes('excellent') || t.includes('super') || t.includes('gagné')) {
      cle = Math.random() > 0.5 ? 'bravo_dro' : 'bravo_mahika';
    }

    jouerVoixIA(cle, 'fr', texte, onFin);
    return;
  }

  Speech.speak(texte, {
    language: 'en-US',
    pitch: 1.4,
    rate: 0.95,
    onDone: onFin,
    onStopped: onFin,
    onError: onFin,
  });
}
