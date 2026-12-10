# Lumi Piano pour Mac

**Nouveautés** : parcours guidé avec 4 méthodes d’apprentissage et questionnaire de profil, plusieurs joueurs, statistiques,
Chef Arpège (coach 3D animé qui parle, voix féminine ou masculine), métronome 3D et tempo adaptatif, gammes, accords, rythme et impro,
import MIDI, clavier 25 à 88 touches, pédale de sustain (CC64, barre d’espace), application en français et en anglais, manuel intégré.

Apprendre le piano en couleurs, sans solfège : notes lumineuses en 3D, leçons d'une minute, atelier de tablatures avec niveau de difficulté automatique.
Avec un **Komplete Kontrol S MK2**, les LED au-dessus des touches montrent la note à jouer, et l'app valide ce que tu joues.

## Installer

1. Ouvre l'onglet **Releases** de ce dépôt et télécharge le DMG qui correspond à ton Mac :
   - `Lumi-Piano-Apple-Silicon.dmg` pour les Mac M1, M2, M3, M4…
   - `Lumi-Piano-Intel.dmg` pour les Mac Intel.
2. Ouvre le DMG et glisse **Lumi Piano** dans **Applications**.
3. Premier lancement : clic droit sur l'app > **Ouvrir** > **Ouvrir** (l'app n'est pas signée par Apple).
   Si macOS refuse encore : *Réglages Système > Confidentialité et sécurité > Ouvrir quand même*,
   ou dans le Terminal : `xattr -cr "/Applications/Lumi Piano.app"`.

## Avec le Komplete Kontrol

- Branche le clavier en USB et **quitte le logiciel Komplete Kontrol** (il garde les lumières pour lui).
- Dans Lumi Piano > Réglages, la ligne « Komplete Kontrol » passe au vert quand les lumières sont actives.
- LED forte = note à jouer maintenant, LED faible = note suivante.
- Le micro (pour un piano acoustique) fonctionne aussi dans l'app : macOS demande l'autorisation la première fois.

## Jouer avec tes librairies VST

Lumi Piano ne charge pas les VST lui-même : il envoie ses notes en MIDI à ton logiciel habituel, qui les joue avec ta librairie.

1. **Configuration audio et MIDI** (dans Applications > Utilitaires) > menu Fenêtre > **Afficher le studio MIDI** >
   double-clic sur **Gestionnaire IAC** > coche **Le gestionnaire est en ligne**.
2. Ouvre ton instrument **directement** (Kontakt en version autonome, Logic, GarageBand, MainStage…),
   pas dans le plugin Komplete Kontrol : sinon il reprend les lumières du clavier.
   Active comme entrées MIDI ton **clavier** et le **bus IAC**.
3. Dans Lumi Piano > Réglages > Son du piano > **Mon instrument VST**, choisis le bus IAC.

Ce que tu joues sur le clavier va directement à ta librairie (sans délai ajouté).
Les démonstrations des leçons « Écho » et les touches de l'écran passent par le bus IAC.

## Voix du Chef Arpège

Le Chef parle avec des voix neuronales naturelles enregistrées pour l’app (dossier `web/voices`) :
Charon (masculine) ou Despina (féminine), en français comme en anglais. Elles fonctionnent hors ligne.

## Compilation

Chaque envoi sur `main` lance GitHub Actions (`.github/workflows/mac.yml`), qui construit les deux DMG et les publie dans une Release.
La page de l'app est `web/index.html` : c'est la même que l'artifact Lumi Piano.

En local (sur un Mac) : `npm install` puis `npm start`.

Protocole des LED : d'après le projet libre [SynthesiaKontrol](https://github.com/ojacques/SynthesiaKontrol).
