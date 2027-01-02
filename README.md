# Entretien Dev

Préparez un entretien dans une autre langue. Choisissez la langue des conseils et celle des questions séparément. Le catalogue réunit 236 questions en 58 séances. Le développement compte 32 questions, la vente, l’hôtellerie, la logistique et la restauration en comptent 16 chacune. Six métiers supplémentaires proposent deux séances de trois questions chacun. L’entretien RH en propose 24. Les cinq parcours en entreprise réunissent 80 mises en situation.

Choisissez une séance de trois à six questions. Les parcours existants conservent leurs questions initiales. Les suivantes sont thématiques et partagent un conseil par séance. Dans le bilan, touchez une question pour la reprendre. Pour retrouver vos notes, sélectionnez à nouveau la même séance et la même langue d’entretien.

Répondez une première fois sans aide. Ouvrez ensuite le conseil, puis l’exemple en français. Remplacez les détails fictifs par votre expérience réelle et refaites une tentative. Les questions et conseils existent en quatre langues. Les exemples restent en français pour travailler la formulation.

Les scénarios sont des exercices originaux, sans affiliation avec les employeurs. Les fiches de poste servent de contexte professionnel. Aucune question réelle de recrutement n’est revendiquée. Les annonces peuvent expirer sans affecter la pratique hors ligne.

Répondez à voix haute, consultez la traduction si nécessaire et cochez les réponses travaillées. Le chrono facultatif repart à deux minutes à chaque changement de question. La synthèse compte les réponses cochées. Sur le Web, vous pouvez enregistrer votre réponse sans évaluation automatique.

Les notes sont locales, séparées par métier et langue d’entretien. Pour les retrouver, ouvrez le même parcours sur le même appareil et dans le même navigateur. Évitez les informations sensibles. En cas d’erreur de stockage, copiez vos notes avant de quitter.

## Se préparer par métier

Les nouvelles séances commencent par une notion clé. Consultez la fiche métier pour relier chaque exercice aux missions du poste.

- [Test logiciel](https://www.onisep.fr/ressources/univers-metier/metiers/testeur-testeuse-en-informatique)
- [Analyse de données](https://www.apec.fr/tous-nos-metiers/informatique/data-analyst.html/)
- [Assistance informatique](https://www.onisep.fr/ressources/univers-metier/metiers/technicien-technicienne-de-maintenance-en-informatique)
- [Comptabilité](https://kiosque.onisep.fr/ressources/univers-metier/metiers/comptable)
- [Administration RH](https://www.onisep.fr/ressources/univers-metier/metiers/assistant-assistante-en-rh-ressources-humaines)
- [Gestion de communauté](https://www.onisep.fr/ressources/univers-metier/metiers/community-manager-animateur-animatrice-de-communaute-en-ligne)

Choisissez « Entretien sans aide » pour masquer les aides à chaque question. Après votre réponse orale, touchez « Comparer ma réponse ». Les notes déjà enregistrées restent visibles. Pour une question sur votre expérience, utilisez la [méthode STAR](https://www.francetravail.fr/candidat/vos-recherches/preparer-votre-candidature/entretien/recherche-d%27emploi-vendez-votre.html) proposée par France Travail. Décrivez la situation, votre tâche, votre action et le résultat observé.

## Entraînement oral sur le Web

La barre fixe lit la question dans la langue choisie et l’exemple en français. Touchez 1× pour ralentir la lecture. En mode sans aide, l’exemple reste masqué jusqu’à la comparaison. Chaque appui lance directement le MP3 produit avec eSpeak NG et LAME pendant la publication. Si le fichier est inaccessible, le navigateur essaie une voix locale dans la langue demandée. Si le navigateur bloque le son, autorisez-le pour ce site et relancez la lecture. Seule la piste demandée est chargée. Les questions existent en quatre langues et les exemples en français. Aucune note ni réponse personnelle ne sert à la synthèse.

Sur HTTPS ou localhost, touchez le micro pour demander l’accès. Arrêtez la prise au bout de deux minutes au maximum. Vous pouvez la réécouter, la remplacer ou l’effacer. L’application garde une seule prise en mémoire pour la question en cours. Elle ne la transmet à aucun serveur. Changer de question, revenir au menu ou recharger la page supprime la prise. Les notes écrites restent séparées.

Les liens sous chaque question proposent des lectures complémentaires. Les questions et les exemples sont des créations pédagogiques. Les employeurs ne fournissent ni les questions ni les voix.

## Development

Use Node.js 24 and npm. Run from the repository root.

    npm ci
    npm run typecheck
    npm test
    npm run web

For native development run npm start with a compatible Expo SDK 55 client or development build. Android emulators require Android Studio. The iOS simulator requires macOS and Xcode.

## Verification

Run npx expo export --platform all to bundle JavaScript for Android, iOS and web. This does not produce installable native binaries.

Select Russian for the interface and French for the interview. Open a role, reveal a translation, start and pause the timer. Write a note and mark a question. Reopen the session and verify persistence. Switch interview language and verify that the new session is independent.

## Browser test

After npm ci, run these commands from the repository root.

    npx expo export --platform web
    npx playwright install chromium
    npm run test:web

The test serves the exported files inside Playwright. Set CHROME_PATH to use an existing Chromium executable. The flow covers language and role selection, hints, timer controls, notes, review and a narrow Arabic layout. Native screen readers and keyboards still require device testing.

## Lecture audio

Sous Linux, installez eSpeak NG et LAME. Après l’export web et l’installation de Chromium, lancez les commandes suivantes depuis la racine du projet.

    node scripts/render-audio.mjs
    node tests/audio.mjs

Le test vérifie les noms de toutes les pistes, puis lit la question de vente et son exemple dans Chromium avec une voix locale simulée. Il vérifie la présence d’un signal avant la sortie vers les haut-parleurs, la vitesse et l’arrêt au changement de question. Les MP3 restent dans le dossier de publication. GitHub Actions les recrée à chaque publication.
