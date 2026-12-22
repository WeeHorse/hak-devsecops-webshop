# Lektion: SQLite-integrationstest med Vitest

Utgå från `feature/support`. Kör `npm install` för att installera Vitest och uppdatera låsfilen lokalt, sedan `npm run test:integration`.

Testet öppnar en riktig SQLite-databas med `openDatabase(':memory:')`, skriver en rad i `cartItems` och läser tillbaka den via en SQL JOIN. Databasen stängs efter testet. Det är ett integrationstest av databasschemat och SQL-frågorna, **inte** ett HTTP/API-test. Ingen mockning behövs.

Observera att `feature/support` innehåller en avsiktligt osäker support-endpoint för ett separat undervisningsmoment.
