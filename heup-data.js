(function () {
// Screeningsschema heupluxatie bij spastische CP: de enige plek waar deze
// intervallen staan. beslisboom-heup.html en cp-controles.html lezen hieruit.
// Niet overtypen in een pagina.
//
// ===== SCREENINGSSCHEMA =====
// Overgenomen uit de tabel "Screeningsschema heupluxatie bij spastische cerebrale
// parese", bijlage bij de richtlijn Cerebrale parese bij kinderen
// (Richtlijnendatabase, FMS). Dit is een ander document dan de module
// "Chirurgie bij heup(sub)luxatie" waar de afkapwaarden hierboven uit komen.
//
// Het schema is geen intervalregel maar een lijst met bezoekmomenten, en het
// onderscheidt per moment of er alleen lichamelijk onderzoek is (LO) of ook een
// X-bekken (LO + X). Dat onderscheid gaat verloren zodra je het als "eens per
// zoveel jaar" opschrijft, dus het staat hier als lijst.
//
// Let op de afkapwaarde: dit schema stopt bij MP <= 30, terwijl de
// chirurgiemodule met 33 en 40% werkt. Dat is geen slordigheid maar een
// verschil tussen de twee documenten.
const SCHEMA_BRON = 'Screeningsschema heupluxatie bij spastische cerebrale parese — bijlage bij de richtlijn Cerebrale parese bij kinderen (Richtlijnendatabase, FMS).';

// Voor iedereen gelijk, ongeacht niveau.
const START_MOMENTEN = [
  { leeftijd: 1.0, wat: 'START' },
  { leeftijd: 1.5, wat: 'HEREVAL' },
];

const WAT = {
  START:   'Start van de surveillance: lichamelijk onderzoek, CP-classificatie én X-bekken AP',
  HEREVAL: 'Re-evaluatie: lichamelijk onderzoek, CP-classificatie én X-bekken AP',
  LO:      'Alleen lichamelijk onderzoek',
  LOX:     'Lichamelijk onderzoek én X-bekken AP',
};

const SCHEMA = {
  'I': {
    naam: 'GMFCS I',
    bezoeken: [[2, 'LO'], [4, 'LO'], [6, 'LO']],
    stop: 'Na het bezoek op 6 jaar stopt de surveillance.',
    laat: 'Wordt de CP ná het 2e maar vóór het 4e jaar vastgesteld of vermoed, start dan direct met surveillance — wacht niet tot het 4e jaar.',
  },
  'II': {
    naam: 'GMFCS II',
    bezoeken: [[2, 'LO'], [4, 'LO'], [6, 'LOX'], [8, 'LO'], [10, 'LOX']],
    stop: 'Stop als het MP op de leeftijd van 10 jaar ≤ 30 is — tenzij er een Winters-Gage-Hicks gangbeeld type IV is.',
  },
  'III': {
    naam: 'GMFCS III',
    bezoeken: [[2, 'LOX'], [3, 'LOX'], [4, 'LOX'], [5, 'LOX'], [6, 'LOX'], [7, 'LOX'], [8, 'LOX']],
    // De bron drukt de * pas af bij 12-16 jaar. Hij wordt hier al getoond zodra
    // het interval van 1 naar 2 jaar gaat, want dat is het moment waarop de
    // waarschuwing "verlaag de frequentie niet" ergens over gaat.
    vervolg: { vanaf: 8, interval: 2, wat: 'LOX', ster: true },
    vervolgTekst: 'Vanaf 8 jaar tweejaarlijks tot skeletrijpheid.',
    stop: 'Stop bij skeletrijpheid met MP ≤ 30.',
    laat: 'Wordt de CP ná het 2e jaar vastgesteld of vermoed, start dan met het 12-maandenschema en houd dat ten minste 24 maanden aan.',
  },
  'IV-V': {
    naam: 'GMFCS IV en V',
    bezoeken: [[2, 'LOX'], [2.5, 'LOX'], [3, 'LOX'], [3.5, 'LOX']],
    vervolg: { vanaf: 4, interval: 1, wat: 'LOX', ster: true },
    vervolgTekst: 'Elk half jaar tot 4 jaar, daarna jaarlijks tot skeletrijpheid.',
    stop: 'Stop bij skeletrijpheid met MP ≤ 30.',
    laat: 'Wordt de CP ná het 2e jaar vastgesteld of vermoed, start dan met het 6-maandenschema en houd dat ten minste 24 maanden aan, met de daarbij passende frequentie.',
  },
  'WGH4': {
    naam: 'Winters-Gage-Hicks gangbeeld type IV',
    bezoeken: [[2, 'LOX'], [4, 'LO'], [6, 'LOX'], [8, 'LO'], [10, 'LOX']],
    vervolg: { vanaf: 10, interval: 2, wat: 'LOX' },
    vervolgTekst: 'Vanaf 10 jaar tweejaarlijks tot skeletrijpheid.',
    stop: 'Stop bij skeletrijpheid met MP ≤ 30.',
    laat: 'Wordt de CP ná het 2e maar vóór het 4e jaar vastgesteld of vermoed, start dan direct met surveillance.',
  },
};

// Tot hier loopt de brontabel met losse jaartallen ("12-16 of SR").
const TABEL_TOT = 16;

window.HEUP_SCHEMA = {
  bron: SCHEMA_BRON,
  startMomenten: START_MOMENTEN,
  wat: WAT,
  schema: SCHEMA,
  tabelTot: TABEL_TOT
};
})();
