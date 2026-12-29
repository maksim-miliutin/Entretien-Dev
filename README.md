# Entretien Dev

Préparez un entretien dans une autre langue. Choisissez la langue des conseils et celle des questions séparément. Les 18 questions couvrent le développement, la vente, la réception hôtelière, la logistique et le service en salle.

Répondez à voix haute, consultez la traduction si nécessaire et cochez les réponses travaillées. Le chrono facultatif repart à deux minutes à chaque changement de question. La synthèse compte les réponses cochées. Aucun enregistrement audio ni évaluation automatique.

Les notes sont locales, séparées par métier et langue d’entretien. Pour les retrouver, ouvrez le même parcours sur le même appareil et dans le même navigateur. Évitez les informations sensibles. En cas d’erreur de stockage, copiez vos notes avant de quitter.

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
