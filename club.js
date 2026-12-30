// Everything that makes the finder worth coming back to: saved and tested rackets, the round of
// friends with fair teams, the picture to share and the home page for returning players.
// Relies on globals from app.js and map.js. Nothing here leaves the device unless the player shares a link.

Object.assign(UI.de, {
  "map.title": "Dein Platz unter allen Schlägern",
  "map.desc": n => `Jeder Punkt ist einer von ${n} Schlägern. Je heller, desto besser passt er zu dir. Tippe einen an.`,
  "map.homeTitle": n => `Alle ${n} Schläger auf einem Court`,
  "map.homeDesc": "Links die Kontrollierten, rechts die Kraftvollen. Oben verzeiht der Schläger viel, unten fordert er Technik.",
  "map.homeDescTall": "Unten die Kontrollierten, oben die Kraftvollen. Rechts verzeiht der Schläger viel, links fordert er Technik.",
  "map.power": "mehr Power",
  "map.control": "mehr Kontrolle",
  "map.forgive": "verzeiht mehr",
  "map.demand": "fordert mehr",
  "map.top": "Top-Match",
  "map.alt": "Alternativen",
  "map.current": "Dein jetziger",
  "map.rest": "Alle anderen",
  "map.previous": "Vorheriger Schläger",
  "map.next": "Nächster Schläger",
  "map.note": "Die Karte zeigt zwei Eigenschaften. Der Score berücksichtigt zusätzlich Gewicht, Balance, Kern, Niveau und Budget.",
  "reveal.rackets": "Schläger",
  "reveal.left": "passen am besten",
  "tab.label": "Bereiche deines Ergebnisses",
  "tab.match": "Match",
  "tab.why": "Warum",
  "tab.test": "Testen",
  "tab.game": "Runde",
  "tab.whyNext": "Warum genau dieser Schläger?",
  "tab.testNext": "Vor dem Kauf testen",
  "tab.gameNext": "Dein Spiel und deine Runde",
  "tab.whyTitle": "Warum dieser Schläger?",
  "tab.testTitle": "Testen und entscheiden",
  "tab.gameTitle": "Dein Spiel, deine Runde",
  "results.modeQuick": "Quick Test",
  "results.modePro": "Pro Test",
  "results.sharedTitle": name => (name ? `Das Match von ${name}` : "Ein geteiltes Match"),
  "results.sharedDesc": n => `Verglichen mit allen ${n} Schlägern im Finder.`,
  "shared.newText": "Und welcher passt zu dir? Mach den Test, danach siehst du auch, wie ihr als Team zusammenspielt.",
  "shared.newCta": "Eigenen Test machen",
  "shared.addText": name => `Nimm ${name || "diese Person"} in deine Runde auf und sieh, wie ihr als Team zusammenspielt.`,
  "shared.addCta": "Zu meiner Runde",
  "shared.inRound": name => `${name || "Diese Person"} ist schon in deiner Runde.`,
  "shared.openRound": "Runde öffnen",
  "shared.ownResult": "Mein Ergebnis",
  "shared.adopt": "Das ist mein Ergebnis",
  "shared.adopted": "Übernommen. Du machst jetzt hier weiter.",
  "reply.text": name => `Schick ${name ? `${name} ` : ""}dein Ergebnis zurück, dann steht ihr auch dort zusammen auf dem Court.`,
  "reply.cta": "Zurückschicken",
  "reply.dismiss": "Hinweis ausblenden",
  "save.add": "Merken",
  "save.remove": "Gemerkt",
  "save.added": "Gemerkt. Du findest ihn auf der Startseite.",
  "save.removed": "Nicht mehr gemerkt",
  "note.title": "Dein Testtagebuch",
  "note.desc": "Leih dir Schläger im Club oder beim Händler und notiere, wie sie sich anfühlen. Jede Notiz fließt in deine Empfehlung ein.",
  "note.pick": "Welchen Schläger hast du getestet?",
  "note.other": "Anderes Modell, z. B. Vertex",
  "note.form": "Getestet? Eindruck notieren",
  "note.edit": "Deine Notiz ändern",
  "note.verdict": "Wie war er?",
  "note.good": "Passt",
  "note.ok": "Geht so",
  "note.bad": "Passt nicht",
  "note.tags": "Was hat gestört?",
  "note.save": "Notiz speichern",
  "note.delete": "Notiz löschen",
  "note.savedSame": name => `Gespeichert. ${name} bleibt dein Top-Match.`,
  "note.savedNew": name => `Gespeichert. Neues Top-Match: ${name}`,
  "note.saved": "Notiz gespeichert",
  "note.deleted": "Notiz gelöscht",
  "note.chooseVerdict": "Wähle zuerst, wie er war.",
  "note.tested": verdict => `Getestet: ${verdict}`,
  "bd.tests": "Deine Testnotizen",
  "refine.now": "Deine Top 3 mit diesen Reglern",
  "round.title": "Deine Runde",
  "round.desc": "Padel spielt man zu viert. Schick deinen Link in die Gruppe. Wer dir seinen Link zurückschickt, steht hier auf dem Court, und wir schlagen faire Teams vor.",
  "round.invite": "Meinen Link schicken",
  "round.free": "Einladen",
  "round.you": "Du",
  "round.left": "links",
  "round.right": "rechts",
  "round.team": n => `Team ${n}`,
  "round.even": "Ausgeglichene Teams",
  "round.edge": n => `Team ${n} ist etwas stärker`,
  "round.clear": n => `Team ${n} ist klar stärker, näher geht es mit diesen vier nicht`,
  "round.clearOther": n => `Team ${n} ist klar stärker`,
  "round.shuffle": "Andere Aufteilung",
  "round.openSpots": n => (n === 1 ? "Noch ein Platz frei" : `Noch ${n} Plätze frei`),
  "round.sides": "Links steht, wer mehr angreift, denn dort liegt die Vorhand in der Mitte. Gilt für Rechtshänder. Faustregeln, keine Messwerte.",
  "round.players": "Mitspieler",
  "round.name": "Name",
  "round.unnamed": n => `Mitspieler ${n}`,
  "round.plays": "spielt heute",
  "round.view": "Ergebnis",
  "round.remove": name => `${name} entfernen`,
  "round.full": "Auf dem Court ist nur Platz für vier.",
  "round.added": name => `${name} ist jetzt in deiner Runde`,
  "round.already": "Schon in deiner Runde",
  "round.updated": name => `Ergebnis von ${name} aktualisiert`,
  "round.own": "Das ist dein eigener Link. Schick ihn deinen Mitspielern.",
  "round.paste": "Link von Mitspielern einfügen",
  "round.pasteBtn": "Hinzufügen",
  "round.pasteBad": "Das ist kein Ergebnis-Link aus dem Finder.",
  "round.quick": n => `Partner sitzt neben dir? ${n} kurze Fragen`,
  "round.quickAdd": "In die Runde aufnehmen",
  "pair.mix": (a, b) => `${a} macht Druck, ${b} hält die Bälle im Spiel. Das ergänzt sich gut.`,
  "pair.attack": "Beide greifen gern an. Viel Druck am Netz, aber klärt vorher, wer die Lobs holt.",
  "pair.defend": "Beide spielen geduldig. Wenige Fehler, aber einer sollte am Netz mutiger werden.",
  "pair.even": "Ähnlicher Stil, das stimmt sich leicht ab.",
  "pair.gap": name => `Die Gegner werden eher auf ${name} spielen.`,
  "sheet.title": "Zeig dein Match",
  "sheet.desc": "Als Bild für WhatsApp oder Instagram, oder als Link mit dem ganzen Ergebnis.",
  "sheet.name": "Dein Name (optional)",
  "sheet.image": "Bild teilen",
  "sheet.download": "Bild speichern",
  "sheet.link": "Link teilen",
  "sheet.copy": "Link kopieren",
  "sheet.privacy": "Wer den Link öffnet, sieht dein ganzes Ergebnis. Darin stecken alle deine Antworten, auch zu Beschwerden und Budget. Das Bild enthält davon nichts.",
  "sheet.device": "Neues Handy oder anderer Browser? Öffne dort deinen eigenen Link und mach mit deinem Ergebnis weiter.",
  "sheet.alt": name => `Vorschau: dein Match ${name}`,
  "sheet.failed": "Das Bild konnte nicht erstellt werden. Der Link funktioniert trotzdem.",
  "sheet.cardTitle": name => (name ? `Das Match von ${name}` : "Mein Padel-Match"),
  "sheet.cardQuestion": "Welcher passt zu dir?",
  "sheet.text": (name, score) => `Mein Padel-Match: ${name} (${score}/100). Welcher passt zu dir?`,
  "own.title": "Deine Schläger",
  "own.next": "So geht es weiter",
  "own.open": "Zu deinem Ergebnis",
  "own.retake": "Test neu machen",
  "own.top": score => `Dein Top-Match · ${score}/100`,
  "own.saved": "Gemerkt",
  "own.cheaper": amount => `Gemerkt · ${amount} günstiger`,
  "own.dearer": amount => `Gemerkt · ${amount} teurer`,
  "own.news": n => (n === 1 ? "Ein neuer Schläger seit deinem letzten Besuch" : `${n} neue Schläger seit deinem letzten Besuch`),
  "own.newTop": name => `Dein Top-Match ist jetzt ${name}`,
  "own.newsHint": "Dein Ergebnis ist schon neu berechnet.",
  "own.round": n => (n === 1 ? "Deine Runde: du und ein Mitspieler" : `Deine Runde: du und ${n} Mitspieler`),
  "own.roundEmpty": "Wer passt auf dem Court zu dir?",
  "own.roundHint": "Faire Teams und wer auf welcher Seite spielt",
  "own.testHint": "Schläger getestet? Notiere, wie er war",
  "own.testHintText": "Deine Empfehlung passt sich an"
});

Object.assign(UI.en, {
  "map.title": "Your spot among all rackets",
  "map.desc": n => `Every dot is one of ${n} rackets. The brighter it is, the better it fits you. Tap one.`,
  "map.homeTitle": n => `All ${n} rackets on one court`,
  "map.homeDesc": "Control on the left, power on the right. Rackets at the top forgive a lot, the ones at the bottom demand technique.",
  "map.homeDescTall": "Control at the bottom, power at the top. Rackets on the right forgive a lot, the ones on the left demand technique.",
  "map.power": "more power",
  "map.control": "more control",
  "map.forgive": "forgives more",
  "map.demand": "demands more",
  "map.top": "Top match",
  "map.alt": "Alternatives",
  "map.current": "Your current one",
  "map.rest": "All others",
  "map.previous": "Previous racket",
  "map.next": "Next racket",
  "map.note": "The map shows two qualities. The score also counts weight, balance, core, level and budget.",
  "reveal.rackets": "rackets",
  "reveal.left": "fit you best",
  "tab.label": "Parts of your result",
  "tab.match": "Match",
  "tab.why": "Why",
  "tab.test": "Test",
  "tab.game": "Round",
  "tab.whyNext": "Why this racket?",
  "tab.testNext": "Test before you buy",
  "tab.gameNext": "Your game and your round",
  "tab.whyTitle": "Why this racket?",
  "tab.testTitle": "Test and decide",
  "tab.gameTitle": "Your game, your round",
  "results.modeQuick": "Quick test",
  "results.modePro": "Pro test",
  "results.sharedTitle": name => (name ? `${name}'s match` : "A shared match"),
  "results.sharedDesc": n => `Compared with all ${n} rackets in the finder.`,
  "shared.newText": "And which one fits you? Take the test, then you also see how you two play as a team.",
  "shared.newCta": "Take the test yourself",
  "shared.addText": name => `Add ${name || "this player"} to your round and see how you two play as a team.`,
  "shared.addCta": "Add to my round",
  "shared.inRound": name => `${name || "This player"} is already in your round.`,
  "shared.openRound": "Open round",
  "shared.ownResult": "My result",
  "shared.adopt": "This is my result",
  "shared.adopted": "Done. You can continue here now.",
  "reply.text": name => `Send your result back${name ? ` to ${name}` : ""}, then you share the court over there too.`,
  "reply.cta": "Send it back",
  "reply.dismiss": "Hide this hint",
  "save.add": "Save",
  "save.remove": "Saved",
  "save.added": "Saved. You find it on the home page.",
  "save.removed": "No longer saved",
  "note.title": "Your test diary",
  "note.desc": "Borrow rackets at your club or a shop and note how they feel. Every note counts towards your recommendation.",
  "note.pick": "Which racket did you test?",
  "note.other": "Another model, e.g. Vertex",
  "note.form": "Tested it? Note how it felt",
  "note.edit": "Change your note",
  "note.verdict": "How was it?",
  "note.good": "It fits",
  "note.ok": "So-so",
  "note.bad": "Doesn't fit",
  "note.tags": "What bothered you?",
  "note.save": "Save note",
  "note.delete": "Delete note",
  "note.savedSame": name => `Saved. ${name} stays your top match.`,
  "note.savedNew": name => `Saved. New top match: ${name}`,
  "note.saved": "Note saved",
  "note.deleted": "Note deleted",
  "note.chooseVerdict": "First choose how it was.",
  "note.tested": verdict => `Tested: ${verdict}`,
  "bd.tests": "Your test notes",
  "refine.now": "Your top 3 with these sliders",
  "round.title": "Your round",
  "round.desc": "Padel takes four. Send your link to the group. Everyone who sends theirs back appears on this court, and we suggest fair teams.",
  "round.invite": "Send my link",
  "round.free": "Invite",
  "round.you": "You",
  "round.left": "left",
  "round.right": "right",
  "round.team": n => `Team ${n}`,
  "round.even": "Even teams",
  "round.edge": n => `Team ${n} is a little stronger`,
  "round.clear": n => `Team ${n} is clearly stronger, these four can't get any closer`,
  "round.clearOther": n => `Team ${n} is clearly stronger`,
  "round.shuffle": "Other split",
  "round.openSpots": n => (n === 1 ? "One spot left" : `${n} spots left`),
  "round.sides": "The more attacking player takes the left, because the forehand covers the middle there. For right-handers. Rules of thumb, not measurements.",
  "round.players": "Players",
  "round.name": "Name",
  "round.unnamed": n => `Player ${n}`,
  "round.plays": "plays today",
  "round.view": "Result",
  "round.remove": name => `Remove ${name}`,
  "round.full": "There is only room for four on the court.",
  "round.added": name => `${name} is now in your round`,
  "round.already": "Already in your round",
  "round.updated": name => `Updated the result of ${name}`,
  "round.own": "That is your own link. Send it to your friends.",
  "round.paste": "Paste a friend's link",
  "round.pasteBtn": "Add",
  "round.pasteBad": "That is not a result link from the finder.",
  "round.quick": n => `Partner sitting next to you? ${n} short questions`,
  "round.quickAdd": "Add to the round",
  "pair.mix": (a, b) => (a === "You" ? `You build pressure, ${b} keeps the ball in play. A good mix.` : b === "You" ? `${a} builds pressure, you keep the ball in play. A good mix.` : `${a} builds pressure, ${b} keeps the ball in play. A good mix.`),
  "pair.attack": "Both like to attack. Lots of pressure at the net, but agree on who takes the lobs.",
  "pair.defend": "Both play patiently. Few errors, but one of you should be bolder at the net.",
  "pair.even": "Similar style, easy to coordinate.",
  "pair.gap": name => `Opponents will rather play on ${name === "You" ? "you" : name}.`,
  "sheet.title": "Show your match",
  "sheet.desc": "As a picture for WhatsApp or Instagram, or as a link with the full result.",
  "sheet.name": "Your name (optional)",
  "sheet.image": "Share picture",
  "sheet.download": "Save picture",
  "sheet.link": "Share link",
  "sheet.copy": "Copy link",
  "sheet.privacy": "Anyone who opens the link sees your full result. It holds all your answers, including discomfort and budget. The picture contains none of that.",
  "sheet.device": "New phone or another browser? Open your own link there and continue with your result.",
  "sheet.alt": name => `Preview: your match ${name}`,
  "sheet.failed": "The picture could not be created. The link still works.",
  "sheet.cardTitle": name => (name ? `${name}'s match` : "My padel match"),
  "sheet.cardQuestion": "Which one fits you?",
  "sheet.text": (name, score) => `My padel match: ${name} (${score}/100). Which one fits you?`,
  "own.title": "Your rackets",
  "own.next": "What comes next",
  "own.open": "Go to your result",
  "own.retake": "Retake the test",
  "own.top": score => `Your top match · ${score}/100`,
  "own.saved": "Saved",
  "own.cheaper": amount => `Saved · ${amount} cheaper`,
  "own.dearer": amount => `Saved · ${amount} more`,
  "own.news": n => (n === 1 ? "One new racket since your last visit" : `${n} new rackets since your last visit`),
  "own.newTop": name => `Your top match is now ${name}`,
  "own.newsHint": "Your result is already recalculated.",
  "own.round": n => (n === 1 ? "Your round: you and one player" : `Your round: you and ${n} players`),
  "own.roundEmpty": "Who suits you on court?",
  "own.roundHint": "Fair teams and who plays which side",
  "own.testHint": "Tested a racket? Note how it was",
  "own.testHintText": "Your recommendation adapts"
});

// Names come from links and are untrusted: short, no markup, and escaped wherever they are shown
const cleanName = value => String(value || "").replace(/[<>&"'`\\\u0000-\u001f\u200b-\u200f\u2028-\u202e]/g, "").replace(/\s+/g, " ").trim().slice(0, 16);

function loadArray(key, clean, limit) {
  try {
    const raw = JSON.parse(safeGet(key) || "[]");
    return Array.isArray(raw) ? raw.map(clean).filter(Boolean).slice(0, limit) : [];
  } catch (e) {
    return [];
  }
}

// ---------- Saved and tested rackets ----------

const LIST_KEY = "padelFinderList";
const VERDICTS = ["good", "ok", "bad"];
const TEST_TAGS = ["A", "B", "C", "D", "E", "F", "G"]; // the complaints of the "dislikes" question, without price

function cleanListEntry(entry) {
  const racket = entry && findRacketByName(entry.n);
  if (!racket) return null;
  const verdict = VERDICTS.includes(entry.v) ? entry.v : "";
  if (!entry.s && !verdict) return null;
  return {
    n: racket.name, s: !!entry.s, p: +entry.p > 0 ? +entry.p : 0, v: verdict,
    g: verdict && verdict !== "good" && Array.isArray(entry.g) ? TEST_TAGS.filter(key => entry.g.includes(key)) : []
  };
}

const loadList = () => loadArray(LIST_KEY, cleanListEntry, 60);
const listEntry = name => loadList().find(entry => entry.n === name);
const ownTests = () => loadList().filter(entry => entry.v).map(entry => ({ name: entry.n, v: entry.v, tags: entry.g }));

function updateListEntry(name, changes) {
  const list = loadList();
  const old = list.find(entry => entry.n === name) || { n: name };
  const next = cleanListEntry({ ...old, ...changes });
  safeSet(LIST_KEY, JSON.stringify((next ? [next] : []).concat(list.filter(entry => entry.n !== name))));
  if (!isSharedView) playerTests = ownTests();
}

const BOOKMARK = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 4h11v16L12 15.8 6.5 20z"/></svg>`;

function saveButton(racket) {
  const saved = !!(listEntry(racket.name) || {}).s;
  return `<button type="button" class="save-btn" data-save="${escapeAttr(racket.name)}" aria-pressed="${saved}" aria-label="${escapeAttr(racket.name)}: ${t(saved ? "save.remove" : "save.add")}" onclick="toggleSaved(this.dataset.save)">${BOOKMARK}</button>`;
}

function toggleSaved(name) {
  const saved = !(listEntry(name) || {}).s;
  updateListEntry(name, { s: saved, p: findRacketByName(name).price });
  document.querySelectorAll("[data-save]").forEach(button => {
    if (button.dataset.save !== name) return;
    button.setAttribute("aria-pressed", saved);
    button.setAttribute("aria-label", `${name}: ${t(saved ? "save.remove" : "save.add")}`);
  });
  showToast(t(saved ? "save.added" : "save.removed"));
  renderOwnCorner();
}

// ---------- Test diary ----------

const noteStatus = verdict => t("note.tested")(t("note." + verdict).toLowerCase());

function buildNoteForm(racket) {
  const entry = listEntry(racket.name) || { v: "", g: [] };
  return `<form class="note-form" data-racket="${escapeAttr(racket.name)}" onsubmit="saveNote(event)">
    <fieldset><legend>${t("note.verdict")}</legend>
      <div class="note-verdicts">${VERDICTS.map(v => `<label><input type="radio" name="verdict" value="${v}"${entry.v === v ? " checked" : ""}><span>${t("note." + v)}</span></label>`).join("")}</div>
    </fieldset>
    <fieldset class="note-tags"><legend>${t("note.tags")}</legend>
      <div>${TEST_TAGS.map(key => `<label><input type="checkbox" name="tag" value="${key}"${entry.g.includes(key) ? " checked" : ""}><span>${optionLabel("dislikes", key)}</span></label>`).join("")}</div>
    </fieldset>
    <div class="note-actions">
      <button type="submit" class="secondary">${t("note.save")}</button>
      ${entry.v ? `<button type="button" class="link-btn" onclick="deleteNote(this.closest('form').dataset.racket)">${t("note.delete")}</button>` : ""}
    </div>
  </form>`;
}

function saveNote(event) {
  event.preventDefault();
  const form = event.target, data = new FormData(form);
  if (!data.get("verdict")) { showToast(t("note.chooseVerdict")); return; }
  applyNote(form.dataset.racket, { v: data.get("verdict"), g: data.getAll("tag") }, "note.saved");
}

function deleteNote(name) {
  applyNote(name, { v: "", g: [] }, "note.deleted");
}

function applyNote(name, changes, message) {
  const ownResultShown = lastResults && !isSharedView;
  const before = ownResultShown ? lastResults.topThree[0].name : "";
  updateListEntry(name, changes);
  noteRacket = "";
  if (getElement("racketDialog").open) closeRacket();
  if (ownResultShown) {
    showResults({ keepScroll: true });
    const top = lastResults.topThree[0].name;
    showToast(changes.v ? t(top === before ? "note.savedSame" : "note.savedNew")(top) : t(message));
  } else {
    if (ownProfile && !isSharedView) refreshOwnTop();
    showToast(t(message));
  }
  renderOwnCorner();
}

let noteRacket = ""; // racket whose form is open in the diary

function buildDiary(topThree) {
  const tests = ownTests();
  const rows = tests.map(test => {
    const racket = findRacketByName(test.name);
    const tags = test.tags.map(key => optionLabel("dislikes", key)).join(" · ");
    return `<li><button type="button" class="note-row" data-racket="${escapeAttr(racket.name)}" onclick="openNote(this.dataset.racket)">
      ${racketImageBlock(racket, true)}<span><b>${racket.name}</b><small>${tags || t("shape." + racket.form)}</small></span><em class="verdict-${test.v}">${t("note." + test.v)}</em>
    </button></li>`;
  }).join("");
  const suggestions = topThree.filter(r => !tests.some(test => test.name === r.name));
  return `<section class="analysis diary" id="diarySection">
    <h2 class="analysis-title">${t("note.title")}</h2>
    <p class="hint">${t("note.desc")}</p>
    ${rows ? `<ul class="note-list">${rows}</ul>` : ""}
    <h3>${t("note.pick")}</h3>
    <div class="chip-row note-picks">${suggestions.map(r => `<button type="button" class="chip" data-racket="${escapeAttr(r.name)}" onclick="openNote(this.dataset.racket)">${r.name}</button>`).join("")}</div>
    <input type="text" id="noteSearch" class="text-input" placeholder="${t("note.other")}" aria-label="${t("note.pick")}" autocomplete="off">
    <div id="noteSuggestions" class="suggestions"></div>
    <div id="noteForm"></div>
  </section>`;
}

function mountDiary() {
  const input = getElement("noteSearch");
  if (!input) return;
  input.oninput = () => renderSuggestions(input, getElement("noteSuggestions"), () => {
    const name = input.value;
    input.value = "";
    getElement("noteSuggestions").innerHTML = "";
    openNote(name);
  });
  if (noteRacket) openNote(noteRacket, true);
}

function openNote(name, keepPosition) {
  const racket = findRacketByName(name), box = getElement("noteForm");
  if (!racket || !box) return;
  noteRacket = racket.name;
  box.innerHTML = `<h3>${racket.name}</h3>${buildNoteForm(racket)}`;
  if (!keepPosition) box.scrollIntoView({ block: "nearest", behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

// ---------- Tests and names inside share links ----------

const encodeTests = tests => tests.slice(0, 8).map(test => `${racketCode(test.name)}.${test.v[0]}.${test.tags.join("")}`).join("_");

function decodeTests(text) {
  return String(text || "").split("_").slice(0, 8).map(part => {
    const [code, verdict, tags = ""] = part.split(".");
    const racket = ALL_RACKETS.find(r => racketCode(r.name) === code);
    const v = VERDICTS.find(key => key[0] === verdict);
    return racket && v ? { name: racket.name, v, tags: TEST_TAGS.filter(key => tags.includes(key)) } : null;
  }).filter(Boolean);
}

const NAME_KEY = "padelFinderName";
const ownName = () => cleanName(safeGet(NAME_KEY));

// "2q-B-C&t=...&n=Max" -> { code, tests, name }
function splitShareHash(text) {
  const [code, ...extras] = String(text || "").split("&");
  const extra = key => {
    const part = extras.find(item => item.startsWith(key + "="));
    if (!part) return "";
    try { return decodeURIComponent(part.slice(2)); } catch (e) { return ""; }
  };
  return { code, tests: extra("t"), name: cleanName(extra("n")) };
}

// ---------- The round ----------

const ROUND_KEY = "padelFinderRound";
let sharedPlayer = null; // { n, c, t } of the shared result on screen
let splitIndex = 0;

function cleanPlayer(player) {
  if (!player || typeof player.c !== "string" || player.c.length > 4000 || !/^[\w%+/=.-]+$/.test(player.c)) return null;
  const decoded = decodeShareState(player.c);
  if (!decoded || !Object.keys(sanitizeAnswers(decoded.a)).length) return null;
  return { n: cleanName(player.n), c: player.c, t: encodeTests(decodeTests(player.t)), on: player.on !== false };
}

const loadRound = () => loadArray(ROUND_KEY, cleanPlayer, 11);
const saveRound = players => safeSet(ROUND_KEY, JSON.stringify(players));
const playerName = (player, index) => player.n || t("round.unnamed")(index + 1);

function addToRound(player) {
  const clean = cleanPlayer({ ...player, on: true });
  if (!clean) { showToast(t("round.pasteBad")); return false; }
  if (ownProfile && clean.c === encodeShortState(ownProfile.a, ownProfile.m, ownProfile.r)) { showToast(t("round.own")); return false; }
  const players = loadRound();
  const known = players.findIndex(p => p.c === clean.c);
  if (known >= 0 && players[known].t === clean.t) { showToast(t("round.already")); return true; }
  // The same answers with new test notes, or the same name with a new result, replace the old entry
  const same = known >= 0 ? known : clean.n ? players.findIndex(p => p.n === clean.n) : -1;
  if (same >= 0) players[same] = { ...clean, n: clean.n || players[same].n, on: players[same].on };
  else players.push({ ...clean, on: players.filter(p => p.on).length < 3 });
  saveRound(players);
  splitIndex = 0;
  const index = same >= 0 ? same : players.length - 1;
  showToast(t(same >= 0 ? "round.updated" : "round.added")(playerName(players[index], index)));
  return true;
}

function addPastedPlayer(event) {
  event.preventDefault();
  const input = getElement("roundPaste");
  const match = input.value.match(/#r=([^\s]+)/);
  if (!match) { showToast(t("round.pasteBad")); return; }
  const { code, tests, name } = splitShareHash(match[1]);
  if (addToRound({ n: name, c: code, t: tests })) renderRound();
}

function addPartnerToRound() {
  const input = getElement("partnerName");
  const code = encodeShortState(partnerAnswers, "quick", {});
  if (!addToRound({ n: input ? input.value : "", c: code, t: "" })) return;
  partnerStage = "idle";
  getElement("partnerContent").innerHTML = partnerStartButton();
  renderRound();
}

function changePlayer(index, change) {
  const players = loadRound();
  if (!players[index]) return;
  if (change === "remove") players.splice(index, 1);
  else if (change === "toggle") {
    if (!players[index].on && players.filter(p => p.on).length >= 3) { showToast(t("round.full")); renderRound(); return; }
    players[index].on = !players[index].on;
  } else players[index].n = cleanName(change);
  saveRound(players);
  splitIndex = 0;
  renderRound();
}

// Runs fn as if this player had taken the test on this device
function asPlayer(state, fn) {
  const previous = [answers, refineWeights, playerTests];
  [answers, refineWeights, playerTests] = [state.a, state.r, state.tests];
  try {
    return fn();
  } finally {
    [answers, refineWeights, playerTests] = previous;
  }
}

const playerFacts = new Map();

function factsFor(key, state) {
  const cacheKey = `${LANG}|${key}`;
  if (!playerFacts.has(cacheKey)) {
    playerFacts.set(cacheKey, asPlayer(state, () => {
      const wishes = wishValues();
      return {
        top: computeTopThree()[0],
        level: STAGES[LANG][getProgressStage().index].name,
        // Playing strength from level and clean hits, attack from role and the wish for power
        strength: ({ A: 0, B: 1, C: 2, D: 3, E: 4 }[getAnswer("level")] ?? 1.5) + ({ A: -0.3, B: -0.1, C: 0.1, D: 0.3 }[getAnswer("technique")] || 0),
        attack: ({ A: 0, B: 1, C: 2, D: 3 }[getAnswer("position")] ?? 1) + (wishes.power - wishes.control) * 0.12
      };
    }));
  }
  return playerFacts.get(cacheKey);
}

function courtPlayers() {
  const players = [];
  if (ownProfile) {
    const tests = ownTests();
    players.push({ key: "me", name: ownName() || t("round.you"), me: true, ...factsFor("me" + JSON.stringify([ownProfile, tests]), { ...ownProfile, tests }) });
  }
  loadRound().forEach((player, index) => {
    if (!player.on || players.length >= 4) return;
    players.push({ key: player.c, name: playerName(player, index), ...roundFacts(player) });
  });
  return players;
}

function roundFacts(player) {
  const decoded = decodeShareState(player.c);
  return factsFor(player.c + player.t, { a: sanitizeAnswers(decoded.a), r: sanitizeRefine(decoded.r), tests: decodeTests(player.t) });
}

const teamStrength = team => team.reduce((sum, player) => sum + player.strength, 0);
// Two of a kind works, but a mix of attack and patience is easier to play
const teamFriction = team => (team.length < 2 ? 0 : Math.max(0, 1.2 - Math.abs(team[0].attack - team[1].attack)) * 0.35);

// All three ways to split four players, the fairest first
function teamSplits([a, b, c, d]) {
  return [[[a, b], [c, d]], [[a, c], [b, d]], [[a, d], [b, c]]]
    .map(teams => ({ teams, gap: teamStrength(teams[0]) - teamStrength(teams[1]), cost: Math.abs(teamStrength(teams[0]) - teamStrength(teams[1])) + teamFriction(teams[0]) + teamFriction(teams[1]) }))
    .sort((x, y) => x.cost - y.cost);
}

function pairText([a, b]) {
  const [front, back] = a.attack >= b.attack ? [a, b] : [b, a];
  const [name, other] = [front, back].map(player => escapeAttr(player.me ? t("round.you") : player.name));
  const text = front.attack - back.attack >= 1.2 ? t("pair.mix")(name, other)
    : back.attack >= 1.8 ? t("pair.attack") : front.attack <= 0.6 ? t("pair.defend") : t("pair.even");
  const weaker = a.strength <= b.strength ? a : b;
  const gap = Math.abs(a.strength - b.strength) >= 1.5 ? ` ${t("pair.gap")(weaker.me ? (LANG === "de" ? "dich" : "You") : escapeAttr(weaker.name))}` : "";
  // "Du macht Druck" -> "Du machst Druck"
  return (LANG === "de" ? text.replace(/^Du macht/, "Du machst").replace(", Du hält", ", du hältst") : text) + gap;
}

const ROUND_COURT = `<svg class="round-lines" viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true"><rect x="5" y="5" width="990" height="550" rx="12"/><line x1="150" y1="5" x2="150" y2="555"/><line x1="850" y1="5" x2="850" y2="555"/><line x1="150" y1="280" x2="850" y2="280"/><line x1="500" y1="0" x2="500" y2="560" class="net"/></svg>`;

function buildRoundSection() {
  return `<section class="analysis round" id="roundSection">
    <h2 class="analysis-title">${t("round.title")}</h2>
    <p class="hint">${t("round.desc")}</p>
    <div id="roundBody"></div>
  </section>
  <div class="analysis partner-box" id="partnerSection"><div id="partnerContent">${partnerStartButton()}</div></div>`;
}

const partnerStartButton = () => `<button type="button" class="partner-start" onclick="startPartnerQuiz()"><span>${t("round.quick")(PARTNER_QUESTION_DEFS.length)}</span>${STEP_ICON("M9 6l6 6-6 6")}</button>`;

function renderRound() {
  const body = getElement("roundBody");
  if (!body) return;
  const before = new Map([...body.querySelectorAll("[data-player]")].map(el => [el.dataset.player, el.getBoundingClientRect()]));
  const players = courtPlayers(), saved = loadRound();
  const splits = players.length === 4 ? teamSplits(players) : null;
  const split = splits ? splits[splitIndex % 3] : null;
  const teams = split ? split.teams : [players.slice(0, 2), players.slice(2, 4)];

  // The player who attacks more stands on the left. Team 1 looks to the right, team 2 to the left.
  const spots = teams.map((team, side) => {
    const sorted = [...team].sort((a, b) => b.attack - a.attack);
    return [0, 1].map(i => {
      const player = sorted[i];
      const top = (side === 0) === (i === 0) ? 27 : 73;
      const style = `left:${side === 0 ? 27 : 73}%;top:${top}%`;
      if (!player) return `<button type="button" class="spot is-free" style="${style}" onclick="openShareSheet(true)"><i>${STEP_ICON("M12 5v14M5 12h14")}</i><b>${t("round.free")}</b></button>`;
      return `<div class="spot${player.me ? " is-me" : ""}" style="${style}" data-player="${escapeAttr(player.key)}">
        <button type="button" data-racket="${escapeAttr(player.top.name)}" onclick="openRacket(this.dataset.racket)" aria-label="${escapeAttr(player.name)}: ${escapeAttr(player.top.name)}">${racketImageBlock(player.top)}</button>
        <b>${escapeAttr(player.name)}</b><small>${sorted.length > 1 ? t(i === 0 ? "round.left" : "round.right") : player.level}</small></div>`;
    }).join("");
  }).join("");

  let verdict = `<p class="round-verdict">${t("round.openSpots")(4 - players.length)}</p>`;
  if (split) {
    const stronger = split.gap > 0 ? 1 : 2, gap = Math.abs(split.gap);
    const closest = Math.min(...splits.map(s => Math.abs(s.gap))) >= gap - 0.01;
    verdict = `<p class="round-verdict">${gap <= 0.5 ? t("round.even") : gap <= 1.5 ? t("round.edge")(stronger) : t(closest ? "round.clear" : "round.clearOther")(stronger)}</p>`;
  }
  const texts = teams.filter(team => team.length === 2).map(team => `<li><b>${team.map(p => escapeAttr(p.name)).join(` ${t("and")} `)}</b><span>${pairText(team)}</span></li>`).join("");

  body.innerHTML = `<div class="round-court">${ROUND_COURT}${spots}</div>
    <div class="round-head">${verdict}${split ? `<button type="button" class="secondary" onclick="splitIndex++; renderRound()">${t("round.shuffle")}</button>` : ""}</div>
    ${texts ? `<ul class="round-teams">${texts}</ul><p class="round-note">${t("round.sides")}</p>` : ""}
    ${saved.length ? `<h3>${t("round.players")}</h3><ul class="round-list">${saved.map((player, i) => {
      const facts = roundFacts(player), name = escapeAttr(playerName(player, i));
      return `<li>${racketImageBlock(facts.top, true)}
        <span class="round-who"><input type="text" value="${escapeAttr(player.n)}" placeholder="${name}" maxlength="16" aria-label="${t("round.name")}" onchange="changePlayer(${i}, this.value)"><small>${facts.level} · ${facts.top.name}</small></span>
        <span class="round-tools">${saved.length > 3 ? `<button type="button" class="chip" aria-pressed="${player.on}" onclick="changePlayer(${i}, 'toggle')">${t("round.plays")}</button>` : ""}<button type="button" class="link-btn" onclick="openPlayer(${i})">${t("round.view")}</button><button type="button" class="round-remove" aria-label="${t("round.remove")(name)}" onclick="changePlayer(${i}, 'remove')">${STEP_ICON("M6 6l12 12M18 6L6 18")}</button></span></li>`;
    }).join("")}</ul>` : ""}
    <div class="round-actions">
      <button type="button" class="primary" onclick="openShareSheet(true)">${t("round.invite")}</button>
      <form onsubmit="addPastedPlayer(event)"><input type="text" id="roundPaste" class="text-input" placeholder="${t("round.paste")}" aria-label="${t("round.paste")}" autocomplete="off"><button type="submit" class="secondary">${t("round.pasteBtn")}</button></form>
    </div>`;

  // Players walk to their new spot when the teams change
  if (before.size && !prefersReducedMotion()) body.querySelectorAll("[data-player]").forEach(el => {
    const from = before.get(el.dataset.player), to = el.getBoundingClientRect();
    if (!from || !el.animate || (Math.abs(from.left - to.left) < 2 && Math.abs(from.top - to.top) < 2)) return;
    el.animate([{ transform: `translate(calc(-50% + ${from.left - to.left}px), calc(-50% + ${from.top - to.top}px))` }, { transform: "translate(-50%, -50%)" }], { duration: 520, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
  });
}

// Shows a friend's result like an opened share link. The back button returns to the own result.
function openPlayer(index) {
  const player = loadRound()[index];
  if (!player) return;
  history.pushState({ screen: "results" }, "", `#r=${player.c}${player.t ? `&t=${player.t}` : ""}${player.n ? `&n=${encodeURIComponent(player.n)}` : ""}`);
  tryRestoreSharedResult();
  window.scrollTo(0, 0);
}

// ---------- Banner on a shared result ----------

function buildSharedBanner() {
  const { n: name, c: code } = sharedPlayer;
  const known = loadRound().some(player => player.c === code && player.t === sharedPlayer.t);
  const safe = escapeAttr(name);
  if (!ownProfile) return `<div class="shared-banner"><p>${t("shared.newText")}</p><button type="button" class="primary" onclick="testAfterShared()">${t("shared.newCta")}</button>
    <button type="button" class="secondary" onclick="adoptShared()">${t("shared.adopt")}</button></div>`;
  return `<div class="shared-banner"><p>${t(known ? "shared.inRound" : "shared.addText")(safe)}</p>
    <button type="button" class="primary" onclick="joinRound()">${t(known ? "shared.openRound" : "shared.addCta")}</button>
    <button type="button" class="secondary" onclick="leaveShared('match')">${t("shared.ownResult")}</button></div>`;
}

// The own link opened on another device: continue there with the same answers and notes
function adoptShared() {
  ownProfile = { m: testMode, a: { ...answers }, r: { ...refineWeights }, top: lastResults.topThree[0].name };
  safeSet(LAST_KEY, JSON.stringify(ownProfile));
  if (sharedPlayer.n && !ownName()) safeSet(NAME_KEY, sharedPlayer.n);
  decodeTests(sharedPlayer.t).forEach(test => updateListEntry(test.name, { v: test.v, g: test.tags }));
  leaveShared("match");
  showToast(t("shared.adopted"));
}

// After a friend's link was opened the friend still needs the own one, so the result page reminds of it once
const REPLY_KEY = "padelFinderReply";

function buildReplyBanner() {
  const name = safeGet(REPLY_KEY);
  if (isSharedView || name === null) return "";
  return `<div class="shared-banner" id="replyBanner"><p>${t("reply.text")(escapeAttr(cleanName(name)))}</p>
    <button type="button" class="secondary" onclick="openShareSheet(true)">${t("reply.cta")}</button>
    <button type="button" class="round-remove" onclick="replyDone()" aria-label="${t("reply.dismiss")}">${STEP_ICON("M6 6l12 12M18 6L6 18")}</button></div>`;
}

function replyDone() {
  safeRemove(REPLY_KEY);
  if (getElement("replyBanner")) getElement("replyBanner").remove();
}

function testAfterShared() {
  if (addToRound(sharedPlayer)) safeSet(REPLY_KEY, sharedPlayer.n);
  isSharedView = false;
  playerTests = ownTests();
  history.pushState({ screen: "mode" }, "", location.pathname + location.search);
  showScreen("mode");
  window.scrollTo(0, 0);
}

function joinRound() {
  if (loadRound().some(player => player.c === sharedPlayer.c && player.t === sharedPlayer.t)) leaveShared("game");
  else if (addToRound(sharedPlayer)) {
    safeSet(REPLY_KEY, sharedPlayer.n);
    leaveShared("game");
  }
}

function leaveShared(tab) {
  history.pushState({ screen: "results" }, "", location.pathname + location.search);
  openLastResult(tab);
}

// ---------- Share sheet with picture ----------

let shareImage = null; // { blob, url }

// linkFirst: for the round, where friends need the link and not the picture
function openShareSheet(linkFirst) {
  if (!lastResults) return;
  const dialog = getElement("racketDialog");
  const top = lastResults.topThree[0];
  const imageButton = `<button type="button" class="${linkFirst ? "secondary" : "primary"}" id="shareImageBtn" onclick="shareCard()" disabled>${t(canShareFiles() ? "sheet.image" : "sheet.download")}</button>`;
  const linkButton = `<button type="button" class="${linkFirst ? "primary" : "secondary"}" onclick="shareLink()">${t(navigator.share ? "sheet.link" : "sheet.copy")}</button>`;
  dialog.innerHTML = `<button type="button" class="dialog-close" onclick="closeRacket()" aria-label="${t("detail.close")}">${STEP_ICON("M6 6l12 12M18 6L6 18")}</button>
    <div class="share-sheet">
      <div class="share-preview"><img id="shareImg" alt="${escapeAttr(t("sheet.alt")(top.name))}" hidden></div>
      <div class="share-side">
        <h2 id="racketDialogTitle">${t("sheet.title")}</h2>
        <p class="hint">${t("sheet.desc")}</p>
        ${isSharedView ? "" : `<label class="share-name"><span>${t("sheet.name")}</span><input type="text" id="shareName" class="text-input" maxlength="16" autocomplete="given-name" value="${escapeAttr(ownName())}"></label>`}
        <div class="share-buttons">
          ${linkFirst ? linkButton + imageButton : imageButton + linkButton}
        </div>
        <p class="share-privacy">${t("sheet.privacy")}</p>
        ${isSharedView ? "" : `<p class="share-privacy">${t("sheet.device")}</p>`}
      </div>
    </div>`;
  if (!dialog.open) {
    dialog.showModal();
    history.pushState({ ...(history.state || { screen: "results" }), racket: "share" }, "");
  }
  dialog.scrollTop = 0;
  const input = getElement("shareName");
  let wait;
  if (input) input.oninput = () => {
    safeSet(NAME_KEY, cleanName(input.value));
    clearTimeout(wait);
    wait = setTimeout(() => { renderShareImage(); renderRound(); }, 350);
  };
  renderShareImage();
}

function canShareFiles() {
  try {
    return !!navigator.canShare && navigator.canShare({ files: [new File([""], "x.jpg", { type: "image/jpeg" })] });
  } catch (e) {
    return false;
  }
}

const shareNameNow = () => (isSharedView ? (sharedPlayer || {}).n || "" : ownName());

function loadForCanvas(src) {
  return new Promise(resolve => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
    setTimeout(() => resolve(null), 9000);
  });
}

let shareImageRun = 0;

async function renderShareImage() {
  const run = ++shareImageRun;
  const top = lastResults.topThree[0];
  const type = getPlayerType(lastResults.profile, getProgressStage().index).name;
  try {
    const [photo] = await Promise.all([
      loadForCanvas(thumbnailUrl(top.image, 900)), // its own size, so it never comes from the cache without CORS headers
      document.fonts.load('500 76px "Instrument Sans"'), document.fonts.load('500 40px "Geist Mono"')
    ]);
    const blob = await new Promise(resolve => drawShareCard({ name: shareNameNow(), top, type, photo }).toBlob(resolve, "image/jpeg", 0.92));
    if (run !== shareImageRun || !blob) return;
    if (shareImage) URL.revokeObjectURL(shareImage.url);
    shareImage = { blob, url: URL.createObjectURL(blob) };
    const img = getElement("shareImg");
    if (!img) return;
    img.src = shareImage.url;
    img.hidden = false;
    getElement("shareImageBtn").disabled = false;
  } catch (e) {
    if (run === shareImageRun) showToast(t("sheet.failed"));
  }
}

// 4:5 picture in the look of the site: racket on the light court tile, facts on near-black
function drawShareCard({ name, top, type, photo }) {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const c = canvas.getContext("2d");
  const sans = (weight, size) => `${weight} ${size}px "Instrument Sans", system-ui, sans-serif`;
  c.fillStyle = "#0a0a0b";
  c.fillRect(0, 0, 1080, 1350);

  // Tile with court lines
  const tile = [56, 56, 968, 776];
  c.save();
  c.beginPath();
  c.roundRect(...tile, 40);
  c.clip();
  const light = c.createRadialGradient(500, 360, 40, 540, 460, 720);
  light.addColorStop(0, "#f6f5f0");
  light.addColorStop(1, "#d9d8cc");
  c.fillStyle = light;
  c.fillRect(...tile);
  c.strokeStyle = "rgba(20, 23, 10, 0.09)";
  c.lineWidth = 4;
  c.strokeRect(112, 112, 856, 664);
  c.beginPath();
  [[240, 112, 240, 776], [840, 112, 840, 776], [540, 112, 540, 776], [240, 444, 840, 444]].forEach(([x1, y1, x2, y2]) => { c.moveTo(x1, y1); c.lineTo(x2, y2); });
  c.stroke();
  if (photo) {
    const scale = Math.min(900 / photo.width, 736 / photo.height);
    const [w, h] = [photo.width * scale, photo.height * scale];
    c.globalCompositeOperation = "multiply";
    c.drawImage(photo, 540 - w / 2, 444 - h / 2, w, h);
  }
  c.restore();

  // Score
  c.fillStyle = "#0a0a0b";
  c.beginPath();
  c.arc(888, 192, 92, 0, 7);
  c.fill();
  c.lineWidth = 12;
  c.strokeStyle = "rgba(237, 237, 237, 0.14)";
  c.beginPath();
  c.arc(888, 192, 72, 0, 7);
  c.stroke();
  c.strokeStyle = "#d7f229";
  c.beginPath();
  c.arc(888, 192, 72, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * top.score / 100);
  c.stroke();
  c.fillStyle = "#ededed";
  c.textAlign = "center";
  c.font = '500 52px "Geist Mono", monospace';
  c.fillText(top.score, 888, 211);

  // Text, the racket name on up to two lines
  c.textAlign = "left";
  c.fillStyle = "#a1a1a6";
  c.font = sans(400, 36);
  c.fillText(t("sheet.cardTitle")(name), 56, 910);
  c.fillStyle = "#ededed";
  if ("letterSpacing" in c) c.letterSpacing = "-2px";
  let size = 84, lines;
  do {
    size -= 4;
    c.font = sans(500, size);
    lines = top.name.split(" ").reduce((all, word) => {
      const longer = `${all[all.length - 1]} ${word}`.trim();
      if (c.measureText(longer).width <= 968) all[all.length - 1] = longer; else all.push(word);
      return all;
    }, [""]);
  } while (lines.length > 2 && size > 48);
  lines.forEach((line, i) => c.fillText(line, 56, 910 + (size + 10) * (i + 1)));
  if ("letterSpacing" in c) c.letterSpacing = "0px";
  const below = 910 + (size + 10) * lines.length + 62;
  c.fillStyle = "#a1a1a6";
  c.font = sans(400, 34);
  c.fillText(`${type} · ${t("shape." + top.form)} · ${formatNumber(top.weight)} g`, 56, below);

  // Foot
  c.fillStyle = "rgba(237, 237, 237, 0.12)";
  c.fillRect(56, 1184, 968, 2);
  c.fillStyle = "#d7f229";
  c.beginPath();
  c.arc(66, 1231, 10, 0, 7);
  c.fill();
  c.fillStyle = "#ededed";
  c.font = sans(500, 34);
  c.fillText(t("sheet.cardQuestion"), 92, 1243);
  c.fillStyle = "#a1a1a6";
  c.font = '400 31px "Geist Mono", monospace';
  c.fillText("gusown.github.io/padel-racket-finder-v2-mini", 56, 1292);
  return canvas;
}

async function shareCard() {
  if (!shareImage) return;
  const file = new File([shareImage.blob], "padel-match.jpg", { type: "image/jpeg" });
  if (canShareFiles()) {
    const top = lastResults.topThree[0];
    try {
      await navigator.share({ files: [file], text: `${t("sheet.text")(top.name, top.score)} ${location.href.split("#")[0]}` });
      return;
    } catch (e) {
      if (e && e.name === "AbortError") return;
    }
  }
  const link = document.createElement("a");
  link.href = shareImage.url;
  link.download = "padel-match.jpg";
  link.click();
}

async function shareLink() {
  const top = lastResults.topThree[0];
  if (navigator.share) {
    try {
      await navigator.share({ title: t("share.native"), text: t("sheet.text")(top.name, top.score), url: buildShareUrl() });
      if (!isSharedView) replyDone();
      return;
    } catch (e) {
      if (e && e.name === "AbortError") return;
    }
  }
  const copied = await copyToClipboard(buildShareUrl());
  if (copied && !isSharedView) replyDone();
  showToast(copied ? t("share.copiedLink") : t("share.copyFailed"));
}

// ---------- Home page for returning players ----------

const SEEN_KEY = "padelFinderSeen";
let homeNews = null; // { count, top } since the last visit, worked out once per page load

function refreshOwnTop() {
  const top = withOwnProfile(computeTopThree)[0].name;
  const changed = top !== ownProfile.top;
  ownProfile.top = top;
  safeSet(LAST_KEY, JSON.stringify(ownProfile));
  return changed;
}

function checkNews() {
  const codes = RACKETS.map(r => racketCode(r.name));
  const seen = safeGet(SEEN_KEY);
  homeNews = { count: 0, top: "" };
  if (ownProfile) {
    if (seen) homeNews.count = codes.filter(code => !seen.split(",").includes(code)).length;
    if (refreshOwnTop()) homeNews.top = ownProfile.top;
  }
  safeSet(SEEN_KEY, codes.join(","));
}

function ownCard(racket, status) {
  return `<button type="button" class="mini-card" data-racket="${escapeAttr(racket.name)}" onclick="openRacket(this.dataset.racket)">
    ${racketImageBlock(racket, true)}<b>${racket.name}</b><small>${status}</small></button>`;
}

function renderOwnCorner() {
  const box = getElement("homeOwn");
  if (!box) return;
  const list = loadList();
  const top = ownProfile && findRacketByName(ownProfile.top);
  if (!top && !list.length) { box.innerHTML = ""; return; }
  const cards = [];
  // The top match is already the large picture above
  list.filter(entry => !top || entry.n !== top.name).slice(0, 8).forEach(entry => {
    const racket = findRacketByName(entry.n);
    const change = entry.p ? Math.round(racket.price - entry.p) : 0;
    const status = entry.v ? noteStatus(entry.v)
      : change < 0 ? t("own.cheaper")(formatEuro(-change, { decimals: 0 })) : change > 0 ? t("own.dearer")(formatEuro(change, { decimals: 0 })) : t("own.saved");
    cards.push(ownCard(racket, status));
  });
  const row = (icon, title, text, action) => `<button type="button" class="own-row" onclick="${action}">${icon}<span><b>${title}</b><small>${text}</small></span>${STEP_ICON("M9 6l6 6-6 6")}</button>`;
  const rows = [];
  if (homeNews && (homeNews.count || homeNews.top)) {
    rows.push(row(`<i class="own-dot"></i>`, homeNews.top ? t("own.newTop")(homeNews.top) : t("own.news")(homeNews.count), homeNews.top && homeNews.count ? t("own.news")(homeNews.count) : t("own.newsHint"), "openLastResult()"));
  }
  if (top) {
    const players = loadRound().length;
    rows.push(row(TAB_ICONS.game, players ? t("own.round")(players) : t("own.roundEmpty"), t("own.roundHint"), "openLastResult('game')"));
    rows.push(row(TAB_ICONS.test, t("own.testHint"), t("own.testHintText"), "openLastResult('test')"));
  }
  if (top && deferredInstallPrompt) rows.push(row(TAB_ICONS.match, t("pwa.installTitle"), t("pwa.installDesc"), "installApp()"));
  box.innerHTML = `<h2 class="section-title">${t(cards.length ? "own.title" : "own.next")}</h2>
    ${cards.length ? `<div class="mini-grid">${cards.join("")}</div>` : ""}${rows.length ? `<div class="own-rows">${rows.join("")}</div>` : ""}`;
}

// The map on the home page is built when it comes near the screen
let homeMapObserver = null;

function renderHomeMap() {
  const box = getElement("homeMap");
  if (!box) return;
  box.innerHTML = `<h2 class="section-title">${t("map.homeTitle")(RACKETS.length)}</h2><p class="hint">${t(narrowScreen.matches ? "map.homeDescTall" : "map.homeDesc")}</p><div class="map-host"></div>`;
  if (homeMapObserver) homeMapObserver.disconnect();
  homeMapObserver = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    homeMapObserver.disconnect();
    mountCourtMap(box.querySelector(".map-host"));
  }, { rootMargin: "300px" });
  homeMapObserver.observe(box);
}
