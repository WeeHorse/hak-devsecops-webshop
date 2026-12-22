# Enhetstester och integrationstester med Vitest

I den här genomgången använder vi **Vitest** för att testa backend i exempelprojektet *Lilla webshoppen*. Målet är att förstå grunderna: testfall, assertions och skillnaden mellan ett enhetstest och ett integrationstest. Vi börjar utan HTTP eller databas och avslutar med ett litet test som använder SQLite.

## 1. Enhetstest: en funktion i taget

Ett enhetstest kontrollerar en liten, avgränsad del av programmet. Det ska vara snabbt och inte behöva starta webbservern eller ansluta till databasen.

Ett test kan delas upp i **Arrange – Act – Assert**:

1. **Arrange:** Förbered indata och förväntat resultat.
2. **Act:** Anropa funktionen.
3. **Assert:** Kontrollera resultatet.

```js
import { describe, expect, test } from 'vitest';

function calculateTotal(price, quantity) {
  return price * quantity;
}

describe('calculateTotal', () => {
  test('beräknar totalsumman', () => {
    // Arrange
    const price = 50;
    const quantity = 3;

    // Act
    const total = calculateTotal(price, quantity);

    // Assert
    expect(total).toBe(150);
  });
});
```

`expect(...)` beskriver vad vi kontrollerar. `toBe` jämför primitiva värden (och referensidentitet); `toEqual` kan jämföra innehållet i objekt och arrayer. Med `toThrow` kontrollerar vi att en funktion kastar ett undantag:

```js
expect({ quantity: 2 }).toEqual({ quantity: 2 });
expect(() => { throw new Error('Fel'); }).toThrow('Fel');
```

## 2. Flera testfall med `test.each`

`test.each` motsvarar ungefär **[Theory] + [InlineData]** i xUnit. Varje rad blir ett separat testfall:

```js
test.each([
  [2, 3, 5],
  [4, 5, 9],
])('addera %i + %i = %i', (a, b, expected) => {
  expect(a + b).toBe(expected);
});
```

`%i` infogar heltalsvärden i testnamnet. De två första värdena är indata och det tredje är förväntat resultat.

## 3. Testa även felaktig indata

Ett bra test verifierar inte bara normalfallet utan också vad som ska hända vid ogiltiga värden. Exempelvis kan negativa antal avvisas:

```js
function validateQuantity(quantity) {
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new RangeError('Antalet måste vara ett positivt heltal');
  }
  return quantity;
}

test('negativt antal nekas', () => {
  expect(() => validateQuantity(-1)).toThrow(RangeError);
});
```

Här är testet också en **specifikation**: det dokumenterar hur funktionen ska bete sig.

## 4. Ett enkelt integrationstest med SQLite

Ett integrationstest kontrollerar hur flera delar fungerar tillsammans. Vi kan till exempel skapa en separat SQLite-databas i minnet, lägga till data och kontrollera att SQL-frågan returnerar rätt resultat. Då testar vi verklig databasåtkomst, inte en mock.

```js
import { DatabaseSync } from 'node:sqlite';
import { expect, test } from 'vitest';

test('sparar och hämtar en vara', () => {
  const db = new DatabaseSync(':memory:');
  try {
    db.exec('CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT NOT NULL)');
    db.prepare('INSERT INTO products (name) VALUES (?)').run('Kaffemugg');

    const product = db.prepare('SELECT name FROM products WHERE id = ?').get(1);

    expect(product.name).toBe('Kaffemugg');
  } finally {
    db.close();
  }
});
```

Detta är ett **litet databas-integrationstest**, inte ett test av hela HTTP-API:et. Databasen är tillfällig och påverkar inte webshopens vanliga databas. I projektets integrationsbranch finns ett mer verksamhetsnära exempel med varukorg och SQL.

## 5. Testdriven utveckling (TDD)

Vid TDD skriver vi först ett test som beskriver önskat beteende, ser det misslyckas (**Red**), skriver minsta kod som får det att gå igenom (**Green**) och förbättrar sedan koden utan att ändra beteendet (**Refactor**). Tester blir samtidigt ett skydd mot regressioner.

## 6. Kör testerna

Installera beroenden med `npm install`. I exempelprojektets `package.json` finns:

```bash
npm run test:unit
npm run test:integration
```

`npm test` kör i nuläget projektets Cucumber-scenarier och är **inte** samma sak som Vitest-kommandona ovan.

**Prova själv:** Ändra ett förväntat resultat så att ett test blir rött. Lägg sedan till ett nytt testfall med `test.each`. Fundera slutligen på vilka regler som kan testas utan databas och vilka som behöver verklig databasåtkomst.
