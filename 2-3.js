/******************************************************************************
3.

Lag følgende funksjon:

Funksjonen skal ta inn 2 parametere:

 - Et navn (string)
 - En time på døgnet (nummer)

Funksjonen skal returnere:
"Ugyldig tid" hvis timeverdien er mindre enn 0.
"God natt (mottatt navn)" hvis timeverdien er mellom 0 og 5.
"God morgen (mottatt navn)" hvis timeverdien er mellom 6 og 11.
"God dag (mottatt navn)" hvis timeverdien er mellom 12 og 17.
"God kveld (mottatt navn)" hvis timeverdien er mellom 18 og 23.
"Ugyldig tid" hvis timeverdien er større enn 23.

Hvis ingen timeverdi mottas, skal funksjonen returnere en feilmelding.

******************************************************************************/

// Skriv koden for oppgave 3 her

const navn = "Petter"; // Oppretter variabelen "navn" og legger inn eget navn.

function tidPaDagen(navn, time) {
  // Oppretter funksjonen tidPaDagen med parameterne navn og tid.
  if (time === undefined || time === null) {
    return "Ingen angitt tid!"; // if conditional sjekker først om tid er blitt angitt i det hele tatt og returnerer feilmelding hvis ikke.
  }
  if (time < 0 || time > 23) {
    return "Ugyldig tid!"; // if conditional sjekker om angitt siffer faller innenfor det gyldige tallområdet og returnerer feilmelding hvis dette er tilfellet.
  }
  if (time <= 5) {
    return `God natt ${navn}!`;
  }
  if (time <= 11) {
    return `God morgen ${navn}!`;
  }
  if (time <= 17) {
    return `God dag ${navn}!`;
  }
  return `God kveld ${navn}!`; // De tre siste if sjekker angitt tid og returnerer melding med navn basert på angitt tid.
}

console.log(tidPaDagen(navn, 4)); // Console.log produserer hilsen med navn.

/******************************************************************************/
