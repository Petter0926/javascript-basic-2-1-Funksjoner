/******************************************************************************
4.

Lag følgende funksjon:

Funksjonen skal ta inn en array som parameter og returnere arrayen
med første og siste indeks fjernet.

Eksempel 1: ["Rød", "Grønn", "Blå", "Gul"] skal returnere ["Grønn", "Blå"].

Eksempel 2: ["En", "To", "Tre", "Fire", "Fem", "Seks"] skal returnere
["To", "Tre", "Fire", "Fem"].

******************************************************************************/

// Skriv koden for oppgave 4 her

let frukter = [
  "Epler",
  "Appelsiner",
  "Pærer",
  "Tomater",
  "Bananer",
  "Klementiner",
]; // Oppretter array med flere objekter

function nyArray(frukter) {
  // Oppretter function med tidligere array som parameter
  return frukter.slice(1, -1); // Returnerer array med første og siste objekt ved bruk av .slice method
}

console.log(nyArray(frukter)); // Kaller function med endret array som parameter
/******************************************************************************/
