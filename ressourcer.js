// Links under "Danske ressourcer": én linje pr. link.
//
// Felter:
//   navn         teksten der vises (påkrævet)
//   url          adressen (påkrævet)
//   beskrivelse  en kort forklaring (valgfri)
//   ikon         et ikon fra ikoner.js til mærket til venstre (valgfri):
//                github, discord, facebook, youtube, instagram, mastodon,
//                theta, web, wiki, kort, radio, mesh, kode
//   billede      dit eget billede til mærket, fx "ikoner/logo.png" (valgfri)
//   mærke        en kort tekst til mærket (valgfri, ellers M1, M2, ...)
//
// Husk komma efter hver linje. Sæt // foran en linje for at skjule den.
// Er listen tom, vises sektionen slet ikke.

const RESSOURCER = [
  { navn: "meshguide.dk", ikon: "radio", url: "https://meshguide.dk", beskrivelse: "Trin-for-trin opsætning af companion og repeater med de anbefalede danske indstillinger, direkte i browseren." },
  { navn: "meshview.dk", ikon: "kort", url: "https://meshview.dk", beskrivelse: "Live overblik over det danske MeshCore-net: noder, kort og pakker." },
  { navn: "wiki.meshnet.dk", ikon: "wiki", url: "https://wiki.meshnet.dk", beskrivelse: "Fællesskabets wiki om MeshCore: hvad det er, hardware, opsætning og meget mere." },
];
