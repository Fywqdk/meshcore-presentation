// epoch.dk – henter listerne (nodes.js, ressourcer.js, projekter.js) og bygger dem på siden

// listerne hentes frisk ved hvert besøg, så rettelser vises med det samme
(function () {
  var filer = ["ikoner.js", "nodes.js", "ressourcer.js", "projekter.js"];
  var mangler = filer.length;
  filer.forEach(function (fil) {
    var s = document.createElement("script");
    s.src = fil + "?v=" + Date.now();
    s.onload = s.onerror = function () { if (--mangler === 0) bygAlt(); };
    document.body.appendChild(s);
  });
})();

function bygAlt() {
  byg();
  bygLinks("ressourcer-liste", typeof RESSOURCER !== "undefined" ? RESSOURCER : [], "M");
  bygLinks("projekter-liste", typeof PROJEKTER !== "undefined" ? PROJEKTER : [], "P");
}

// links-lister (ressourcer og projekter); en tom liste skjuler hele sektionen
// mærket til venstre: et billede, et ikon fra ikoner.js eller en kort tekst
function mærke(d, standard) {
  var m = document.createElement("span");
  m.className = "mem";
  var ikoner = typeof IKONER !== "undefined" ? IKONER : {};
  var ikon = String(d.ikon || "").toLowerCase();

  if (d.billede) {
    m.className += " billede";
    var img = document.createElement("img");
    img.src = d.billede;
    img.alt = "";
    m.appendChild(img);
  } else if (ikon && Object.prototype.hasOwnProperty.call(ikoner, ikon)) {
    m.className += " ikon";
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "currentColor");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = ikoner[ikon];
    m.appendChild(svg);
  } else {
    m.textContent = d.mærke || standard;
  }
  return m;
}

function bygLinks(id, data, prefiks) {
  var liste = document.getElementById(id);
  data = Array.isArray(data) ? data.filter(function (d) { return d && d.navn && d.url; }) : [];
  if (!data.length) { liste.closest("section").hidden = true; return; }
  data.forEach(function (d, i) {
    var li = document.createElement("li");
    var a = document.createElement("a");
    a.href = d.url;
    a.appendChild(mærke(d, prefiks + (i + 1)));
    [["name", d.navn], ["desc", d.beskrivelse || ""]].forEach(function (p) {
      if (p[0] === "desc" && !p[1]) return;
      var s = document.createElement("span");
      s.className = p[0];
      s.textContent = p[1];
      a.appendChild(s);
    });
    var pil = document.createElement("span");
    pil.className = "arrow";
    pil.setAttribute("aria-hidden", "true");
    pil.textContent = "→";
    a.appendChild(pil);
    li.appendChild(a);
    liste.appendChild(li);
  });
}

function byg() {
  var liste = document.getElementById("nodes");
  var noder = (typeof NODER !== "undefined" && Array.isArray(NODER)) ? NODER : [];

  // felter med fast plads på kortet; alle andre felter vises som ekstra linjer
  var faste = ["navn", "type", "placering", "hardware", "nøgle", "note", "ekstra"];

  function el(tag, cls, tekst) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (tekst != null) e.textContent = tekst;
    return e;
  }
  function label(k) { return k.charAt(0).toUpperCase() + k.slice(1); }

  if (!noder.length) {
    liste.replaceWith(el("p", "empty", "Ingen noder endnu."));
    return;
  }

  noder.forEach(function (n) {
    if (!n || !n.navn) return;
    var noegle = String(n["nøgle"] || "").trim();
    var li = el("li", "node");
    var details = el("details");
    var summary = el("summary");
    summary.appendChild(el("h3", "name", n.navn));
    summary.appendChild(n.type ? el("span", "type", n.type) : el("span"));
    summary.appendChild(el("span", "place", n.placering || ""));
    var chev = el("span", "chev");
    chev.setAttribute("aria-hidden", "true");
    summary.appendChild(chev);
    details.appendChild(summary);
    var body = el("div", "node-body");
    details.appendChild(body);
    li.appendChild(details);

    var felter = [["Placering", n.placering], ["Hardware", n.hardware]];
    Object.keys(n).forEach(function (k) {
      if (faste.indexOf(k.toLowerCase()) === -1) felter.push([label(k), n[k]]);
    });
    if (n.ekstra) Object.keys(n.ekstra).forEach(function (k) { felter.push([label(k), n.ekstra[k]]); });
    if (noegle) felter.push(["Nøgle", noegle, true]);

    var dl = el("dl");
    felter.forEach(function (f) {
      if (f[1] == null || f[1] === "") return;
      dl.appendChild(el("dt", f[2] ? "wide" : null, f[0]));
      var dd = el("dd", f[2] ? "wide" : null);
      if (f[2]) dd.appendChild(el("code", null, String(f[1]))); else dd.textContent = String(f[1]);
      dl.appendChild(dd);
    });
    if (dl.children.length) body.appendChild(dl);

    if (n.note) body.appendChild(el("p", "note", n.note));

    if (/^[0-9a-f]{64}$/i.test(noegle)) {
      var a = el("a", "view", "Se på MeshView →");
      a.href = "https://meshview.dk/#/nodes/" + noegle.toLowerCase();
      body.appendChild(a);
    }

    liste.appendChild(li);
  });
}
