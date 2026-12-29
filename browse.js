// Browse & compare mode — lets you explore all rackets without doing the quiz.
// Relies on globals defined in app.js (RACKETS, t, getElement, formatEuro, openRacket, …).

const EMPTY_FILTERS = { search: "", shape: "", brand: "", level: "", season: "", maxPrice: "" };
const PRICE_STEPS = [80, 100, 130, 150, 180, 220, 300];
const PAGE_SIZE = 24;

let browseFilters = { ...EMPTY_FILTERS, sort: "newest" };
let browseLimit = PAGE_SIZE;
let compareVisible = false;
let compareSelection = [];
let browseOpenedFromResults = false;
let browseReturnScroll = 0;

// options: { fromHistory, showCompare, filters }
function openBrowse(options = {}) {
  if (!options.fromHistory || getElement("browseSection").classList.contains("hidden")) {
    browseOpenedFromResults = !getElement("results").classList.contains("hidden");
    if (browseOpenedFromResults) browseReturnScroll = window.scrollY;
  }
  showScreen("browse");
  if (!options.fromHistory) pushScreen("browse");
  if (options.filters) browseFilters = { ...EMPTY_FILTERS, sort: "newest", ...options.filters };
  else if (ownProfile && browseFilters.sort === "newest") browseFilters.sort = "personal";
  if (!ownProfile && browseFilters.sort === "personal") browseFilters.sort = "newest";
  browseLimit = PAGE_SIZE;
  compareVisible = !!options.showCompare;
  window.scrollTo(0, 0);
  renderBrowseControls();
  renderBrowseGrid();
  renderCompareView();
  // On a phone the filters fill the first screen, so go straight to the comparison that was asked for
  if (options.showCompare && matchMedia("(max-width: 650px)").matches) {
    window.scrollTo(0, getElement("browseCompareView").getBoundingClientRect().top + window.scrollY - 16);
  }
}

function closeBrowse(options = {}) {
  // The on-page back button goes through history too, so the browser back button stays in sync.
  if (!options.fromHistory && history.state && history.state.screen === "browse") {
    history.back();
    return;
  }
  const toResults = browseOpenedFromResults && lastResults;
  showScreen(toResults ? "results" : "hero");
  if (toResults && resultsNeedRerender) {
    resultsNeedRerender = false;
    showResults({ keepScroll: true });
  }
  window.scrollTo(0, toResults ? browseReturnScroll : 0);
}

function showCompare() {
  compareVisible = true;
  renderCompareView();
  renderCompareBar();
  getElement("browseCompareView").scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
}

function fillSelect(id, value, label, options) {
  const select = getElement(id);
  select.innerHTML = options.map(([key, text]) => `<option value="${key}">${text}</option>`).join("");
  select.value = value;
  select.setAttribute("aria-label", label);
  return select;
}

function renderBrowseControls() {
  const brands = [...new Set(RACKETS.map(r => r.brand))].sort((a, b) => a.localeCompare(b));
  const seasons = [...new Set(RACKETS.map(r => r.season))].filter(year => year >= NEWEST_SEASON - 1).sort((a, b) => b - a);

  const bind = (select, key) => {
    select.onchange = e => { browseFilters[key] = e.target.value; browseLimit = PAGE_SIZE; renderBrowseGrid(); };
  };
  bind(fillSelect("browseShape", browseFilters.shape, t("browse.filterShape"),
    [["", t("browse.allShapes")]].concat(["Round", "Teardrop", "Diamond"].map(s => [s, t("shape." + s)]))), "shape");
  bind(fillSelect("browseBrand", browseFilters.brand, t("browse.filterBrand"),
    [["", t("browse.allBrands")]].concat(brands.map(b => [b, b]))), "brand");
  bind(fillSelect("browseLevel", browseFilters.level, t("browse.filterLevel"),
    [["", t("browse.allLevels")]].concat(["Beginner", "Intermediate", "Advanced"].map(l => [l, t("level." + l)]))), "level");
  bind(fillSelect("browseSeason", browseFilters.season, t("browse.filterSeason"),
    [["", t("browse.allSeasons")]].concat(seasons.map(year => [String(year), t("browse.season")(year)]), [["older", t("browse.olderSeasons")]])), "season");
  bind(fillSelect("browsePrice", browseFilters.maxPrice, t("browse.filterPrice"),
    [["", t("browse.allPrices")]].concat(PRICE_STEPS.map(price => [String(price), t("browse.maxPrice")(formatEuro(price, { decimals: 0 }))]))), "maxPrice");
  bind(fillSelect("browseSort", browseFilters.sort, t("browse.sortBy"),
    (ownProfile ? [["personal", t("browse.yourScore")]] : []).concat([
      ["newest", t("browse.sortNewest")],
      ["priceAsc", t("browse.sortPriceAsc")],
      ["priceDesc", t("browse.sortPriceDesc")],
      ["control", t("browse.sortControl")],
      ["power", t("browse.sortPower")],
      ["comfort", t("browse.sortComfort")],
      ["forgiveness", t("browse.sortForgiveness")]
    ])), "sort");

  getElement("browseSection").querySelector(".browse-back").textContent =
    browseOpenedFromResults ? t("results.backToResults") : t("browse.back");

  const search = getElement("browseSearch");
  search.value = browseFilters.search;
  search.placeholder = t("browse.searchPlaceholder");
  search.setAttribute("aria-label", t("browse.searchPlaceholder"));
  search.oninput = e => { browseFilters.search = e.target.value; browseLimit = PAGE_SIZE; renderBrowseGrid(); };
}

function resetBrowseFilters() {
  browseFilters = { ...EMPTY_FILTERS, sort: browseFilters.sort };
  browseLimit = PAGE_SIZE;
  renderBrowseControls();
  renderBrowseGrid();
}

function showMoreRackets() {
  const firstNew = browseLimit;
  browseLimit += PAGE_SIZE;
  renderBrowseGrid();
  const next = getElement("browseGrid").querySelectorAll(".tile-button")[firstNew];
  if (next) next.focus({ preventScroll: true });
}

function getFilteredRackets() {
  const { shape, brand, level, season, maxPrice, sort, search } = browseFilters;
  // Unrounded, so the order matches the result page even when two rackets show the same score
  const fit = new Map(sort !== "personal" ? [] : withOwnProfile(() => {
    const context = scoringContext();
    return RACKETS.map(r => [r, calculateRawScore(r, context) + personalBonus(r)]);
  }));
  const byRating = stat => (a, b) => b[stat] - a[stat] || a.price - b.price;
  const sorters = {
    personal: (a, b) => fit.get(b) - fit.get(a) || a.price - b.price,
    newest: (a, b) => b.season - a.season || b.price - a.price,
    control: byRating("control"),
    power: byRating("power"),
    comfort: byRating("comfort"),
    forgiveness: byRating("forgiveness"),
    priceAsc: (a, b) => a.price - b.price,
    priceDesc: (a, b) => b.price - a.price
  };
  return searchRackets(RACKETS, search)
    .filter(r =>
      (!shape || r.form === shape) &&
      (!brand || r.brand === brand) &&
      (!level || r.level === level) &&
      (!season || (season === "older" ? r.season < NEWEST_SEASON - 1 : r.season === +season)) &&
      (!maxPrice || r.price <= +maxPrice)
    )
    .sort(sorters[sort] || sorters.newest);
}

function browseCard(racket) {
  const selected = compareSelection.includes(racket.name);
  const full = compareSelection.length >= 3 && !selected;
  const label = selected ? t("browse.compareRemove") : (full ? t("browse.compareFull") : t("browse.compareAdd"));
  const name = escapeAttr(racket.name);
  const scoreBadge = ownProfile
    ? `<div class="browse-score" title="${t("browse.yourScoreHint")}">${t("browse.yourScore")}: <b>${personalScoreFor(racket)}/100</b></div>`
    : "";
  return `<article class="browse-card">
    <button type="button" class="tile-button" data-racket="${name}" onclick="openRacket(this.dataset.racket)">
      ${racketImageBlock(racket, true)}
      <h3>${racket.name}</h3>
    </button>${saveButton(racket)}
    <div class="browse-card-body">
      <div class="browse-card-meta">${t("shape." + racket.form)} · ${t("level." + racket.level)}</div>
      <div class="browse-price">${formatEuro(racket.price)}</div>
      ${scoreBadge}
      <button class="secondary browse-toggle${selected ? " selected" : ""}"${full ? " disabled" : ""} aria-pressed="${selected}" data-name="${name}" onclick="toggleCompare(this.dataset.name)">${label}</button>
    </div>
  </article>`;
}

function buildCompareTable(rackets) {
  const scoreRows = [
    [t("stat.control"), r => r.control],
    [t("stat.power"), r => r.power],
    [t("stat.forgiveness"), r => r.forgiveness],
    [t("stat.comfort"), r => r.comfort],
    [t("stat.maneuver"), r => r.maneuver],
    [t("stat.effect"), r => r.effect]
  ];
  let html = `<div class="compare-table-wrap"><table class="compare-table"><thead><tr><th></th>`;
  html += rackets.map(r => `<th>${r.name}</th>`).join("");
  html += `</tr></thead><tbody>`;
  scoreRows.forEach(([label, getter]) => {
    const values = rackets.map(getter);
    const best = Math.max(...values);
    html += `<tr><td class="compare-row-label">${label}</td>`;
    html += values.map(v => `<td class="${v === best ? "compare-best" : ""}">${v}/10</td>`).join("");
    html += `</tr>`;
  });
  const prices = rackets.map(r => r.price);
  const bestPrice = Math.min(...prices);
  html += `<tr><td class="compare-row-label">${t("card.priceLabel")}</td>`;
  html += prices.map(p => `<td class="${p === bestPrice ? "compare-best" : ""}">${formatEuro(p)}</td>`).join("");
  html += `</tr>`;
  const textRows = [
    [t("stat.weight"), r => `${formatNumber(r.weight)} g`],
    [t("detail.shape"), r => t("shape." + r.form)],
    [t("detail.balance"), r => t("balance." + r.balance)],
    [t("detail.core"), r => t("feel." + r.feel)],
    [t("detail.level"), r => t("level." + r.level).replace("Fortgeschritten", "Fortge\u00adschritten")] // break point for phones
  ];
  textRows.forEach(([label, getter]) => {
    html += `<tr><td class="compare-row-label">${label}</td>${rackets.map(r => `<td>${getter(r)}</td>`).join("")}</tr>`;
  });
  if (ownProfile) {
    const scores = rackets.map(r => personalScoreFor(r));
    const bestScore = Math.max(...scores);
    html += `<tr class="compare-personal-row"><td class="compare-row-label">${t("browse.yourScore")}</td>`;
    html += scores.map(s => `<td class="${s === bestScore ? "compare-best" : ""}">${s}/100</td>`).join("");
    html += `</tr>`;
  }
  html += `</tbody></table></div>`;
  return html;
}

function renderBrowseGrid() {
  const list = getFilteredRackets();
  const filtered = Object.keys(EMPTY_FILTERS).some(key => browseFilters[key]);
  const reset = filtered ? `<button class="link-btn" onclick="resetBrowseFilters()">${t("browse.reset")}</button>` : "";
  const rest = list.length - browseLimit;
  getElement("browseGrid").innerHTML = `<div class="browse-count"><span>${list.length ? t("browse.resultsCount")(list.length) : t("browse.noResults")}</span>${reset}</div>`
    + `<div class="browse-cards">${list.slice(0, browseLimit).map(browseCard).join("")}</div>`
    + (rest > 0 ? `<button class="secondary browse-more" onclick="showMoreRackets()">${t("browse.more")(rest)}</button>` : "");
  renderCompareBar();
}

function toggleCompare(name) {
  if (compareSelection.includes(name)) {
    compareSelection = compareSelection.filter(n => n !== name);
    if (compareSelection.length < 2) compareVisible = false;
  } else if (compareSelection.length < 3) {
    compareSelection.push(name);
  }
  renderBrowseGrid();
  renderCompareView();
  const toggle = [...document.querySelectorAll(".browse-toggle")].find(button => button.dataset.name === name);
  if (toggle) toggle.focus({ preventScroll: true });
}

function clearCompare() {
  compareSelection = [];
  compareVisible = false;
  renderBrowseGrid();
  renderCompareView();
}

function renderCompareBar() {
  const bar = getElement("browseCompareBar");
  if (!compareSelection.length) {
    bar.classList.add("hidden");
    bar.innerHTML = "";
    return;
  }
  bar.classList.remove("hidden");
  bar.classList.toggle("resting", compareVisible);
  const jump = compareSelection.length >= 2 && !compareVisible
    ? `<button class="primary" onclick="showCompare()">${t("browse.compareJump")}</button>`
    : "";
  bar.innerHTML = `<span>${t("browse.compareBarText")(compareSelection.length)}</span><div class="compare-bar-actions">${jump}<button class="secondary" onclick="clearCompare()">${t("browse.compareClear")}</button></div>`;
}

const COMPARE_RADAR_CLASSES = ["radar-user", "radar-partner", "radar-racket"];
const COMPARE_LEGEND_CLASSES = ["legend-user", "legend-partner", "legend-racket"];

function browseCompareCard(racket) {
  return `<div class="compare-pick">
    <button type="button" class="tile-button" data-racket="${escapeAttr(racket.name)}" onclick="openRacket(this.dataset.racket)">${racketImageBlock(racket)}<h3>${racket.name}</h3></button>
    <a class="buy" href="${racket.url}" target="_blank" rel="noopener">${t("card.buy")}</a>
  </div>`;
}

function renderCompareView() {
  const view = getElement("browseCompareView");
  if (!compareVisible || compareSelection.length < 2) {
    view.innerHTML = "";
    return;
  }
  const rackets = compareSelection.map(name => RACKETS.find(r => r.name === name)).filter(Boolean);
  const radar = buildRadarSVG(rackets.map((r, i) => ({ values: racketRadarValues(r), cssClass: COMPARE_RADAR_CLASSES[i] })));

  let html = `<section class="analysis anim-in"><h2 class="analysis-title">${t("browse.compareTitle")}</h2>`;
  html += `<div class="compare-picks">${rackets.map(browseCompareCard).join("")}</div>`;
  html += `<div class="radar-wrap">${radar}</div>`;
  html += `<div class="radar-legend">${rackets.map((r, i) => `<span><i class="legend-dot ${COMPARE_LEGEND_CLASSES[i]}"></i>${r.name}</span>`).join("")}</div>`;
  html += buildCompareTable(rackets);
  html += `</section>`;
  view.innerHTML = html;
  animateFillsAndScores(view);
}

function renderBrowseIfActive() {
  if (!getElement("browseSection").classList.contains("hidden")) {
    renderBrowseControls();
    renderBrowseGrid();
    renderCompareView();
  }
}
