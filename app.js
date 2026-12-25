/* Giro dei Presepi Talamona (app)
   Everything the app needs is in this file and in data.js (the map, the streets, the 15 stops, the stories). The photos are files in photos\.
   The map drawing (backdrop, lines cut into pieces, camera) is adapted from the page "Can you catch Santa?" (src\app.js in the TSP project).
   Sections: text / helpers / the map picture / labels and pins / camera / gestures / the presepe card / the list / tabs / language / offline. */
(function () {
'use strict';

/* ------------------------------------------------------------------ text (all user-facing strings live in src/text/*.json) */
const I18N = {"en": {"aboutText": "Giro dei Presepi Talamona is a guide for visiting the 15 presepi (nativity scenes) of “I Presepi delle Contrade” in Talamona: find them on the map and read their stories.", "allDone": "You have visited all {n} presepi! Merry Christmas!", "annUnvisited": "Presepe {id}, {name}, is no longer marked as visited. {status}.", "annVisited": "Presepe {id}, {name}, marked as visited. {status}.", "cancel": "Cancel", "close": "Close", "credit": "Made by <b>Dovid Fein<\/b> and <b>Manuela Barbieri<\/b>.", "creditsTitle": "Credits", "dataCredit": "Map data © OpenStreetMap contributors (ODbL). Heights: EU-DEM v1.1, Copernicus program. The list of presepi, the descriptions, and the photos come from the brochure “I Presepi delle Contrade” (37th edition, 19 December 2026 to 6 January 2027, Pro Loco Talamona); this app is not an official publication and the English text is a translation.", "directions": "Directions", "dirsOffline": "Without a connection, directions may not open.", "distFar": "About {dist} away", "distHere": "You are here", "distStraight": "About {dist} in a straight line", "distWalk": "{dist} on foot · about {min}", "distWalkApprox": "About {dist} on foot · about {min}", "dlgRestartText": "This removes the check marks from the {k} presepi you have marked as visited.", "dlgRestartTextOne": "This removes the check mark from the presepe you marked as visited.", "dlgRestartTitle": "Start over?", "editionAfter": "The {years} edition ended on {to}. See you next year!", "editionBefore": "The presepi open on {from}. Until then, this app is a preview.", "gameHeading": "Can you catch Santa?", "gameLoading": "Loading the game…", "infoTitle": "About this app", "installBarBtn": "Add the app to your home screen", "installBtn": "Install", "installDone": "The app is installed on this phone.", "installGeneric": "Open your browser’s menu (the three dots or three lines) and choose “Install app” or “Add to Home screen”. In Samsung Internet: menu, then “Add page to”, then “Home screen”.", "installTitle": "Install the app", "installWhy": "Put the app on your home screen: it opens full screen and keeps the presepi you marked safe.", "installedToast": "The app is installed.", "iosNote": "Install the app first, then mark the presepi you visit: that keeps your marks safe.", "iosStep1": "Press the Share button (the square with an arrow pointing up).", "iosStep2": "Scroll down and choose “Add to Home Screen”.", "iosStep3": "Press “Add”. The app appears on your home screen.", "langLabel": "Language / Lingua", "listHint": "Click a presepe to read its story.", "listTitle": "The 15 presepi", "locAcc": "accurate to about {n}", "locCenter": "Back to my position", "locDenied": "Location is turned off for this app. To use it, allow location in your phone or browser settings, then press the button again.", "locFar": "You are about {dist} from the presepi: too far to show on the map.", "locFinding": "Finding your position…", "locOk": "Your position is shown on the map.", "locShow": "Show my position", "locStop": "Hide my position", "locTimeout": "Finding your position is taking too long. Press the button to try again.", "locUnavailable": "Your phone could not find its position. Try going outside, then press the button again.", "locUnsupported": "This browser cannot share your position.", "locWeak": "Position approximate (about {n}): distances are rough.", "mapAlt": "Map of Talamona with the 15 presepi marked by numbered stars. Click a star to read about the presepe.", "mapAttr": "© OpenStreetMap contributors", "mapBoxLabel": "Map of Talamona. Press plus or minus to zoom, the arrow keys to move.", "mapHint": "Click a star to read about the presepe.", "mapViewLabel": "Map view", "mapZoomLabel": "Zoom", "metaDesc": "Your guide to the 15 presepi (nativity scenes) of Talamona: map and stories. Not an official publication.", "navLabel": "Main menu", "nearestBtn": "Nearest unvisited presepe", "nowNotStaffed": "Not staffed now", "nowStaffed": "Staffed now", "offlineReady": "The app is ready: it now works without a connection.", "photoAlt": "Photograph of the presepe {name}", "photoCredit": "Photo from the brochure “I Presepi delle Contrade” (Pro Loco Talamona)", "pickMenuLabel": "Which presepe did you mean?", "presepeNum": "Presepe {id}", "privacyText": "Your position stays on your phone: the app does not send it to anyone and does not save it. The only things it keeps, on your phone only, are your settings (such as the language) and the presepi you mark as visited. When you press Directions, the destination (a presepe) is handed to your phone’s maps app (Apple Maps or Google Maps). No account is needed.", "privacyTitle": "Your privacy", "restart": "Start over", "sheetShow": "Show on map", "sortDistance": "By distance", "sortLabel": "Order", "sortNumber": "By number", "starName": "Presepe {id}: {name}, {address}", "statusOpen": "Always open to view", "statusStaffed": "Staffed: 10 am to 12 noon and 2 pm to 10 pm", "storeWarn": "Your marks cannot be saved on this phone, so they will be lost when you close the app.", "storyNote": "The text is from the brochure; the English version is a translation made for this app.", "tabGame": "Game", "tabInfo": "Info", "tabList": "List", "tabListProgress": "List, {status}", "tabMap": "Map", "themeAuto": "Automatic", "themeDark": "Dark", "themeLight": "Light", "themeNote": "Automatic follows your phone’s setting.", "themeTitle": "Appearance", "timeRule": "Walking times: 4 km/h, plus 10 minutes for every 100 m climbed. They are estimates.", "title": "Giro dei Presepi Talamona", "tripStatus": "{k} of {n} presepi visited", "tripStatusOne": "1 of {n} presepi visited", "unitH": "{h} h {m} min", "unitHOnly": "{h} h", "unitKm": "{n} km", "unitM": "{n} m", "unitMin": "{n} min", "unofficialNote": "This app is not an official publication of the Pro Loco Talamona. The photos and texts come from the brochure “I Presepi delle Contrade”.", "updateBtn": "Update", "updateText": "A new version of the app is ready.", "versionLabel": "Version {v}", "viewAll": "Whole map", "viewCenter": "Town center", "viewMapHeading": "Map of the presepi", "visitDone": "Visited · Remove mark", "visitMark": "Mark as visited", "visitedWord": "visited", "zoomIn": "Zoom in", "zoomOut": "Zoom out"}, "it": {"aboutText": "Giro dei Presepi Talamona è una guida per visitare i 15 presepi della rassegna «I Presepi delle Contrade» a Talamona: trovali sulla mappa e leggi le loro storie.", "allDone": "Hai visitato tutti i {n} presepi! Buon Natale!", "annUnvisited": "Il presepe {id}, {name}, non è più segnato come visitato. {status}.", "annVisited": "Presepe {id}, {name}, segnato come visitato. {status}.", "cancel": "Annulla", "close": "Chiudi", "credit": "Realizzato da <b>Dovid Fein<\/b> e <b>Manuela Barbieri<\/b>.", "creditsTitle": "Crediti", "dataCredit": "Dati della mappa © contributori di OpenStreetMap (ODbL). Altezze: EU-DEM v1.1, programma Copernicus. L’elenco dei presepi, le descrizioni e le foto provengono dal libretto «I Presepi delle Contrade» (37ª edizione, dal 19 dicembre 2026 al 6 gennaio 2027, Pro Loco Talamona); questa app non è una pubblicazione ufficiale.", "directions": "Indicazioni", "dirsOffline": "Senza connessione le indicazioni potrebbero non aprirsi.", "distFar": "A circa {dist} di distanza", "distHere": "Sei qui", "distStraight": "A circa {dist} in linea d’aria", "distWalk": "{dist} a piedi · circa {min}", "distWalkApprox": "A circa {dist} a piedi · circa {min}", "dlgRestartText": "Verranno tolti i segni di visita dai {k} presepi che hai segnato come visitati.", "dlgRestartTextOne": "Verrà tolto il segno di visita dall’unico presepe che hai segnato come visitato.", "dlgRestartTitle": "Ricominciare?", "editionAfter": "L’edizione {years} è terminata il {to}. Arrivederci al prossimo anno!", "editionBefore": "I presepi aprono il {from}. Fino ad allora, quest’app è un’anteprima.", "gameHeading": "Riesci a raggiungere Babbo Natale?", "gameLoading": "Caricamento del gioco…", "infoTitle": "Informazioni sull’app", "installBarBtn": "Aggiungi l’app alla schermata Home", "installBtn": "Installa", "installDone": "L’app è installata su questo telefono.", "installGeneric": "Apri il menu del browser (i tre puntini o le tre linee) e scegli “Installa app” o “Aggiungi a schermata Home”. In Samsung Internet: menu, poi “Aggiungi pagina a”, poi “Schermata Home”.", "installTitle": "Installa l’app", "installWhy": "Metti l’app nella schermata Home: si apre a schermo intero e conserva al sicuro i presepi che hai segnato.", "installedToast": "L’app è installata.", "iosNote": "Installa prima l’app, poi segna i presepi che visiti: così restano al sicuro.", "iosStep1": "Premi il pulsante Condividi (il quadrato con la freccia verso l’alto).", "iosStep2": "Scorri e scegli “Aggiungi alla schermata Home”.", "iosStep3": "Premi “Aggiungi”. L’app compare nella schermata Home.", "langLabel": "Language / Lingua", "listHint": "Clicca su un presepe per leggere la sua storia.", "listTitle": "I 15 presepi", "locAcc": "precisa entro circa {n}", "locCenter": "Torna alla mia posizione", "locDenied": "La posizione è disattivata per quest’app. Per usarla, consenti la posizione nelle impostazioni del telefono o del browser, poi premi di nuovo il pulsante.", "locFar": "Sei a circa {dist} dai presepi: troppo lontano per vederti sulla mappa.", "locFinding": "Sto cercando la tua posizione…", "locOk": "La tua posizione è sulla mappa.", "locShow": "Mostra la mia posizione", "locStop": "Nascondi la mia posizione", "locTimeout": "Trovare la tua posizione sta richiedendo troppo tempo. Premi di nuovo il pulsante per riprovare.", "locUnavailable": "Il telefono non riesce a trovare la tua posizione. Prova ad andare all’aperto e premi di nuovo il pulsante.", "locUnsupported": "Questo browser non può condividere la tua posizione.", "locWeak": "Posizione approssimativa (circa {n}): le distanze sono indicative.", "mapAlt": "Mappa di Talamona con i 15 presepi segnati da stelle numerate. Clicca su una stella per leggere la storia del presepe.", "mapAttr": "© contributori di OpenStreetMap", "mapBoxLabel": "Mappa di Talamona. Premi + o − per ingrandire o ridurre, le frecce per spostarti.", "mapHint": "Clicca su una stella per leggere la storia del presepe.", "mapViewLabel": "Vista della mappa", "mapZoomLabel": "Zoom", "metaDesc": "La tua guida ai 15 presepi di Talamona: mappa e storie. Non è una pubblicazione ufficiale.", "navLabel": "Menu principale", "nearestBtn": "Presepe più vicino da visitare", "nowNotStaffed": "Non presidiato ora", "nowStaffed": "Presidiato ora", "offlineReady": "L’app è pronta: ora funziona anche senza connessione.", "photoAlt": "Fotografia del presepe {name}", "photoCredit": "Foto dal libretto «I Presepi delle Contrade» (Pro Loco Talamona)", "pickMenuLabel": "Quale presepe intendevi?", "presepeNum": "Presepe {id}", "privacyText": "La tua posizione resta sul tuo telefono: l’app non la invia a nessuno e non la salva. Le uniche cose che conserva, solo sul tuo telefono, sono le tue impostazioni (come la lingua) e i presepi che segni come visitati. Quando premi Indicazioni, la destinazione (un presepe) passa all’app Mappe del telefono (Apple Maps o Google Maps). Non serve un account.", "privacyTitle": "La tua privacy", "restart": "Ricomincia", "sheetShow": "Mostra sulla mappa", "sortDistance": "Per distanza", "sortLabel": "Ordine", "sortNumber": "Per numero", "starName": "Presepe {id}: {name}, {address}", "statusOpen": "Sempre visitabile", "statusStaffed": "Presidiato: 10.00–12.00 e 14.00–22.00", "storeWarn": "Su questo telefono non posso salvare i presepi che hai segnato: andranno persi quando chiuderai l’app.", "storyNote": "Testo del libretto «I Presepi delle Contrade».", "tabGame": "Gioco", "tabInfo": "Info", "tabList": "Elenco", "tabListProgress": "Elenco, {status}", "tabMap": "Mappa", "themeAuto": "Automatico", "themeDark": "Scuro", "themeLight": "Chiaro", "themeNote": "Automatico segue l’impostazione del telefono.", "themeTitle": "Aspetto", "timeRule": "Tempi a piedi: 4 km/h, più 10 minuti ogni 100 m di salita. Sono stime.", "title": "Giro dei Presepi Talamona", "tripStatus": "{k} presepi su {n} visitati", "tripStatusOne": "1 presepe su {n} visitato", "unitH": "{h} h {m} min", "unitHOnly": "{h} h", "unitKm": "{n} km", "unitM": "{n} m", "unitMin": "{n} min", "unofficialNote": "Quest’app non è una pubblicazione ufficiale della Pro Loco Talamona. Le foto e i testi provengono dal libretto «I Presepi delle Contrade».", "updateBtn": "Aggiorna", "updateText": "È pronta una nuova versione dell’app.", "versionLabel": "Versione {v}", "viewAll": "Tutta la mappa", "viewCenter": "Centro di Talamona", "viewMapHeading": "Mappa dei presepi", "visitDone": "Visitato · Togli il segno", "visitMark": "Segna come visitato", "visitedWord": "visitato", "zoomIn": "Ingrandisci", "zoomOut": "Riduci"}};
const VERSION = 'a6d8c930ce';
function pickLang() {                    // ?lang=en or ?lang=it, else the language chosen last time, else Italian (Dovid: the default is Italian)
  try { const q = new URLSearchParams(window.location.search).get('lang'); if (q === 'en' || q === 'it') return q; } catch (e) { /* no address bar */ }
  try { const s = localStorage.getItem('gdp.lang'); if (s === 'en' || s === 'it') return s; } catch (e) { /* storage blocked */ }
  return 'it';
}
let LANG = pickLang();
const t = (k, v) => {
  const s = (I18N[LANG] && I18N[LANG][k]) || I18N.en[k] || k;
  return v ? s.replace(/\{(\w+)\}/g, (m, n) => (n in v ? v[n] : m)) : s;
};
const nf = (n, dig) => new Intl.NumberFormat(LANG, { minimumFractionDigits: dig || 0, maximumFractionDigits: dig || 0 }).format(n);

const $ = id => document.getElementById(id);
const NS = 'http://www.w3.org/2000/svg';
function svgEl(tag, attrs, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
const reduced = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function setIf(el, name, v) { if (el._v === undefined) el._v = {}; if (el._v[name] !== v) { el._v[name] = v; el.setAttribute(name, v); } }   // writes only a changed value (the camera moves on every frame of a gesture)

const D = DATA;                          // from data.js
const S = D.stops;                       // the 15 presepi (index 0..14)
const EXT = D.extent;

/* ------------------------------------------------------------------ the map picture: layers (copied from the page; its notes follow) */
const svg = $('map'), mapBack = $('mapBack'), world = $('world'), mapbox = $('mapbox');
/* The map picture has two sets of colors (light and dark). Every colored element of it is registered by paint(), so that a change of theme recolors it. */
const PAL = {
  light: { bg: '#f1eee3', bandLo: [241, 238, 227], bandHi: [214, 199, 163], contourMinor: '#d3c59f', contourMajor: '#b09a64', waterFill: '#bcd9ee', waterStroke: '#8bbbe0',
           river: '#8bbbe0', stream: '#9cc4e4', canal: '#9cc4e4', streets: ['#b4ad9a', '#a9a28e', '#8d939c', '#7b828c', '#5f6671', '#4b525c'] },
  dark:  { bg: '#1d2522', bandLo: [29, 37, 34], bandHi: [48, 58, 50], contourMinor: '#2a3631', contourMajor: '#445349', waterFill: '#1b3446', waterStroke: '#2c5878',
           river: '#3a7aa8', stream: '#2f6285', canal: '#2f6285', streets: ['#4a5450', '#55605a', '#6b7670', '#818d86', '#9ba8a1', '#b5c0b9'] },
};
let P = PAL[document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'];
const themed = [];                                               // [element, attribute, a function of the palette]
const paint = (el, attr, f) => { themed.push([el, attr, f]); el.setAttribute(attr, f(P)); return el; };
function tint(lo, pal) {
  const f = clamp((lo - 200) / 750, 0, 1);
  return 'rgb(' + pal.bandLo.map((v, i) => Math.round(v + f * (pal.bandHi[i] - v))).join(',') + ')';
}
/* The backdrop's lines keep their size on the screen while the map zooms. The browser's own "non-scaling stroke" does that, but it is
   slow on a big map (it halved the frame rate on a slow phone), so the widths are set here from the zoom. */
const strokeEls = [];                                            // [element, width in screen px, dash pattern in screen px]
const sk = (el, w, dash) => { strokeEls.push([el, w, dash || null]); return el; };
let strokeK = 0;
let styleTimer = 0;
function styleBackdrop(force) {          // the widths follow the zoom, but only once it has changed by 10% (a pinch would otherwise rewrite hundreds of line widths on every frame); exact again 160 ms after the last move
  const k = 1 / cam.s;
  if (strokeK && !force && Math.abs(k - strokeK) / strokeK < 0.1) return;
  if (Math.abs(k - strokeK) < 1e-9) return;
  strokeK = k;
  strokeEls.forEach(([el, w, dash]) => { el.setAttribute('stroke-width', (w * k).toFixed(3)); if (dash) el.setAttribute('stroke-dasharray', dash.map(v => (v * k).toFixed(2)).join(' ')); });
}
D.bands.forEach(b => { const el = svgEl('path', { d: b.d, 'fill-rule': 'evenodd' }, $('bands')); paint(el, 'fill', pal => tint(b.lo, pal)); paint(el, 'stroke', pal => tint(b.lo, pal)); sk(el, 1); });
/* Lines are cut into pieces of about 500 m, grouped by 700 m squares: the browser skips the pieces that are off the screen, which is nearly all
   of them when the map is zoomed in, while one huge path per kind is worked through in full on every frame (10 against about 50 frames a
   second on a 4 times slower processor). Never put the lines back into single paths without checking the frame rate on a slow phone. */
const NUM = /-?\d+(?:\.\d+)?/g, TILE = 700, PIECE = 500;
function relLines(str) {                                         // "M10 20l3 -4 5 6Z" (the first point, then steps) to flat arrays of absolute points
  const out = [];
  str.split('M').forEach(sub => {
    if (!sub) return;
    const li = sub.indexOf('l'), head = (li < 0 ? sub : sub.slice(0, li)).match(NUM);
    if (!head) return;
    let x = +head[0], y = +head[1]; const f = [x, y];
    if (li >= 0) { const n = sub.slice(li + 1).match(NUM) || []; for (let i = 0; i + 1 < n.length; i += 2) { x += +n[i]; y += +n[i + 1]; f.push(x, y); } }
    if (/Z\s*$/i.test(sub)) f.push(f[0], f[1]);
    out.push(f);
  });
  return out;
}
const absLines = str => str.split('M').filter(Boolean).map(sub => sub.match(NUM).map(Number));
function tileLines(parent, attrs, lines, w, dash, color) {              // one group (its stroke width follows the zoom) of small paths, one per piece and square
  const cells = new Map();
  const put = (f, a, b) => {
    let d = 'M' + f[2 * a] + ' ' + f[2 * a + 1];
    for (let i = a + 1; i <= b; i++) d += 'L' + f[2 * i] + ' ' + f[2 * i + 1];
    const m = (a + b) >> 1, key = Math.floor((f[2 * m] - EXT.x0) / TILE) * 100 + Math.floor((f[2 * m + 1] - EXT.y0) / TILE);
    if (!cells.has(key)) cells.set(key, []);
    cells.get(key).push(d);
  };
  lines.forEach(f => {
    const n = f.length / 2; let a = 0, len = 0;
    for (let i = 1; i < n; i++) {
      len += Math.hypot(f[2 * i] - f[2 * i - 2], f[2 * i + 1] - f[2 * i - 1]);
      if (len >= PIECE) { put(f, a, i); a = i; len = 0; }
    }
    if (a < n - 1) put(f, a, n - 1);
  });
  const g = svgEl('g', Object.assign({ fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, attrs), parent);
  cells.forEach(arr => svgEl('path', { d: arr.join('') }, g));
  paint(g, 'stroke', color);
  return sk(g, w, dash);
}
tileLines($('contours'), {}, relLines(D.contours.minor), 0.6, null, pal => pal.contourMinor);
tileLines($('contours'), {}, relLines(D.contours.major), 1, null, pal => pal.contourMajor);
if (D.water.areas.length) { const wa = svgEl('path', { d: D.water.areas.join(''), 'fill-rule': 'nonzero' }, $('water')); paint(wa, 'fill', pal => pal.waterFill); paint(wa, 'stroke', pal => pal.waterStroke); sk(wa, 1); }
[['river', 4, null], ['stream', 1.3, null], ['canal', 1.3, [5, 3]]].forEach(([kind, w, dash]) => {
  const lines = D.water.lines.filter(l => l.k === kind).map(l => absLines(l.d)).reduce((a, b) => a.concat(b), []);
  if (lines.length) tileLines($('water'), {}, lines, w, dash, pal => pal[kind]);
});
(function drawStreets() {
  const byClass = [[], [], [], [], [], []];
  (D.outer || []).forEach(o => { relLines(o[1]).forEach(f => byClass[o[0]].push(f)); });          // the bigger backdrop: streets beyond the routing graph (picture only)
  D.edges.forEach(e => { byClass[e[5]].push(e[6]); });
  const style = [[1.1, '3 3'], [1.3, '6 3'], [1.8, ''], [2.4, ''], [3.2, ''], [3.6, '']];            // [line width, dashes]; the colors are in PAL
  byClass.forEach((arr, i) => { if (arr.length) tileLines($('streets'), {}, arr, style[i][0], style[i][1] ? style[i][1].split(' ').map(Number) : null, pal => pal.streets[i]); });
})();
/* The drawn map ends at the edge of the data; the last stretch fades into the paper color, so that zooming out shows no hard line. */
(function drawFade() {
  const x0 = EXT.x0, x1 = EXT.x1, y0 = EXT.y0, y1 = EXT.y1, F = 500, B = 3, g = $('fade');
  const grad = (id, ax, ay, bx, by) => {
    const lg = svgEl('linearGradient', { id, gradientUnits: 'userSpaceOnUse', x1: ax, y1: ay, x2: bx, y2: by }, g);
    paint(svgEl('stop', { offset: '0', 'stop-opacity': '1' }, lg), 'stop-color', pal => pal.bg);
    paint(svgEl('stop', { offset: '1', 'stop-opacity': '0' }, lg), 'stop-color', pal => pal.bg);
  };
  grad('fadeN', 0, y0 - 1, 0, y0 + F); grad('fadeS', 0, y1 + 1, 0, y1 - F); grad('fadeW', x0 - 1, 0, x0 + F, 0); grad('fadeE', x1 + 1, 0, x1 - F, 0);
  const rect = (x, y, w, h, id) => svgEl('rect', { x, y, width: w, height: h, fill: 'url(#' + id + ')' }, g);
  rect(x0 - B, y0 - B, x1 - x0 + 2 * B, B + F, 'fadeN'); rect(x0 - B, y1 - F, x1 - x0 + 2 * B, B + F, 'fadeS');
  rect(x0 - B, y0 - B, B + F, y1 - y0 + 2 * B, 'fadeW'); rect(x1 - F, y0 - B, B + F, y1 - y0 + 2 * B, 'fadeE');
})();

/* ------------------------------------------------------------------ labels and pins (in screen space: their positions follow the camera) */
const labelEls = [];
D.labels.forEach(l => { const e = svgEl('text', { class: 'maplabel ' + (l.c === 'place' ? 'place' : '') }, $('labels')); e.textContent = l.t; labelEls.push({ e, X: l.X, Y: l.Y, a: l.a }); });
D.contours.labels.forEach(l => { const e = svgEl('text', { class: 'maplabel height' }, $('labels')); e.textContent = l[2] + ' m'; labelEls.push({ e, X: l[0], Y: l[1], a: 0, h: true }); });

const STAR = (() => { const pts = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 8.5 : 18, a = -Math.PI / 2 + i * Math.PI / 5; pts.push((r * Math.cos(a)).toFixed(1) + ',' + (r * Math.sin(a)).toFixed(1)); } return pts.join(' '); })();
function starBadge(id) {                 // the number in a gold star (the same star as on the map) for the list and the menu: the span's text is still just the number
  const sp = document.createElement('span'); sp.className = 'pnum';
  const sv = svgEl('svg', { viewBox: '-21 -21 42 42', 'aria-hidden': 'true', focusable: 'false' }, sp);
  svgEl('polygon', { class: 'star', points: STAR }, sv);
  const tx = svgEl('text', { class: 'id', y: 1.5 }, sv); tx.textContent = id;
  return sp;
}
let suppressClick = false;               // a drag that ends on a star must not open it
const pins = S.map((s, i) => {
  const g = svgEl('g', { class: 'pin', role: 'button', tabindex: '0' }, $('pins'));
  svgEl('circle', { r: 26, fill: 'transparent' }, g);           // the touch area: 52 px across
  svgEl('circle', { class: 'sel', r: 30 }, g);
  svgEl('polygon', { class: 'star', points: STAR }, g);
  const id = svgEl('text', { class: 'id', y: 1.5 }, g); id.textContent = s.id;
  const vb = svgEl('g', { class: 'vbadge', transform: 'translate(15 -15)' }, g);                 // the check mark of a visited presepe
  svgEl('circle', { r: 9 }, vb); svgEl('path', { d: 'M-4 0.5L-1 3.5L4.500 -3', fill: 'none', stroke: '#fff', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, vb);
  g.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openSheet(i, g); } });
  g.addEventListener('focus', () => { let kb = true; try { kb = g.matches(':focus-visible'); } catch (e) { /* old browser: treat as the keyboard */ } if (kb) revealPoint(S[i].X, S[i].Y, 0, false); });
  return g;
});

/* ------------------------------------------------------------------ camera */
let W = 800, H = 600;
const cam = { s: 0.2, cx: 0, cy: 0 };
let viewMode = 'all';
const w2s = (X, Y) => [(X - cam.cx) * cam.s + W / 2, (Y - cam.cy) * cam.s + H / 2];
function bboxOf(idx) {
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  idx.forEach(i => { x0 = Math.min(x0, S[i].X); x1 = Math.max(x1, S[i].X); y0 = Math.min(y0, S[i].Y); y1 = Math.max(y1, S[i].Y); });
  return { x0, x1, y0, y1 };
}
const OVER = { l: 0, r: 56, t: 56, b: 0 };                       // room kept free for the map buttons (zoom at the right, the two view buttons at the top)
function fitTarget(bb, pad) {
  const bw = Math.max(bb.x1 - bb.x0, 60), bh = Math.max(bb.y1 - bb.y0, 60);
  const sc = Math.min((W - 2 * pad - OVER.l - OVER.r) / bw, (H - 2 * pad - OVER.t - OVER.b) / bh);
  return { s: sc, cx: (bb.x0 + bb.x1) / 2 + ((OVER.r - OVER.l) / 2) / sc, cy: (bb.y0 + bb.y1) / 2 + ((OVER.b - OVER.t) / 2) / sc };
}
const ALL = S.map((_, i) => i), CENTER = [6, 7, 8, 9, 10, 11, 12];
const allTarget = () => fitTarget(bboxOf(ALL), 30);
const centerTarget = () => fitTarget(bboxOf(CENTER), 40);
let minS = 0.05, camAnim = 0;
function setCamera(target, instant, ms) {
  cancelAnimationFrame(camAnim);
  const from = { s: cam.s, cx: cam.cx, cy: cam.cy };
  const to = { s: clamp(target.s, minS, 3.2), cx: target.cx, cy: target.cy };
  if (instant || reduced()) { Object.assign(cam, to); applyCamera(); return; }
  const t0 = performance.now(), dur = ms || 450;
  const step = now => {
    const f = clamp((now - t0) / dur, 0, 1), e = f * f * (3 - 2 * f);
    cam.s = Math.exp(Math.log(from.s) + e * (Math.log(to.s) - Math.log(from.s)));       // zoom in log space so that it feels even
    cam.cx = from.cx + e * (to.cx - from.cx); cam.cy = from.cy + e * (to.cy - from.cy);
    applyCamera();
    if (f < 1) camAnim = requestAnimationFrame(step);
  };
  camAnim = requestAnimationFrame(step);
}
let starBox = null;
function limitCenter() {                                         // the map cannot be pushed so far that every star is out of reach
  starBox = starBox || bboxOf(ALL);
  let { x0, x1, y0, y1 } = starBox;
  if (GEO.fix && GEO.state === 'ok') { x0 = Math.min(x0, GEO.fix.X); x1 = Math.max(x1, GEO.fix.X); y0 = Math.min(y0, GEO.fix.Y); y1 = Math.max(y1, GEO.fix.Y); }   // you can always be brought into view
  const M = 1200;
  cam.cx = clamp(cam.cx, Math.max(EXT.x0, x0 - M), Math.min(EXT.x1, x1 + M));
  cam.cy = clamp(cam.cy, Math.max(EXT.y0, y0 - M), Math.min(EXT.y1, y1 + M));
}
function applyCamera() {
  limitCenter();
  world.setAttribute('transform', 'translate(' + (W / 2 - cam.cx * cam.s).toFixed(2) + ' ' + (H / 2 - cam.cy * cam.s).toFixed(2) + ') scale(' + cam.s + ')');
  styleBackdrop(); clearTimeout(styleTimer); styleTimer = setTimeout(() => styleBackdrop(true), 160);
  updateOverlay();
}
function updateOverlay() {
  S.forEach((s, i) => { const [x, y] = w2s(s.X, s.Y); setIf(pins[i], 'transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')'); });
  labelEls.forEach(l => {
    const [x, y] = w2s(l.X, l.Y);
    const hide = (l.h && cam.s < 0.14) || x < -50 || y < -20 || x > W + 50 || y > H + 20;
    if (hide) { if (!l.off) { l.e.style.display = 'none'; l.off = true; } return; }       // off the screen: nothing to move
    setIf(l.e, 'transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')' + (l.a ? ' rotate(' + l.a + ')' : ''));
    if (l.off) { l.e.style.display = ''; l.off = false; }
  });
  const nice = [20, 50, 100, 200, 500, 1000, 2000];             // the scale bar
  let L = nice[0];
  for (const v of nice) if (v * cam.s <= 110) L = v;
  const px = L * cam.s, x0 = 14, y0 = toolsBottom + 24;
  setIf($('sbLine'), 'd', 'M' + x0 + ' ' + (y0 - 5) + 'V' + y0 + 'H' + (x0 + px).toFixed(1) + 'V' + (y0 - 5));
  setIf($('sbText'), 'x', (x0 + px / 2).toFixed(1)); setIf($('sbText'), 'y', y0 - 9);
  const lab = L >= 1000 ? t('unitKm', { n: nf(L / 1000) }) : t('unitM', { n: nf(L) });
  if ($('sbText').textContent !== lab) $('sbText').textContent = lab;
  const you = $('you');                                          // you: a blue dot with a ring of the accuracy of the position
  if (GEO.fix && GEO.state === 'ok') {
    const [x, y] = w2s(GEO.fix.X, GEO.fix.Y), r = GEO.fix.acc * cam.s;
    if (you._off) { you.style.display = ''; you._off = false; }
    setIf(you, 'transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')');
    setIf($('youAcc'), 'r', r > 14 ? Math.min(r, 600).toFixed(1) : '0');
  } else if (!you._off) { you.style.display = 'none'; you._off = true; }
}
let toolsBottom = 52;
function measureTools() { const t0 = document.querySelector('.viewtools'); if (t0.offsetHeight) toolsBottom = t0.offsetTop + t0.offsetHeight; }          // the scale bar sits under the view buttons (and the hint)
function resize() {
  const r = mapbox.getBoundingClientRect();
  if (r.width < 1 || r.height < 1) return;                       // the map tab is not showing
  W = Math.max(200, r.width); H = Math.max(200, r.height); measureTools();
  svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); mapBack.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
  minS = allTarget().s * 0.85;
  if (viewMode === 'all') setCamera(allTarget(), true);
  else if (viewMode === 'center') setCamera(centerTarget(), true);
  else applyCamera();
}
if (window.ResizeObserver) new ResizeObserver(resize).observe(mapbox); else window.addEventListener('resize', resize);
function zoomAt(f, sx, sy) {
  endFollow();
  const [wx, wy] = [(sx - W / 2) / cam.s + cam.cx, (sy - H / 2) / cam.s + cam.cy];
  const ns = clamp(cam.s * f, minS, 3.2);
  cam.cx = wx - (sx - W / 2) / ns; cam.cy = wy - (sy - H / 2) / ns; cam.s = ns;
  viewMode = 'free'; applyCamera();
}
$('zin').onclick = () => zoomAt(1.5, W / 2, H / 2);
$('zout').onclick = () => zoomAt(1 / 1.5, W / 2, H / 2);
$('vAll').onclick = () => { endFollow(); viewMode = 'all'; setCamera(allTarget()); };
$('vCenter').onclick = () => { endFollow(); viewMode = 'center'; setCamera(centerTarget()); };

/* ------------------------------------------------------------------ gestures: one finger (or the mouse) drags the map, two fingers pinch and drag.
   The app never scrolls on the map tab, so the map owns every touch on it (touch-action: none). A short touch with no drag is a tap on a star:
   the browser's own click does that, and a drag that ends on a star sets suppressClick so that the star does not open. */
const pts = new Map();                   // active pointers: id to {x, y}
let gest = null;                         // { moved, sx, sy, px, py, pinch }
function pinchInfo() {
  const [a, b] = [...pts.values()], r = mapbox.getBoundingClientRect();
  return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, cx: (a.x + b.x) / 2 - r.left, cy: (a.y + b.y) / 2 - r.top };
}
function mapGesture(f, cx, cy, dx, dy) {
  endFollow();
  const px = cx - dx, py = cy - dy;                              // where the center of the fingers was; the map point under it follows the fingers
  const wx = (px - W / 2) / cam.s + cam.cx, wy = (py - H / 2) / cam.s + cam.cy;
  const ns = clamp(cam.s * f, minS, 3.2);
  cam.cx = wx - (cx - W / 2) / ns; cam.cy = wy - (cy - H / 2) / ns; cam.s = ns;
  viewMode = 'free'; applyCamera();
}
mapbox.addEventListener('pointerdown', ev => {
  if (ev.target.closest('.mapctl')) return;
  if (ev.pointerType === 'mouse' && ev.button !== 0) return;
  cancelAnimationFrame(camAnim);
  pts.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
  if (pts.size === 1) gest = { moved: false, sx: ev.clientX, sy: ev.clientY, px: ev.clientX, py: ev.clientY, pinch: null };
  else if (gest) { gest.moved = true; gest.pinch = pinchInfo(); }
});
mapbox.addEventListener('pointermove', ev => {
  if (!pts.has(ev.pointerId) || !gest) return;
  pts.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
  if (pts.size >= 2) {
    const m = pinchInfo();
    if (gest.pinch) mapGesture(m.d / gest.pinch.d, m.cx, m.cy, m.cx - gest.pinch.cx, m.cy - gest.pinch.cy);
    gest.pinch = m; gest.moved = true;
    return;
  }
  if (!gest.moved && Math.hypot(ev.clientX - gest.sx, ev.clientY - gest.sy) < 8) return;      // still a tap
  if (!gest.moved) { gest.moved = true; try { mapbox.setPointerCapture(ev.pointerId); } catch (e) { /* not needed */ } mapbox.classList.add('grabbing'); }
  const r = mapbox.getBoundingClientRect();
  mapGesture(1, ev.clientX - r.left, ev.clientY - r.top, ev.clientX - gest.px, ev.clientY - gest.py);
  gest.px = ev.clientX; gest.py = ev.clientY;
});
function endPointer(ev) {
  if (!pts.has(ev.pointerId)) return;
  pts.delete(ev.pointerId);
  if (!gest) return;
  if (pts.size === 1) { const p = [...pts.values()][0]; gest.px = p.x; gest.py = p.y; gest.pinch = null; gest.moved = true; }   // one finger stays down after a pinch: it keeps dragging
  if (pts.size === 0) {
    if (gest.moved) { suppressClick = true; setTimeout(() => { suppressClick = false; }, 0); }
    gest = null; mapbox.classList.remove('grabbing');
  }
}
mapbox.addEventListener('pointerup', endPointer); mapbox.addEventListener('pointercancel', endPointer);
mapbox.addEventListener('wheel', ev => {                         // the mouse wheel zooms (a pinch on a trackpad arrives as a wheel with Ctrl)
  ev.preventDefault();
  const r = mapbox.getBoundingClientRect();
  zoomAt(ev.deltaY < 0 ? 1.25 : 0.8, ev.clientX - r.left, ev.clientY - r.top);
}, { passive: false });
mapbox.addEventListener('keydown', ev => {                       // the keyboard way to move the map (when the map itself has the focus)
  if (ev.target !== mapbox) return;
  const step = 70 / cam.s, k = ev.key;
  if (k === '+' || k === '=') zoomAt(1.5, W / 2, H / 2);
  else if (k === '-' || k === '_') zoomAt(1 / 1.5, W / 2, H / 2);
  else if (k === 'ArrowLeft') { cam.cx -= step; viewMode = 'free'; applyCamera(); }
  else if (k === 'ArrowRight') { cam.cx += step; viewMode = 'free'; applyCamera(); }
  else if (k === 'ArrowUp') { cam.cy -= step; viewMode = 'free'; applyCamera(); }
  else if (k === 'ArrowDown') { cam.cy += step; viewMode = 'free'; applyCamera(); }
  else return;
  endFollow(); ev.preventDefault();
});

/* Stars in the town center overlap when the whole map is showing: a click goes to the nearest star, or, when two are about equally near,
   a small menu asks which one was meant. (The keyboard opens the focused star directly, above.) */
svg.addEventListener('click', ev => {
  if (suppressClick || !(ev.target.closest && ev.target.closest('.pin'))) return;
  const r = svg.getBoundingClientRect(), x = ev.clientX - r.left, y = ev.clientY - r.top;
  const near = S.map((s, i) => { const [px, py] = w2s(s.X, s.Y); return { i, d: Math.hypot(px - x, py - y) }; }).filter(o => o.d <= 30).sort((p, q) => p.d - q.d);
  if (!near.length) return;
  if (near.length > 1 && near[1].d - near[0].d < (window.matchMedia('(pointer: coarse)').matches ? 10 : 6)) { showPickMenu(near.slice(0, 4), x, y); return; }
  hidePickMenu(); openSheet(near[0].i, pins[near[0].i]);
});
function showPickMenu(list, x, y) {
  const m = $('pickMenu'); m.textContent = '';
  const hd = document.createElement('p'); hd.className = 'pmhead'; hd.textContent = t('pickMenuLabel'); m.appendChild(hd);
  list.forEach(o => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'btn small';
    const n = starBadge(S[o.i].id);
    const l = document.createElement('span'); l.textContent = S[o.i].name;
    b.append(n, l); b.onclick = () => { hidePickMenu(); openSheet(o.i, pins[o.i]); };
    m.appendChild(b);
  });
  m.hidden = false;
  m.style.left = clamp(x - m.offsetWidth / 2, 6, Math.max(6, W - m.offsetWidth - 6)) + 'px';
  m.style.top = clamp(y + 16, 6, Math.max(6, H - m.offsetHeight - 6)) + 'px';
  m.querySelector('button').focus({ preventScroll: true });
}
function hidePickMenu() { const m = $('pickMenu'); if (!m.hidden) { m.hidden = true; m.textContent = ''; } }
$('pickMenu').addEventListener('keydown', ev => { if (ev.key === 'Escape') { ev.preventDefault(); ev.stopPropagation(); hidePickMenu(); mapbox.focus({ preventScroll: true }); } });
document.addEventListener('pointerdown', ev => { if (!$('pickMenu').hidden && !$('pickMenu').contains(ev.target)) hidePickMenu(); });

/* ------------------------------------------------------------------ the presepe card (a sheet over the map or the list) */
const sheet = $('sheet');
let openIdx = -1, opener = null;
let hintSeen = false;                    // the one-line hint on the map goes away for good once a card has been opened
try { hintSeen = localStorage.getItem('gdp.hintSeen') === '1'; } catch (e) { /* storage blocked */ }
function setHours(el, str) {                                     // "Staffed: 10.00–12.00 and 14.00–22.00": each time range stays on one line
  el.textContent = '';
  str.split(/(\d{1,2}\.\d{2}–\d{1,2}\.\d{2}|\d{1,2} (?:am|pm)|12 noon)/).forEach((part, i) => {
    if (!part) return;
    if (i % 2) { const w = document.createElement('span'); w.className = 'nw'; w.textContent = part; el.appendChild(w); } else el.appendChild(document.createTextNode(part));
  });
}
const storyOf = s => (s.text && (s.text[LANG] || s.text.it)) || '';
function fillSheet(i) {
  const s = S[i];
  $('sheetNum').textContent = t('presepeNum', s);
  $('sheetTitle').textContent = s.name;
  $('sheetAddr').textContent = s.address;
  const st = $('sheetStatus'); setHours(st, t(s.status === 'open' ? 'statusOpen' : 'statusStaffed')); st.className = 'status' + (s.status === 'open' ? ' open' : '');
  const img = $('sheetPhoto'); img.width = s.photo.w; img.height = s.photo.h; img.alt = t('photoAlt', s);
  if (img.getAttribute('src') !== s.photo.src) { img.classList.add('wait'); img.onload = () => img.classList.remove('wait'); img.onerror = () => img.classList.add('wait'); img.src = s.photo.src; }   // (the previous presepe's photo is hidden while this one loads)
  else if (img.complete && img.naturalWidth) img.classList.remove('wait');
  $('sheetStory').textContent = storyOf(s);
  $('sheetGo').href = mapsUrl(...stopLatLon(s));
  fillSheetVisit(); fillSheetDist(i);
}
function fillSheetDist(i) {                                      // how far it is from you, and whether it is staffed now
  const txt = distText(i), el = $('sheetDist'); el.textContent = txt; el.hidden = !txt;
  const n = nowOf(i), nowEl = $('sheetNow'); nowEl.hidden = !n;
  if (n) { nowEl.textContent = t(n === 'yes' ? 'nowStaffed' : 'nowNotStaffed'); nowEl.className = 'status now ' + n; }
}
function sheetCovers() {                                         // the part of the map the open card hides, as a rectangle in map coordinates
  const m = mapbox.getBoundingClientRect(), r = sheet.getBoundingClientRect();
  return { x0: r.left - m.left, y0: r.top - m.top, x1: r.right - m.left, y1: r.bottom - m.top };
}
function revealPoint(X, Y, minScale, force) {                    // keep a point in the part of the map that the card leaves free (force: put it in the middle of that part)
  if (!mapbox.offsetParent) return;                              // the map is not showing
  let fx1 = W, fy1 = H;
  if (!sheet.hidden) { const c = sheetCovers(); if (c.x1 - c.x0 < W * 0.7) fx1 = c.x0; else fy1 = c.y0; }   // a side panel (wide screen) or a sheet across the bottom
  const [sx, sy] = w2s(X, Y);
  const inside = sx > 30 && sx < fx1 - 30 && sy > 60 && sy < fy1 - 30;
  if (inside && !force) return;
  const sc = Math.max(cam.s, minScale || 0);
  viewMode = 'free';
  setCamera({ s: sc, cx: X + (W / 2 - fx1 / 2) / sc, cy: Y + (H / 2 - fy1 / 2) / sc });   // the middle of the free part is where the point goes
}
const revealStar = (i, zoomIn) => revealPoint(S[i].X, S[i].Y, zoomIn ? 0.5 : 0, zoomIn);
function openSheet(i, from) {
  endFollow();
  if (!hintSeen) { hintSeen = true; try { localStorage.setItem('gdp.hintSeen', '1'); } catch (e) { /* storage blocked */ } $('mapHint').hidden = true; measureTools(); updateOverlay(); }
  openIdx = i; opener = from || null;
  pins.forEach((p, k) => p.classList.toggle('open', k === i));
  sheet.hidden = false; document.body.classList.add('sheetopen'); fillSheet(i); sheet.scrollTop = 0;
  sheet.focus({ preventScroll: true });
  revealStar(i, false);
  record();
}
function closeSheet(restore) {
  if (openIdx < 0) return;
  openIdx = -1; sheet.hidden = true; document.body.classList.remove('sheetopen');
  pins.forEach(p => p.classList.remove('open'));
  if (restore && opener && document.body.contains(opener) && opener.getClientRects().length) { try { opener.focus({ preventScroll: true }); } catch (e) { /* the element is gone */ } }
  opener = null;
  record();
}
$('sheetClose').onclick = () => closeSheet(true);
$('sheetShow').onclick = () => { const i = openIdx; showView('Map'); revealStar(i, true); };
document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && openIdx >= 0) closeSheet(true); });

/* ------------------------------------------------------------------ the list */
let rows = [];                           // per presepe: { li, b, dist, now }
let listSort = 'number';                 // 'number' or 'distance' (the order is set when you choose it and when you open the list, not on every GPS fix: a list that moves under your finger is hard to use)
function renderList() {
  const ul = $('plist'); ul.textContent = ''; rows = [];
  const mk = (cls, txt) => { const e = document.createElement('span'); e.className = cls; e.textContent = txt || ''; return e; };
  S.forEach((s, i) => {
    const li = document.createElement('li'), b = document.createElement('button');
    b.type = 'button'; b.className = 'prow';
    const dist = mk('pdist'), now = mk('pnow'), vis = mk('sr-only');
    const text = document.createElement('span'); text.className = 'ptext'; text.append(mk('pname', s.name), mk('paddr', s.address), dist, vis);
    const num = starBadge(s.id);
    const stat = mk('pstat' + (s.status === 'open' ? ' open' : '')); setHours(stat, t(s.status === 'open' ? 'statusOpen' : 'statusStaffed'));
    const right = document.createElement('span'); right.className = 'pright'; right.append(stat, now);
    b.append(num, text, right);
    b.addEventListener('click', () => openSheet(i, b));
    li.appendChild(b); ul.appendChild(li); rows.push({ li, b, dist, now, vis });
  });
  updateRows(); applySort(); refreshVisited();
}
function updateRows() {                  // the distances and the "staffed now" notes (live; the order is not touched)
  rows.forEach((r, i) => {
    const txt = distText(i); r.dist.textContent = txt; r.dist.hidden = !txt;
    if (GEO.dist) { r.b.dataset.m = Math.round(GEO.dist[i].m); r.b.dataset.min = GEO.dist[i].min == null ? '' : GEO.dist[i].min; } else { delete r.b.dataset.m; delete r.b.dataset.min; }
    const n = nowOf(i); r.now.hidden = !n;
    if (n) { r.now.textContent = t(n === 'yes' ? 'nowStaffed' : 'nowNotStaffed'); r.now.className = 'pnow ' + n; }
  });
  $('sortBox').hidden = !GEO.dist;                                // the sort buttons exist once there is a position
}
function applySort() {
  const order = S.map((_, i) => i);
  if (listSort === 'distance' && GEO.dist) order.sort((a, b) => GEO.dist[a].rank - GEO.dist[b].rank);
  order.forEach(i => $('plist').appendChild(rows[i].li));
  document.querySelectorAll('#sortBox button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.sort === listSort)));
}
document.querySelectorAll('#sortBox button').forEach(b => { b.onclick = () => { listSort = b.dataset.sort; applySort(); }; });

/* ------------------------------------------------------------------ tabs */
const VIEWS = ['Map', 'List', 'Game', 'Info'];
function showView(name) {
  if (!VIEWS.includes(name)) return;
  navLock++;
  try {
    VIEWS.forEach(v => { $('view' + v).hidden = v !== name; });
    document.querySelectorAll('#tabs button').forEach(b => { if (b.dataset.view === name) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    if (name === 'Info' || name === 'Game') closeSheet(false);
    if (name === 'Game') loadGame();
    if (name === 'List') applySort();
    if (name === 'Map') resize();
  } finally { navLock--; }
  curView = name; syncGameFull(); record(); updateInstallUI();
}
function focusView() { ({ Map: $('mapbox'), List: $('listHeading'), Game: $('gameHeading'), Info: $('infoHeading') })[curView].focus({ preventScroll: true }); }

/* ------------------------------------------------------------------ the game: the page "Can you catch Santa?", saved in the app as game.html and shown in the Game tab
   (loaded the first time the tab is opened, so that the app itself starts fast; it stays loaded, so a trip in progress is kept when you change tabs) */
let gameLoaded = false;
const gameURL = () => 'game.html?lang=' + LANG;
function loadGame() { if (gameLoaded) return; gameLoaded = true; $('gameFrame').src = gameURL(); }
function syncGameLang() {                // the app's language menu also sets the game's (its own menu is hidden here); the game keeps the trip in progress when its language changes
  if (!gameLoaded) return;
  try {
    const d = $('gameFrame').contentDocument, sel = d && d.getElementById('lang');
    if (sel && sel.value !== LANG) { sel.value = LANG; sel.dispatchEvent(new Event('change', { bubbles: true })); }
  } catch (e) { $('gameFrame').src = gameURL(); }      // (the frame could not be reached: load it again in the right language)
}
let gameObs = null;
function gameIsFull() { try { return $('gameFrame').contentDocument.documentElement.classList.contains('fsmode'); } catch (e) { return false; } }
function syncGameFull() { document.body.classList.toggle('gamefull', curView === 'Game' && gameIsFull()); }      // Santa's drive is full screen inside the game: the app's own bars step aside, so that an iPhone shows it as large as the page does
function watchGameFull() {
  try {
    const html = $('gameFrame').contentDocument.documentElement;
    if (gameObs) gameObs.disconnect();
    gameObs = new MutationObserver(syncGameFull); gameObs.observe(html, { attributes: true, attributeFilter: ['class'] });
  } catch (e) { /* the frame is not reachable: the game still works, the bars simply stay */ }
}
$('gameFrame').addEventListener('load', () => { if ($('gameFrame').getAttribute('src') !== 'about:blank') { $('gameLoad').hidden = true; syncGameLang(); watchGameFull(); } });
document.querySelectorAll('#tabs button').forEach(b => { b.onclick = ev => { showView(b.dataset.view); if (ev.detail === 0) focusView(); } });          // (detail 0: the click came from the keyboard)

/* ------------------------------------------------------------------ language */
function applyI18n() {
  document.documentElement.lang = LANG;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
  document.querySelectorAll('[data-i18n-title]').forEach(el => el.setAttribute('title', t(el.dataset.i18nTitle)));
  document.title = t('title');
  const desc = document.querySelector('meta[name="description"]'); if (desc) desc.setAttribute('content', t('metaDesc'));
  $('creditLine').innerHTML = t('credit');                       // a fixed string with the names in bold
  $('versionLine').textContent = t('versionLabel', { v: VERSION });
  syncGameLang();
  refreshVisited();                                              // (also the names of the stars)
  $('lang').value = LANG;
  updateLocUI(); refreshNow(); updateInstallUI(); updateOnline(); measureTools();
}
function relocalize() {
  applyI18n(); renderList();
  if (openIdx >= 0) fillSheet(openIdx);
  $('sbText').textContent = ''; updateOverlay();
}
function setLang(l) {
  if (l !== 'it' && l !== 'en') return;
  LANG = l;
  try { localStorage.setItem('gdp.lang', l); } catch (e) { /* storage blocked: it works for this visit only */ }
  relocalize();
}
$('lang').onchange = () => setLang($('lang').value);

/* ------------------------------------------------------------------ where you are, and how far each presepe is */
const WALK_M_PER_MIN = 67, CLIMB_MIN_PER_M = 0.1;    // about 4 km/h on the flat, and 10 more minutes for every 100 m of climbing
const HERE_M = 40;                                   // closer than this (in a straight line): "You are here"
const STRAIGHT_M = 250, APPROX_M = 30, POOR_ACC = 100;   // farther than STRAIGHT_M from every street: a straight line, not a walk; a hop of more than APPROX_M to the nearest street, or a GPS error over POOR_ACC: "about"
const CENTROID = { X: S.reduce((a, s) => a + s.X, 0) / S.length, Y: S.reduce((a, s) => a + s.Y, 0) / S.length };
const stopLatLon = s => [D.meta.lat0 - s.Y / D.meta.my, D.meta.lon0 + s.X / D.meta.mx];                // the inverse of toXY
const CENTROID_LL = stopLatLon(CENTROID), STOP_LL = S.map(stopLatLon);
function haversine(la1, lo1, la2, lo2) {                           // the great-circle distance in meters (the flat local map is only good for a few kilometers)
  const r = Math.PI / 180, dp = (la2 - la1) * r, dl = (lo2 - lo1) * r, a = Math.sin(dp / 2) ** 2 + Math.cos(la1 * r) * Math.cos(la2 * r) * Math.sin(dl / 2) ** 2;
  return 2 * 6371008.8 * Math.asin(Math.min(1, Math.sqrt(a)));
}
const inExtent = (X, Y) => X > EXT.x0 + 150 && X < EXT.x1 - 150 && Y > EXT.y0 + 150 && Y < EXT.y1 - 150;          // inside the drawn map (with a margin): "far" means outside it
const toXY = (lat, lon) => [(lon - D.meta.lon0) * D.meta.mx, -(lat - D.meta.lat0) * D.meta.my];   // the same projection as the build (build\geo.py); y points down on the screen
const GEO = { want: false, id: null, state: 'idle', err: '', fix: null, first: false, following: false, nearestPending: false, mode: 'walk', dist: null, farM: 0, weak: false, approx: false };
$('you')._off = true;
const nb = x => x.replace(/ /g, '\u00a0');                       // a number stays with its unit at the end of a line ("2 min" is not split)
const fmtM = m => nb(Math.round(m / 10) * 10 < 1000 ? t('unitM', { n: nf(Math.round(m / 10) * 10) }) : t('unitKm', { n: nf(m / 1000, m < 10000 ? 1 : 0) }));      // (995 m is "1,0 km", not "1000 m")
const fmtAcc = a => (a < 1000 ? nb(t('unitM', { n: nf(Math.round(a)) })) : fmtM(a));
const fmtMin = n => nb(n < 60 ? t('unitMin', { n }) : n % 60 === 0 ? t('unitHOnly', { h: n / 60 }) : t('unitH', { h: Math.floor(n / 60), m: n % 60 }));

/* the street graph: your position is snapped to the nearest street (its nearest point on an edge), then a shortest-path search finds the way to
   every presepe. The edges carry their length and their climbing, so the walking time counts the hills. */
const NODES = D.route.nodes, EDGES = D.route.edges, NN = NODES.length;      // the routing graph: every street of the download (the drawing uses D.edges, the page's own streets)
const adj = Array.from({ length: NN }, () => []);
EDGES.forEach((e, i) => { adj[e[0]].push([e[1], i]); adj[e[1]].push([e[0], i]); });
const POLYLEN = EDGES.map(e => { let L = 0; const f = e[6]; for (let k = 0; k + 3 < f.length; k += 2) L += Math.hypot(f[k + 2] - f[k], f[k + 3] - f[k + 1]); return L; });
function heapPush(h, x) { h.push(x); let i = h.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (h[p][0] <= h[i][0]) break; [h[p], h[i]] = [h[i], h[p]]; i = p; } }
function heapPop(h) {
  const top = h[0], last = h.pop();
  if (h.length) { h[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < h.length && h[l][0] < h[m][0]) m = l; if (r < h.length && h[r][0] < h[m][0]) m = r; if (m === i) break; [h[m], h[i]] = [h[i], h[m]]; i = m; } }
  return top;
}
function snapToGraph(X, Y) {             // the nearest point of any street: { d: how far away it is, ei: the edge, along: meters from the edge's start along its drawing }
  let best = null;
  for (let ei = 0; ei < EDGES.length; ei++) {
    const f = EDGES[ei][6]; let along = 0;
    for (let k = 0; k + 3 < f.length; k += 2) {
      const ax = f[k], ay = f[k + 1], dx = f[k + 2] - ax, dy = f[k + 3] - ay, L2 = dx * dx + dy * dy, L = Math.sqrt(L2);
      const u = L2 ? clamp(((X - ax) * dx + (Y - ay) * dy) / L2, 0, 1) : 0;
      const d = Math.hypot(X - (ax + u * dx), Y - (ay + u * dy));
      if (!best || d < best.d) best = { d, ei, along: along + u * L, x: ax + u * dx, y: ay + u * dy };
      along += L;
    }
  }
  return best;
}
const RIVER = [];                        // the Adda as short segments: a straight hop across it to a street is not a walk
D.water.lines.filter(l => l.k === 'river').forEach(l => absLines(l.d).forEach(f => { for (let k = 0; k + 3 < f.length; k += 2) RIVER.push([f[k], f[k + 1], f[k + 2], f[k + 3]]); }));
function crossesRiver(x1, y1, x2, y2) {
  const ccw = (ax, ay, bx, by, cx, cy) => (cy - ay) * (bx - ax) > (by - ay) * (cx - ax);
  for (const [x3, y3, x4, y4] of RIVER) if (ccw(x1, y1, x3, y3, x4, y4) !== ccw(x2, y2, x3, y3, x4, y4) && ccw(x1, y1, x2, y2, x3, y3) !== ccw(x1, y1, x2, y2, x4, y4)) return true;
  return false;
}
function walkFrom(snap) {                // meters and climbing from the snapped point to every junction (and so to every presepe, which are junctions)
  const e = EDGES[snap.ei], pl = POLYLEN[snap.ei] || 1, frac = clamp(snap.along / pl, 0, 1), scale = e[2] / pl;
  const dist = new Float64Array(NN).fill(Infinity), asc = new Float64Array(NN), heap = [];
  const seed = (n, d, a) => { if (d < dist[n]) { dist[n] = d; asc[n] = a; heapPush(heap, [d, n]); } };
  seed(e[0], snap.d + snap.along * scale, e[4] * frac);                       // toward the start of the edge: the edge's descent is climbing in this direction
  seed(e[1], snap.d + (pl - snap.along) * scale, e[3] * (1 - frac));          // toward its end
  while (heap.length) {
    const [d, a] = heapPop(heap);
    if (d > dist[a]) continue;
    for (const [b, ei] of adj[a]) {
      const ed = EDGES[ei], nd = d + ed[2];
      if (nd < dist[b]) { dist[b] = nd; asc[b] = asc[a] + (ed[0] === a ? ed[3] : ed[4]); heapPush(heap, [nd, b]); }
    }
  }
  return { dist, asc };
}
function computeDistances() {
  const f = GEO.fix;
  if (!f) { GEO.dist = null; return; }
  GEO.farM = haversine(f.lat, f.lon, CENTROID_LL[0], CENTROID_LL[1]);
  GEO.weak = f.acc > POOR_ACC;                                                    // a poor GPS fix: nothing is "here", and every distance is a rough one
  const snap = snapToGraph(f.X, f.Y), far = !inExtent(f.X, f.Y);
  const across = !far && snap.d > 5 && crossesRiver(f.X, f.Y, snap.x, snap.y);     // the nearest embedded street is on the other side of the Adda
  GEO.mode = far ? 'far' : (snap.d > STRAIGHT_M || across ? 'straight' : 'walk');
  GEO.approx = GEO.mode === 'walk' && (snap.d > APPROX_M || GEO.weak);             // the hop from you to the nearest street is long: the street you are on may be missing from the data
  const w = GEO.mode === 'walk' ? walkFrom(snap) : null;
  GEO.dist = S.map((s, i) => {
    const straight = far ? haversine(f.lat, f.lon, STOP_LL[i][0], STOP_LL[i][1]) : Math.hypot(f.X - s.X, f.Y - s.Y);
    const here = !far && !GEO.weak && straight < HERE_M;                           // standing at a presepe that is off the street (stop 15 is 55 m from it): you are there, whatever the streets say
    if (!w) return { m: straight, min: null, straight, here, rank: straight };
    const m = w.dist[s.rnode] + s.connector;                                   // (the short walk between the street and the presepe is included, as in the page)
    return { m, min: Math.max(1, Math.round(m / WALK_M_PER_MIN + w.asc[s.rnode] * CLIMB_MIN_PER_M)), straight, here, rank: here ? straight : m };
  });
}
function distText(i) {
  if (!GEO.dist) return '';
  const o = GEO.dist[i];
  if (o.here) return t('distHere');
  if (GEO.mode === 'walk') return t(GEO.approx ? 'distWalkApprox' : 'distWalk', { dist: fmtM(o.m), min: fmtMin(o.min) });
  return t(GEO.mode === 'far' ? 'distFar' : 'distStraight', { dist: fmtM(o.m) });
}
function nearestIdx() { let best = -1, bm = Infinity; if (GEO.dist) GEO.dist.forEach((o, i) => { if (!isVisited(i) && o.rank < bm) { bm = o.rank; best = i; } }); return best; }
function openNearest() { const i = nearestIdx(); if (i >= 0) openSheet(i, $('nearestBtn')); else if (VISITED.size === S.length) toast(t('allDone', { n: S.length })); }

/* hours: "staffed" presepi have someone there 10 to 12 and 14 to 22 (Italian time, whatever the phone's clock zone), during the edition's dates */
function romeNow() {
  const p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
  const g = k => +p.find(x => x.type === k).value;
  return { date: g('year') * 10000 + g('month') * 100 + g('day'), min: g('hour') * 60 + g('minute') };
}
const ED = { from: +D.edition.from.replace(/-/g, ''), to: +D.edition.to.replace(/-/g, '') };
function editionState() { const d = romeNow().date; return d < ED.from ? 'before' : d > ED.to ? 'after' : 'during'; }
function nowOf(i) {                      // null: no note (always visitable, or outside the edition); 'yes' or 'no': staffed now
  if (S[i].status !== 'staffed' || editionState() !== 'during') return null;
  const m = romeNow().min;
  return (m >= 600 && m < 720) || (m >= 840 && m < 1320) ? 'yes' : 'no';
}
function fmtDate(ymd) { const s = String(ymd); return new Intl.DateTimeFormat(LANG === 'en' ? 'en-GB' : LANG, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(+s.slice(0, 4), +s.slice(4, 6) - 1, +s.slice(6)))); }
function editionText() {
  const st = editionState();
  if (st === 'during') return '';
  const y0 = String(ED.from).slice(0, 4), y1 = String(ED.to).slice(0, 4);
  return st === 'before' ? t('editionBefore', { from: fmtDate(ED.from) }) : t('editionAfter', { years: y0 === y1 ? y0 : y0 + '–' + y1.slice(2), to: fmtDate(ED.to) });
}
function refreshNow() {
  updateRows();
  if (openIdx >= 0) fillSheetDist(openIdx);
  const e = editionText();
  ['editionNote', 'editionNote2'].forEach(id => { const el = $(id); el.textContent = e; el.hidden = !e; });
}
setInterval(refreshNow, 10000);

/* position: asked only when the visitor presses the button, and watched only while the app is showing (it saves the battery) */
function setLocState(state, errKey) { GEO.state = state; GEO.err = errKey || ''; updateLocUI(); }
function updateLocUI() {
  const st = GEO.state, quiet = st === 'ok' && !GEO.weak;
  $('locBox').dataset.state = st;
  $('locStatus').hidden = st === 'idle';
  $('locStatus').classList.toggle('sr-only', quiet);               // once the dot is showing, the sentence is only read aloud (the dot says it), unless the position is poor: then it is shown
  $('locStop').hidden = st === 'idle';
  let msg = '';
  if (st === 'finding') msg = t('locFinding');
  else if (st === 'ok') msg = GEO.weak ? t('locWeak', { n: fmtAcc(GEO.fix.acc) }) : t('locOk');
  else if (st === 'far') msg = t('locFar', { dist: fmtM(GEO.farM) });
  else if (st === 'error') msg = t(GEO.err);
  if ($('locText').textContent !== msg) $('locText').textContent = msg;
  $('locAcc').textContent = quiet && GEO.fix && GEO.fix.acc > 0 ? '(' + t('locAcc', { n: fmtAcc(GEO.fix.acc) }) + ')' : '';
  $('locBtnText').textContent = st === 'ok' ? t('locCenter') : t('locShow');
  const btn = $('locBtn');
  btn.setAttribute('aria-pressed', String(st === 'ok' && GEO.following));
  btn.setAttribute('aria-disabled', String(st === 'finding'));
  const lm = $('listLoc'), listMsg = (st === 'finding' && GEO.nearestPending) || st === 'error' || st === 'far' || (st === 'ok' && GEO.weak);   // the list shows why there are no distances, or that they are rough
  lm.textContent = listMsg ? msg : ''; lm.hidden = !listMsg;
  if (st === 'far' && document.activeElement === btn) $('locStop').focus({ preventScroll: true });          // the position button is not shown far away: the focus goes to Stop
}
function endFollow() { if (GEO.following) { GEO.following = false; updateLocUI(); } }
function goToYou(minScale) { if (GEO.fix && GEO.state === 'ok') revealPoint(GEO.fix.X, GEO.fix.Y, minScale, true); }
function startLocation() {
  if (!('geolocation' in navigator)) { setLocState('error', 'locUnsupported'); return; }
  GEO.want = true;
  if (GEO.id !== null) return;
  if (!GEO.fix) setLocState('finding');
  GEO.id = navigator.geolocation.watchPosition(onFix, onGeoError, { enableHighAccuracy: true, maximumAge: 5000, timeout: 20000 });
}
function stopWatch() { if (GEO.id !== null) { navigator.geolocation.clearWatch(GEO.id); GEO.id = null; } }
function stopLocation() {
  GEO.want = false; GEO.nearestPending = false; GEO.following = false; GEO.first = false;
  stopWatch(); GEO.fix = null; GEO.dist = null; listSort = 'number';
  setLocState('idle'); updateRows(); applySort(); updateOverlay();
  if (openIdx >= 0) fillSheetDist(openIdx);
}
function onFix(pos) {
  const c = pos.coords, lat = c.latitude, lon = c.longitude;
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) return;            // not a position (a broken GPS): ignore it
  const [X, Y] = toXY(lat, lon), acc = Number.isFinite(c.accuracy) && c.accuracy > 0 ? c.accuracy : 0;                // accuracy 0 or missing: unknown
  GEO.fix = { X, Y, acc, lat, lon };
  computeDistances();
  GEO.state = GEO.mode === 'far' ? 'far' : 'ok'; GEO.err = '';
  if (GEO.state === 'ok') {
    if (GEO.first) { GEO.first = false; GEO.following = true; goToYou(0.6); }      // the first fix after the button: show where you are, at street level, and keep up with you
    else if (GEO.following) goToYou(0);
  } else { GEO.first = false; GEO.following = false; }
  updateLocUI(); updateRows(); updateOverlay();
  if (openIdx >= 0) fillSheetDist(openIdx);
  if (GEO.nearestPending) { GEO.nearestPending = false; openNearest(); }
}
function onGeoError(err) {
  if (err.code === 1) {                                          // permission denied: stop, and say how to turn it on
    stopWatch(); GEO.want = false; GEO.following = false; GEO.first = false; GEO.nearestPending = false; GEO.fix = null; GEO.dist = null;
    setLocState('error', 'locDenied'); updateRows(); applySort(); updateOverlay();
    return;
  }
  if (GEO.fix) return;                                           // a missed fix while you still have a recent one: keep showing it
  setLocState('error', err.code === 3 ? 'locTimeout' : 'locUnavailable');
}
$('locBtn').onclick = () => {
  if (GEO.state === 'finding') return;
  if (GEO.state === 'ok') { GEO.following = true; goToYou(0.6); updateLocUI(); return; }
  GEO.first = true; stopWatch(); startLocation();
};
$('locStop').onclick = () => { stopLocation(); $('locBtn').focus({ preventScroll: true }); };
$('nearestBtn').onclick = () => {
  if (GEO.dist) { openNearest(); return; }
  GEO.nearestPending = true; GEO.first = false; stopWatch(); startLocation(); updateLocUI();
};
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopWatch();
  else { refreshNow(); if (GEO.want) startLocation(); }
});

/* ------------------------------------------------------------------ what you have visited (kept on this phone only) */
const VISITED = new Set();               // presepe numbers (S[i].id)
let saveFailed = false;                  // the phone does not let the app save anything (a private window): the marks live until the app is closed
try { localStorage.setItem('gdp.t', '1'); localStorage.removeItem('gdp.t'); } catch (e) { saveFailed = true; }
const readKey = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
function loadVisited() {                 // only whole numbers from 1 to 15 are believed
  VISITED.clear();
  const a = readKey('gdp.visited');
  if (Array.isArray(a)) a.forEach(id => { if (Number.isInteger(id) && id >= 1 && id <= S.length) VISITED.add(id); });
}
function saveVisited() { try { localStorage.setItem('gdp.visited', JSON.stringify([...VISITED].sort((a, b) => a - b))); saveFailed = false; } catch (e) { saveFailed = true; } }
function announce(msg) { const l = $('live'); l.textContent = ''; setTimeout(() => { l.textContent = msg; }, 30); }
const isVisited = i => VISITED.has(S[i].id);
const statusText = () => t(VISITED.size === 1 ? 'tripStatusOne' : 'tripStatus', { k: VISITED.size, n: S.length });
function setVisited(i, on) {
  const id = S[i].id;
  if (on === VISITED.has(id)) return;
  if (on) VISITED.add(id); else VISITED.delete(id);
  saveVisited(); refreshVisited();
  announce(t(on ? 'annVisited' : 'annUnvisited', { id, name: S[i].name, status: statusText() }));
  if (on && VISITED.size === S.length) toast(t('allDone', { n: S.length }));
}
function refreshVisited() {              // everything that shows the marks: stars, list rows, the number on the List tab, the progress bar, the card
  const k = VISITED.size, n = S.length;
  S.forEach((s, i) => {
    const v = VISITED.has(s.id);
    pins[i].classList.toggle('visited', v);
    pins[i].setAttribute('aria-label', t('starName', s) + (v ? ', ' + t('visitedWord') : ''));
  });
  rows.forEach((r, i) => { const v = VISITED.has(S[i].id); r.b.classList.toggle('visited', v); r.vis.textContent = v ? ', ' + t('visitedWord') : ''; });
  const tab = document.querySelector('#tabs [data-view=List]');
  $('tabCount').hidden = !k; $('tabCount').textContent = k + '/' + n;
  if (k) tab.setAttribute('aria-label', t('tabListProgress', { status: statusText() })); else tab.removeAttribute('aria-label');
  $('progressText').textContent = k === n ? t('allDone', { n }) : statusText();
  $('progressBar').max = n; $('progressBar').value = k;
  $('resetBtn').hidden = !k;
  $('storeWarn').hidden = !saveFailed;
  fillSheetVisit();
}
function fillSheetVisit() {
  if (openIdx < 0) return;
  const v = isVisited(openIdx);
  $('sheetVisit').classList.toggle('done', v); $('sheetVisitText').textContent = t(v ? 'visitDone' : 'visitMark');
}
$('sheetVisit').onclick = () => { if (openIdx >= 0) setVisited(openIdx, !isVisited(openIdx)); };
$('resetBtn').onclick = () => askFirst({ title: t('dlgRestartTitle'), text: t(VISITED.size === 1 ? 'dlgRestartTextOne' : 'dlgRestartText', { k: VISITED.size }), ok: t('restart'),
  run: () => { VISITED.clear(); saveVisited(); refreshVisited(); announce(statusText()); $('nearestBtn').focus({ preventScroll: true }); } });

/* a question in the page itself (never alert or confirm: browsers can block them inside a frame). Clicks in the first half second are ignored, so a double click cannot answer it. */
let dlgRun = null, dlgOpenedAt = 0;
function askFirst(o) {
  $('dlgTitle').textContent = o.title; $('dlgText').textContent = o.text; $('dlgOk').textContent = o.ok;
  dlgRun = o.run; dlgOpenedAt = performance.now();
  const d = $('dlg');
  if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', '');
  $('dlgCancel').focus();
}
function closeDlg() { dlgRun = null; const d = $('dlg'); if (typeof d.close === 'function') d.close(); else d.removeAttribute('open'); }
$('dlgCancel').onclick = closeDlg;
$('dlgOk').onclick = () => { if (performance.now() - dlgOpenedAt < 500) return; const run = dlgRun; closeDlg(); if (run) run(); };

/* directions: a link that the visitor presses opens the phone's own maps app with walking directions (Apple Maps on an iPhone or iPad, Google Maps elsewhere) */
const isApple = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function mapsUrl(lat, lon) {
  const q = lat.toFixed(6) + ',' + lon.toFixed(6);
  return isApple ? 'https://maps.apple.com/?daddr=' + q + '&dirflg=w' : 'https://www.google.com/maps/dir/?api=1&destination=' + q + '&travelmode=walking';
}

window.addEventListener('storage', e => {                        // the app is open in two windows: the other one made a change
  if (e.key === 'gdp.visited' || e.key === null) { loadVisited(); refreshVisited(); }
});

/* ------------------------------------------------------------------ the phone's Back button
   What is showing is { view, card }. The Map tab without a card is the home screen. Opening a card, or leaving the Map tab for List or Info, adds
   one entry to the browser's history, so the Back button closes the card, then returns to the Map, and only then leaves the app. Moving between
   List and Info, or from one card to another, replaces the entry instead. Closing a card with its own button goes back in the history too, so
   that the entries never pile up. (An iPhone app has no Back button, but its edge swipe uses the same history.) */
const levelOf = (view, sheetIdx) => (view !== 'Map' ? 1 : 0) + (sheetIdx >= 0 ? 1 : 0);
let curView = 'Map', navLock = 0, pendingNav = null, needRecord = false;
let navNow = { gdp: 1, d: 0, view: 'Map', sheet: -1 };
// (at startup, restoreFromHistory() below adopts the entry the page was reloaded on, or marks this one as the first)
function record() {
  if (navLock > 0) return;
  if (pendingNav) { needRecord = true; return; }                  // a step back is under way: record again when it has landed
  const snap = { gdp: 1, d: levelOf(curView, openIdx), view: curView, sheet: openIdx };
  try {
    if (snap.d > navNow.d) { for (let k = navNow.d + 1; k <= snap.d; k++) history.pushState(Object.assign({}, snap, { d: k }), ''); }
    else if (snap.d === navNow.d) history.replaceState(snap, '');
    else {
      pendingNav = snap; history.go(snap.d - navNow.d);
      setTimeout(() => { if (pendingNav === snap) { pendingNav = null; try { history.replaceState(snap, ''); } catch (e) { /* ignore */ } } }, 600);   // (in case the browser never reports the step)
    }
  } catch (e) { pendingNav = null; }
  navNow = snap;
}
window.addEventListener('popstate', e => {
  if (pendingNav) {                                                // our own step back: the screen is already right; make the entry we landed on say so
    const snap = pendingNav; pendingNav = null;
    try { history.replaceState(snap, ''); } catch (er) { /* ignore */ }
    navNow = snap;
    if (needRecord) { needRecord = false; record(); }
    return;
  }
  const st = e.state;                                              // the visitor pressed Back (or Forward): show what that entry says
  if (!st || !st.gdp) return;
  navNow = st;
  navLock++;
  try {
    showView(st.view);
    if (st.sheet >= 0 && st.sheet < S.length) { if (openIdx !== st.sheet) openSheet(st.sheet, null); } else closeSheet(false);
  } finally { navLock--; }
  curView = st.view;
});

/* ------------------------------------------------------------------ appearance: light, dark, or the phone's own setting */
const THEME = { pref: 'auto' };
try { const th = localStorage.getItem('gdp.theme'); if (th === 'light' || th === 'dark') THEME.pref = th; } catch (e) { /* storage blocked */ }
const darkMQ = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
const effectiveTheme = () => (THEME.pref === 'auto' ? (darkMQ && darkMQ.matches ? 'dark' : 'light') : THEME.pref);
function applyTheme() {
  const eff = effectiveTheme();
  document.documentElement.setAttribute('data-theme', eff);
  const mt = document.getElementById('metaTheme'); if (mt) mt.setAttribute('content', eff === 'dark' ? '#123a2f' : '#1f5d4c');
  P = PAL[eff];
  themed.forEach(([el, attr, f]) => el.setAttribute(attr, f(P)));                // the map picture
  document.querySelectorAll('#themeBox button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === THEME.pref)));
}
document.querySelectorAll('#themeBox button').forEach(b => {
  b.onclick = () => {
    THEME.pref = b.dataset.mode;
    try { if (THEME.pref === 'auto') localStorage.removeItem('gdp.theme'); else localStorage.setItem('gdp.theme', THEME.pref); } catch (e) { /* storage blocked */ }
    applyTheme();
  };
});
if (darkMQ) { const onChange = () => { if (THEME.pref === 'auto') applyTheme(); }; if (darkMQ.addEventListener) darkMQ.addEventListener('change', onChange); else if (darkMQ.addListener) darkMQ.addListener(onChange); }

/* ------------------------------------------------------------------ installing the app, and saying when there is no connection */
const mqStandalone = window.matchMedia ? window.matchMedia('(display-mode: standalone)') : null;
const isStandalone = () => (mqStandalone && mqStandalone.matches) || navigator.standalone === true;
let deferredInstall = null, installedNow = false;     // (installedNow: the browser said "installed" while this page is still a browser tab)
try { localStorage.removeItem('gdp.installHint'); } catch (e) { /* storage blocked */ }       // (an older version kept a "Not now" date here; the button is permanent now)
function installKind() { return isStandalone() || installedNow ? 'installed' : deferredInstall ? 'prompt' : isApple ? 'ios' : 'generic'; }
function updateInstallUI() {
  const kind = installKind();
  $('installWhy').hidden = kind === 'installed'; $('installDone').hidden = kind !== 'installed';
  $('installBtn').hidden = kind !== 'prompt'; $('installIos').hidden = kind !== 'ios'; $('installIosNote').hidden = kind !== 'ios'; $('installGeneric').hidden = kind !== 'generic';
  $('installBar').hidden = kind === 'installed' || curView === 'Info';      // a permanent button until the app is installed (not on the Info tab: the steps are right there)
}
async function doInstall() {                                       // Android and desktop Chrome: the browser's own question
  const d = deferredInstall; if (!d) return;
  deferredInstall = null; updateInstallUI();
  try { d.prompt(); await d.userChoice; } catch (e) { /* the browser refused */ }
  updateInstallUI();
}
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; updateInstallUI(); });
window.addEventListener('appinstalled', () => { deferredInstall = null; installedNow = true; updateInstallUI(); toast(t('installedToast')); });
if (mqStandalone) { if (mqStandalone.addEventListener) mqStandalone.addEventListener('change', updateInstallUI); else if (mqStandalone.addListener) mqStandalone.addListener(updateInstallUI); }
$('installBtn').onclick = doInstall;
$('installBarGo').onclick = () => {
  if (installKind() === 'prompt') { doInstall(); return; }
  showView('Info'); const h = $('installTitle'); h.scrollIntoView({ block: 'start' }); h.focus({ preventScroll: true });          // iPhone: the steps are on the Info tab
};
if (isStandalone() && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { /* the browser decides */ });   // an installed app asks the phone not to clear its saved copy
function updateOnline() { $('sheetNet').hidden = navigator.onLine !== false; }                                       // the game and the maps need a connection
window.addEventListener('online', updateOnline); window.addEventListener('offline', updateOnline);

/* ------------------------------------------------------------------ offline and updates (the service worker is sw.js) */
function toast(msg) {
  const el = $('toast'); el.textContent = msg; el.hidden = false;
  clearTimeout(toast.timer); toast.timer = setTimeout(() => { el.hidden = true; }, 4000);
}
let wantReload = false;                                         // set by the Update button
function showUpdate(worker) {
  $('updateBar').hidden = false;
  $('updateBtn').onclick = () => { wantReload = true; $('updateBtn').disabled = true; worker.postMessage('skip-waiting'); };
}
try {                                    // (a frame with sandbox="allow-scripts" and no allow-same-origin throws on the first touch of navigator.serviceWorker)
  if ('serviceWorker' in navigator && navigator.serviceWorker) {
    let reloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {                  // a new version took over: reload into it if this window asked for it (the Update button), or shows the Update bar (another window pressed it)
      if ((wantReload || !$('updateBar').hidden) && !reloading) { reloading = true; location.reload(); }       // (the very first install also changes the controller, and must not reload)
    });
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').then(reg => {
        const watch = (w, isUpdate) => {                         // a worker that is being installed (or already is): say what happened when it is ready
          if (!w) return;
          const done = () => {
            if (w.state !== 'installed') return;
            if (isUpdate) showUpdate(w); else toast(t('offlineReady'));      // first install: everything is saved on the phone now
          };
          w.addEventListener('statechange', done); done();
        };
        watch(reg.waiting, !!reg.active); watch(reg.installing, !!reg.active);          // an update only if a version was already running when this one began (the browser may have announced them before this point)
        reg.addEventListener('updatefound', () => watch(reg.installing, !!reg.active));
        document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => { /* offline */ }); });
      }).catch(() => { /* no offline mode here (a private window, or an old browser): the app still works online */ });
    });
  }
} catch (e) { /* no service worker in this frame: the app works online, and says that marks cannot be saved */ }

/* ------------------------------------------------------------------ start */
loadVisited();
$('mapHint').hidden = hintSeen;
applyTheme();
applyI18n(); renderList();
resize();
(function restoreFromHistory() {         // after a reload (the phone restored the tab, or the Update button) show the screen that the history entry describes, so that Back stays in step
  let st = null; try { st = history.state; } catch (e) { /* no history here */ }
  if (st && st.gdp && VIEWS.includes(st.view)) {
    const idx = Number.isInteger(st.sheet) && st.sheet >= 0 && st.sheet < S.length ? st.sheet : -1;
    navNow = { gdp: 1, d: levelOf(st.view, idx), view: st.view, sheet: idx };
    navLock++;
    try { showView(st.view); if (idx >= 0) openSheet(idx, null); } finally { navLock--; }
    curView = st.view;
  }
  try { history.replaceState(navNow, ''); } catch (e) { /* no history here */ }
})();
document.documentElement.classList.remove('broken'); document.documentElement.classList.add('ready');          // (the failure notice goes away if it was shown while the app was still loading)
})();
