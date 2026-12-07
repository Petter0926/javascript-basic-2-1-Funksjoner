/******************************************************************************
Funksjoner og metoder oppgave

Les oppgaveteksten NØYE. Vis noen eksempler i koden din som tester
funksjonene og metodene dine. Bruk en variasjon av pilfunksjoner (arrow functions)
og funksjoner laget med nøkkelordet `function`.

Legg til kommentarer i koden din som kort forklarer hva den gjør.

******************************************************************************/

/******************************************************************************
1.

Lag følgende funksjon:

Funksjonen skal ta inn et tall som parameter og returnere
"Oddetall" hvis tallet er et oddetall og "Partall" hvis tallet er et partall.
(PS: Funksjonen skal bruke return, du skal ikke bruke console log inni
funksjonen)

******************************************************************************/

// Skriv koden for oppgave 1 her

function oddEllerPar(tall) {
  // Oppretter functionen oddEllerPar.
  if (tall % 2 === 0) {
    // Setter en if conditional som deler angitt tall med 2, for å sjekke om det kan deles.
    return `Tallet ${tall} er partall!`;
  }
  return `Tallet ${tall} er oddetall!`; // return svarer om tallet er partall eller oddetall.
}

console.log(oddEllerPar(8)); // Console.log lar oss vite om funksjonen fungerer og desto hva type tall du har angitt.

/******************************************************************************/
