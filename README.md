# meshcore-presentation

En lille, statisk side til at vise dine MeshCore-noder, gode ressourcer og dine egne MeshCore-projekter. Det er koden bag [epoch.dk](https://www.epoch.dk), med eksempeldata i listerne.

*A small static page for showing your MeshCore nodes, useful links and your own MeshCore projects. The page and comments are in Danish.*

- Ingen build-trin, ingen afhængigheder: bare HTML, CSS og lidt JavaScript, i hver sin fil.
- Fonten (Quicksand) ligger med på siden, så der hentes intet fra Google eller andre, og der er ingen cookies eller tracking.
- Indholdet står i tre små listefiler, så du aldrig behøver at røre ved HTML'en for at opdatere det.

## Filer

| Fil | Indhold |
| --- | --- |
| `index.html` | Selve siden: titel, ordbogsopslag og sektionerne. |
| `style.css` | Design og layout: farver, font, kort og foldeliste. |
| `side.js` | Henter de tre lister og bygger dem på siden. |
| `ikoner.js` | Ikoner til mærkerne ved ressourcer og projekter. |
| `nodes.js` | Dine noder, vist som en foldeliste under **CH 01**. |
| `ressourcer.js` | Links under **CH 02**, fx gode danske MeshCore-sider. |
| `projekter.js` | Dine projekter under **CH 03**, fx repos på GitHub. |
| `fonts/` | Quicksand-fonten og dens licens (SIL Open Font License). |

## Sådan opdaterer du listerne

Hver liste har én linje pr. punkt, og øverst i hver fil står en forklaring af felterne.

**Noder** (`nodes.js`):

```js
const NODER = [
  { navn: "Min Repeater", type: "Repeater", placering: "Byen", hardware: "SenseCAP P1 Solar", "Antennehøjde": "6 m", nøgle: "…64 tegn…", note: "Sidder på taget." },
];
```

- Kun `navn` er påkrævet.
- Alle felter ud over `navn`, `type`, `placering`, `hardware`, `nøgle` og `note` vises også, i den rækkefølge du skriver dem. Navne med æ, ø, å eller mellemrum skal stå i anførselstegn.
- Med den fulde offentlige nøgle (64 hex-tegn) får noden et link til [MeshView](https://meshview.dk).

**Ressourcer og projekter** (`ressourcer.js`, `projekter.js`):

```js
const PROJEKTER = [
  { navn: "mit-projekt", url: "https://github.com/brugernavn/mit-projekt", beskrivelse: "Kort beskrivelse." },
];
```

- `navn` og `url` er påkrævet, `beskrivelse` er valgfri.
- Mærket til venstre kan være et ikon, et billede eller en kort tekst:
  - `ikon: "github"` bruger et ikon fra `ikoner.js`: github, discord, facebook, youtube, instagram, mastodon, theta, web, wiki, kort, radio, mesh eller kode. Ikonet får sidens grønne farve.
  - `billede: "ikoner/logo.png"` bruger dit eget billede i dets egne farver.
  - `mærke: "GH"` viser en kort tekst. Uden nogen af delene bliver mærket M1, M2 … og P1, P2 ….
- Flere ikoner kan tilføjes i `ikoner.js`: kopiér `d="…"` fra en SVG på [Simple Icons](https://simpleicons.org) og tilføj en linje.
- Er en liste tom, vises sektionen slet ikke.

Fælles for alle tre: husk komma efter hver linje, og sæt `//` foran en linje for at skjule den. Listerne hentes frisk ved hvert besøg, så en rettelse vises med det samme.

## Gør siden til din egen

Øverst i `index.html` står titlen (`epoch.dk`) og ordbogsopslaget. Ret dem til dit eget domæne, eller fjern `<figure>`-blokken, hvis du ikke vil have et opslag. Overskrifterne på sektionerne (CH 01–03) står også i `index.html`.

Når du ændrer `style.css` eller `side.js`, så hæv versionsnummeret (`?v=2`) ud for dem i `index.html`. Ellers kan besøgende blive ved med at se den gamle udgave fra deres browsers cache. Listefilerne hentes altid frisk og har ikke brug for det.

## Udgiv siden

Upload `index.html`, `style.css`, `side.js`, `ikoner.js`, de tre listefiler og mappen `fonts/` til dit webhotel, eller slå GitHub Pages til for repoet (Settings → Pages). Siden kan også åbnes direkte fra disken.

## Licens

Koden er udgivet under [MIT-licensen](LICENSE), så du frit må bruge, ændre og dele den. Fonten Quicksand i `fonts/` har sin egen licens, [SIL Open Font License 1.1](fonts/OFL.txt). Logoerne i `ikoner.js` er fra [Simple Icons](https://simpleicons.org) (CC0) og tilhører de respektive mærker.
