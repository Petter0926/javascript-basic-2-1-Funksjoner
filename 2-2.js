/******************************************************************************
2.

Lag følgende funksjon:

Funksjonen skal ta inn en string som parameter og returnere stringen
i STORE BOKSTAVER med et utropstegn på slutten.

Eksempel: "Dette er kult" skal returnere "DETTE ER KULT!"

******************************************************************************/

// Skriv koden for oppgave 2 her

function konverterTekst(tekst) {
  // Oppretter funksjonen nyFunksjon
  return tekst.toUpperCase(); // Teksten returnes som string med bare store bokstaver med metoden toUpperCase
}

console.log(konverterTekst("Denne teksten skal konverteres")); // Teksten definert i parameteren blir konvertert til bare store bokstaver
/******************************************************************************/
