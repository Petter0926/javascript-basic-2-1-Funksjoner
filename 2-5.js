/******************************************************************************
5.

Lag følgende funksjon:

Funksjonen skal ta inn en string som parameter.

Bruk stringmetoder på stringen for å gjøre følgende:
 - Erstatt ordet "vanskelig" med "gøy".
 - Fjern mellomrom fra starten og slutten av stringen.

Returner deretter den oppdaterte stringen.

Eksempel 1: "  Javascript er vanskelig   " skal returnere "Javascript er gøy".
Eksempel 2: " Det er vanskelig å bruke metoder " skal returnere "Det er gøy å bruke metoder".
Eksempel 3: "   vanskelig        " skal returnere "gøy".

******************************************************************************/

// Skriv koden for oppgave 5 her

function nySetning(tekst) {
  // Oppretter function nySetning
  return tekst.replace("vanskelig", "gøy!").trim(); // Ordet "vanskelig" blir erstattet med "gøy" og mellomrom før og etter i parameteren blir fjernet.
}

console.log(nySetning("    Javascript er vanskelig    ")); // Console.log produserer en ny tekst.
/******************************************************************************/
