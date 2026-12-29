// The court map: every racket in the finder is one dot on a padel court.
// Along the court: more control or more power. Across: how much a racket forgives or demands.
// The brighter a dot, the better it fits the player. Relies on globals from app.js.

const COURT_SIZE = { wide: [1000, 500], tall: [600, 820] };
const narrowScreen = matchMedia("(max-width: 650px)");
const courtKind = () => (narrowScreen.matches ? "tall" : "wide");

const courtPoints = {}; // racket name -> [x, y], per kind

// Half real distance, half rank, so that dense areas open up without losing the order
function spreadOver(valueOf) {
  const values = RACKETS.map(valueOf).sort((a, b) => a - b);
  const low = values[0], range = values[values.length - 1] - low;
  return racket => {
    const value = valueOf(racket);
    const rank = (values.indexOf(value) + values.lastIndexOf(value)) / 2 / (values.length - 1);
    return ((value - low) / range + rank) / 2;
  };
}

function courtLayout(kind) {
  if (courtPoints[kind]) return courtPoints[kind];
  const [width, height] = COURT_SIZE[kind];
  const along = spreadOver(r => r.fit.power - r.fit.control);
  const across = spreadOver(r => r.fit.comfort + r.fit.forgiveness);
  const pad = 40;
  const dots = RACKETS.map(r => {
    const [a, c] = [along(r), across(r)];
    const x = pad + (kind === "wide" ? a : c) * (width - pad * 2);
    const y = pad + (1 - (kind === "wide" ? c : a)) * (height - pad * 2);
    return { name: r.name, x, y };
  });
  // Push overlapping dots apart. Neighbours are looked up in a grid, so this stays quick on phones.
  const gap = kind === "wide" ? 25 : 29;
  for (let round = 0; round < 40; round++) {
    const grid = new Map();
    dots.forEach(dot => {
      const key = `${Math.floor(dot.x / gap)},${Math.floor(dot.y / gap)}`;
      grid.set(key, (grid.get(key) || []).concat(dot));
    });
    dots.forEach((dot, i) => {
      const [gx, gy] = [Math.floor(dot.x / gap), Math.floor(dot.y / gap)];
      for (let nx = gx - 1; nx <= gx + 1; nx++) for (let ny = gy - 1; ny <= gy + 1; ny++) {
        (grid.get(`${nx},${ny}`) || []).forEach(other => {
          if (other === dot) return;
          let dx = dot.x - other.x, dy = dot.y - other.y;
          if (!dx && !dy) { dx = Math.cos(i); dy = Math.sin(i); }
          const distance = Math.hypot(dx, dy);
          if (distance >= gap) return;
          const push = (gap - distance) / 4 / distance;
          dot.x += dx * push; dot.y += dy * push;
          other.x -= dx * push; other.y -= dy * push;
        });
      }
      dot.x = Math.max(pad, Math.min(width - pad, dot.x));
      dot.y = Math.max(pad, Math.min(height - pad, dot.y));
    });
  }
  courtPoints[kind] = new Map(dots.map(dot => [dot.name, [Math.round(dot.x * 10) / 10, Math.round(dot.y * 10) / 10]]));
  return courtPoints[kind];
}

// Real proportions of the markings: net in the middle, service lines 3 m from the back walls
function courtMarkings(kind) {
  const [width, height] = COURT_SIZE[kind];
  const line = (x1, y1, x2, y2, cls = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"${cls && ` class="${cls}"`}/>`;
  const lines = kind === "wide"
    ? line(width * 0.15, 6, width * 0.15, height - 6) + line(width * 0.85, 6, width * 0.85, height - 6)
      + line(width * 0.15, height / 2, width * 0.85, height / 2) + line(width / 2, 0, width / 2, height, "net")
    : line(6, height * 0.15, width - 6, height * 0.15) + line(6, height * 0.85, width - 6, height * 0.85)
      + line(width / 2, height * 0.15, width / 2, height * 0.85) + line(0, height / 2, width, height / 2, "net");
  return `<g class="map-lines"><rect x="6" y="6" width="${width - 12}" height="${height - 12}" rx="10"/>${lines}</g>`;
}

// ranked: rackets from best to worst for this player, or null for the neutral map on the home page
function courtSvg(kind, ranked, current) {
  const [width, height] = COURT_SIZE[kind];
  const points = courtLayout(kind);
  const radius = kind === "wide" ? 8.5 : 10;
  const top = ranked ? lastResults.topThree.map(r => r.name) : [];
  // Drawn from worst to best, so the good ones lie on top
  const dots = (ranked || RACKETS).map((racket, i) => {
    const place = top.indexOf(racket.name);
    const share = 1 - i / (RACKETS.length - 1);
    const opacity = place >= 0 ? 1 : ranked ? 0.13 + 0.62 * share ** 2.4 : 0.42;
    const cls = place === 0 ? "map-dot is-top" : place > 0 ? "map-dot is-alt" : "map-dot";
    const [x, y] = points.get(racket.name);
    return `<circle class="${cls}" cx="${x}" cy="${y}" r="${place === 0 ? radius * 1.7 : place > 0 ? radius * 1.35 : radius}" style="--o:${opacity.toFixed(2)};--i:${i}"/>`;
  }).reverse().join("");
  const own = current && points.get(current.name);
  return `<svg class="map-svg" viewBox="0 0 ${width} ${height}" aria-hidden="true">
    ${courtMarkings(kind)}${dots}
    ${own ? `<circle class="map-current" cx="${own[0]}" cy="${own[1]}" r="${radius * 1.5}"/>` : ""}
    <circle class="map-ring" r="${radius * 2.5}"/>
  </svg>`;
}

const STEP_ICON = d => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

const mountedMaps = new Set();
narrowScreen.addEventListener("change", () => mountedMaps.forEach(mount => mount()));

// host: element to fill. personal: use the ranking of the shown result instead of the neutral map
function mountCourtMap(host, { personal } = {}) {
  let selected = 0;

  function mount() {
    if (!host.isConnected) { mountedMaps.delete(mount); return; }
    const kind = courtKind();
    const points = courtLayout(kind);
    const [width, height] = COURT_SIZE[kind];
    const current = personal ? RACKETS.find(r => r.name === getAnswer("currentRacket")) : null;
    const ranked = personal ? rankForMap() : null;
    const list = ranked || RACKETS;

    host.innerHTML = `<div class="map-court ${kind}">
        ${courtSvg(kind, ranked, current)}
        <span class="map-label at-power">${t("map.power")}</span><span class="map-label at-control">${t("map.control")}</span>
        <span class="map-label at-forgive">${t("map.forgive")}</span><span class="map-label at-demand">${t("map.demand")}</span>
      </div>
      ${personal ? `<div class="map-legend"><span><i class="legend-dot legend-user"></i>${t("map.top")}</span><span><i class="legend-dot map-key-alt"></i>${t("map.alt")}</span>${current ? `<span><i class="legend-dot map-key-current"></i>${t("map.current")}</span>` : ""}<span><i class="legend-dot map-key-rest"></i>${t("map.rest")}</span></div>` : ""}
      <div class="map-info"></div>`;

    const svg = host.querySelector("svg"), ring = host.querySelector(".map-ring"), info = host.querySelector(".map-info");

    function select(index, focusStep) {
      selected = (index + list.length) % list.length;
      const racket = list[selected];
      const [x, y] = points.get(racket.name);
      ring.style.transform = `translate(${x}px, ${y}px)`;
      const facts = personal
        ? [t("card.rank")(selected + 1), `${racket.score}/100`, formatEuro(racket.price)]
        : [t("shape." + racket.form), `${formatNumber(racket.weight)} g`, formatEuro(racket.price)];
      info.innerHTML = `<button type="button" class="map-pick" data-racket="${escapeAttr(racket.name)}" onclick="openRacket(this.dataset.racket)">
          ${racketImageBlock(racket)}<span><b>${racket.name}</b><small>${facts.join(" · ")}</small></span>
        </button>
        <div class="map-steps">
          <button type="button" data-step="-1" aria-label="${t("map.previous")}">${STEP_ICON("M15 6l-6 6 6 6")}</button>
          <button type="button" data-step="1" aria-label="${t("map.next")}">${STEP_ICON("M9 6l6 6-6 6")}</button>
        </div>`;
      info.querySelectorAll("[data-step]").forEach(button => {
        button.onclick = () => select(selected + +button.dataset.step, button.dataset.step);
        if (button.dataset.step === focusStep) button.focus({ preventScroll: true });
      });
    }

    function nearest(event) {
      const box = svg.getBoundingClientRect();
      const x = (event.clientX - box.left) / box.width * width, y = (event.clientY - box.top) / box.height * height;
      let best = -1, distance = kind === "wide" ? 40 : 60;
      list.forEach((racket, i) => {
        const [px, py] = points.get(racket.name);
        const d = Math.hypot(px - x, py - y);
        if (d < distance) { distance = d; best = i; }
      });
      return best;
    }

    svg.addEventListener("pointermove", event => {
      if (event.pointerType !== "mouse") return;
      const index = nearest(event);
      svg.style.cursor = index < 0 ? "" : "pointer";
      if (index >= 0 && index !== selected) select(index);
    });
    // A tap picks the dot, with a mouse the dot under the pointer is already picked and a click opens it
    let pointer = "";
    svg.addEventListener("pointerdown", event => { pointer = event.pointerType; });
    svg.addEventListener("click", event => {
      const index = nearest(event);
      if (index < 0) return;
      if (pointer === "mouse") openRacket(list[index].name);
      else select(index);
    });

    if (!personal && !selected) selected = Math.max(0, list.findIndex(r => heroFeatureRacket && r.name === heroFeatureRacket.name));
    select(Math.min(selected, list.length - 1));
  }

  mountedMaps.add(mount);
  mount();
}

// Best first. Starts with the three picks, because they may skip a near-duplicate or a third racket of one brand
function rankForMap() {
  const top = lastResults.topThree;
  const current = RACKETS.find(r => r.name === getAnswer("currentRacket"));
  const rest = rankForPlayer().filter(r => !top.some(pick => pick.name === r.name));
  return top.concat(rest, current ? { ...current, score: currentScoreFor(current) } : []);
}

// --- Reveal: after the last question the dots of all rackets go out, worst fit first, until three
// are left. The best one then grows into the photo of the top match. A tap skips it. ---

function playReveal(showResult) {
  if (prefersReducedMotion() || document.hidden) { showResult(); return; }
  const overlay = document.createElement("div");
  overlay.className = "reveal";
  overlay.innerHTML = `<p class="reveal-count"><b>${RACKETS.length}</b> <span>${t("reveal.rackets")}</span></p><div class="reveal-court"></div>`;
  document.body.appendChild(overlay);
  let finished = false;
  const timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  function finish() {
    if (finished) return;
    finished = true;
    timers.forEach(clearTimeout);
    const dot = overlay.querySelector(".is-top"), tile = document.querySelector("#resultsBody .top-pick .court-tile");
    if (dot && tile && tile.animate) {
      const from = dot.getBoundingClientRect(), to = tile.getBoundingClientRect();
      const scale = Math.max(0.03, from.width / to.width);
      const dx = from.left + from.width / 2 - to.left - to.width / 2, dy = from.top + from.height / 2 - to.top - to.height / 2;
      tile.style.zIndex = 201;
      tile.animate([
        { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, borderRadius: "50%" },
        { transform: "none", borderRadius: "12px" }
      ], { duration: 760, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }).onfinish = () => { tile.style.zIndex = ""; };
    }
    animateFillsAndScores(getElement("resultsBody"));
    overlay.classList.add("done");
    setTimeout(() => overlay.remove(), 420);
  }

  overlay.addEventListener("click", finish);
  // The result is built underneath first, so the heavy work is over before anything moves
  later(() => {
    showResult();
    window.scrollTo(0, 0);
    overlay.querySelector(".reveal-court").innerHTML = courtSvg(courtKind(), rankForMap(), null);
    const count = overlay.querySelector("b"), label = overlay.querySelector("span");
    later(() => overlay.classList.add("sorting"), 420);
    const steps = 22, duration = 1050;
    for (let i = 1; i <= steps; i++) {
      later(() => { count.textContent = Math.max(3, Math.round(RACKETS.length * (1 - i / steps))); }, 420 + duration * i / steps);
    }
    later(() => { label.textContent = t("reveal.left"); overlay.classList.add("picked"); }, 1540);
    later(finish, 2250);
  }, 40);
}
