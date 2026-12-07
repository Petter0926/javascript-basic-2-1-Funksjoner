/******************************************************************************
6.

Fullfør følgende steg for å manipulere "items"-arrayet. Hvert steg skal
fullføres ved å bruke passende array-metoder.

*******************************************************************************/

const items = ["Bok", "Penn", "Notatbok", "Viskelær", "Blyant", "Markør"];

/*******************************************************************************
Steg 1: Fjern det første elementet ("Bok") fra arrayen ved hjelp av riktig metode.

Steg 2: Finn og erstatt "Viskelær" med "Linjal" i arrayen.

Steg 3: Bruk splice-metoden til å fjerne både "Penn" og "Notatbok", og legg til "Markeringspenn" i deres plass.

Steg 4: Kombiner alle elementene i arrayen til en enkelt string ved å bruke " | " som separator.

******************************************************************************/

// Skriv koden for oppgave 6 her

items.shift();
console.log(items);

const indeks = items.indexOf("Viskelær");
items[indeks] = "Linjal";
console.log(items);

items.splice(0, 2, "Markeringspenn");
console.log(items);

const resultat = items.join(" | ");
console.log(resultat);

/*****************************************************************************/
