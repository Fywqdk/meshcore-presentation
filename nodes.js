// Mine MeshCore-noder: én linje pr. node. Siden bygger kortene ud fra listen.
//
// Felter (alle er valgfri undtagen navn):
//   navn       nodens navn
//   type       fx "Repeater", "Room Server" eller "Companion"
//   placering  by eller område
//   hardware   enhed og antenne
//   nøgle      den fulde offentlige nøgle (64 tegn). Så linker kortet direkte til noden på MeshView.
//   note       en kort bemærkning
//
// Alle andre felter vises også på kortet, i den rækkefølge du skriver dem,
// fx "Antennehøjde": "4 m", "Strøm": "Solcelle". Navne med æ, ø, å eller mellemrum
// skal stå i anførselstegn for en sikkerheds skyld.
//
// Husk komma efter hver linje. Udelad bare de felter, du ikke bruger.
// Sæt // foran en linje for at skjule en node.

const NODER = [
  { navn: "Eksempel Repeater", type: "Repeater", placering: "Byen", hardware: "SenseCAP P1 Solar, standard antenne", "Antennehøjde": "6 m", "Terrænhøjde": "20 m", "Strøm": "Solcelle + batteri", nøgle: "", note: "Erstat med din egen node. Med den fulde offentlige nøgle (64 tegn) får kortet et link til MeshView." },
  { navn: "Eksempel Room Server", type: "Room Server", placering: "Klubhuset", hardware: "Heltec V4", "Strøm": "Fast/USB", note: "Kort note om noden." },
  { navn: "Eksempel Companion", type: "Companion", hardware: "Heltec V3" },
//  { navn: "Skjult node", type: "Repeater", note: "Linjer med // foran vises ikke." },
];
