# Lektion: enhetstester med Vitest

Utgå från `feature/support`. Kör `npm install` för att installera Vitest och uppdatera låsfilen lokalt, sedan `npm run test:unit`.

I `test/unit/cart-total.test.js` visas Arrange–Act–Assert, `toBe`, `toEqual` och `test.each`. Funktionen i `server/cart-total.js` är avsiktligt fristående från databasen. Låt studenterna lägga till ett nytt fall och följ Red–Green–Refactor.

Det befintliga webbshops-API:t använder ännu sin egen summeringskod. Den fristående funktionen är ett pedagogiskt exempel, inte en refaktorering av API:t.
