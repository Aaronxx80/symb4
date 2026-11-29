/* ============================================================
   EDIT YOUR CONTENT HERE
   ------------------------------------------------------------
   BEATS     Copied from traktrain.com/inquiries.symba (Nov 2026).
             url    the beat's Traktrain page (where people buy it)
             audio  optional tagged MP3 preview, e.g. "audio/sweep.mp3".
                    With it, the beat plays right here on the site.
                    Without it, clicking the beat opens Traktrain.
             bpm, key   optional, shown when filled in
             cover      optional artwork image; otherwise a cover is
                        generated in the site's colors
   RELEASES  Copied from soundcloud.com/symb4. They play through
             the official SoundCloud player.
             tracks: [title, credits, SoundCloud link]
   ============================================================ */

const SITE = {
  name: "SYMB4",
  email: "inquiries.symba@gmail.com", // booking email: the contact form sends here (leave "" to show social links instead)
  socials: {
    SoundCloud: "https://soundcloud.com/symb4",
    Traktrain: "https://traktrain.com/inquiries.symba",
    Instagram: "https://www.instagram.com/_symb4_/",
    X: "https://twitter.com/_SYMB4_",
  },
};

const LICENSES = [
  { name: "MP3 Lease", price: 30, note: "Sold on Traktrain", featured: true,
    features: ["MP3 file of the beat", "Checkout handled by Traktrain", "Offers accepted"],
    cta: { label: "Browse beats", href: "#beats" } },
  { name: "Exclusive & Custom", price: null, note: "By inquiry",
    features: ["Exclusive rights, negotiated per beat", "Custom production from scratch", "Deal directly with SYMB4"],
    cta: { label: "Get in touch", href: "#contact" } },
];

const BEATS = [
  { id: "1323818", title: "sweep",      tags: ["rylo rodriguez", "veeze", "lucki", "zaytoven"],           price: 30, url: "https://traktrain.com/t/1323818", audio: "" },
  { id: "1323817", title: "UP",         tags: ["untiljapan", "swapa", "gunna", "the weekend"],            price: 30, url: "https://traktrain.com/t/1323817", audio: "" },
  { id: "1323814", title: "soliciting", tags: ["yeat", "ken carson"],                                     price: 30, url: "https://traktrain.com/t/1323814", audio: "" },
  { id: "1323812", title: "Brand",      tags: ["chief keef", "akachi", "rylo rodriguez", "lil baby", "ian"], price: 30, url: "https://traktrain.com/t/1323812", audio: "" },
  { id: "1323808", title: "Vacation",   tags: ["untiljapan type beat"],                                   price: 30, url: "https://traktrain.com/t/1323808", audio: "" },
  { id: "1323806", title: "Broadcast",  tags: ["swapa", "drake"],                                         price: 30, url: "https://traktrain.com/t/1323806", audio: "" },
  { id: "1323804", title: "LIfE",       tags: ["life", "the kid laroi", "rich the kid"],                  price: 30, url: "https://traktrain.com/t/1323804", audio: "" },
  { id: "1323802", title: "start sum",  tags: ["bigxthaplug", "migos", "gunna"],                          price: 30, url: "https://traktrain.com/t/1323802", audio: "" },
  { id: "1323800", title: "Crushed",    tags: ["ian", "chief keef", "veeze", "rylo rodriguez"],           price: 30, url: "https://traktrain.com/t/1323800", audio: "" },
];

const RELEASES = [
  { id: "vantage", title: "Vantage", type: "EP", year: 2025, date: "12 Feb 2025", featured: true,
    credits: "Production by EMI, RVLPHEE, dantespromise × Torenomade and SYMB4 · feat. Stew",
    cover: "https://i1.sndcdn.com/artworks-5BcDzG242pXEGWsy-bMtXnQ-t500x500.jpg",
    hires: "https://i1.sndcdn.com/artworks-5BcDzG242pXEGWsy-bMtXnQ-original.png",
    url: "https://soundcloud.com/symb4/sets/vantage",
    tracks: [
      ["Inside", "feat. Stew · prod. EMI", "https://soundcloud.com/symb4/inside-feat-stew-prod-emi"],
      ["Pass Through", "prod. dantespromise × Torenomade", "https://soundcloud.com/symb4/pass-through-prod"],
      ["Flawless", "prod. EMI", "https://soundcloud.com/symb4/flawless-prod-emi"],
      ["Paid", "prod. RVLPHEE", "https://soundcloud.com/symb4/paid-prod-rvlphee"],
      ["Before I Leave", "prod. EMI", "https://soundcloud.com/symb4/before-i-leave-prod-emi"],
      ["Pray Again", "prod. EMI", "https://soundcloud.com/symb4/pray-again-prod-emi"],
      ["Stick With It", "prod. SYMB4", "https://soundcloud.com/symb4/stick-with-it-prod-symb4"],
    ] },
  { id: "style", title: "STYLE", type: "Single", year: 2024,
    cover: "https://i1.sndcdn.com/artworks-ElFLlqpR6oEd4p1e-LKcoNA-t500x500.jpg",
    hires: "https://i1.sndcdn.com/artworks-ElFLlqpR6oEd4p1e-LKcoNA-original.jpg",
    url: "https://soundcloud.com/symb4/style" },
  { id: "caliber", title: "Caliber", type: "Single", year: 2023, credits: "prod. Quirze",
    cover: "https://i1.sndcdn.com/artworks-6iqtcGRTBTy2KncB-BqzvBw-t500x500.jpg",
    hires: "https://i1.sndcdn.com/artworks-6iqtcGRTBTy2KncB-BqzvBw-original.jpg",
    url: "https://soundcloud.com/symb4/caliber-prodquirze" },
  { id: "limits", title: "LIMITS", type: "Single", year: 2023, credits: "prod. Tjriverss × Promise",
    cover: "https://i1.sndcdn.com/artworks-gHTNkSzqNaoGunAO-r6pSnw-t500x500.jpg",
    hires: "https://i1.sndcdn.com/artworks-gHTNkSzqNaoGunAO-r6pSnw-original.jpg",
    url: "https://soundcloud.com/symb4/limits-prodtjriverss-x-promise" },
  { id: "switching-ideas", title: "Switching Ideas", type: "Single", year: 2022,
    cover: "https://i1.sndcdn.com/artworks-0wyrQja105ZweeVT-WDIjnQ-t500x500.jpg",
    hires: "https://i1.sndcdn.com/artworks-0wyrQja105ZweeVT-WDIjnQ-original.jpg",
    url: "https://soundcloud.com/symb4/switching-ideas" },
  { id: "living-in-reality", title: "LIVING IN REALITY", type: "EP", year: 2022, date: "21 Jul 2022",
    credits: "Production by Abalonegray, MikeFrost and 777toreno · feat. Vagex",
    cover: "https://i1.sndcdn.com/artworks-yaJIvDknnIzjDxIn-gEkf1A-t500x500.jpg",
    hires: "https://i1.sndcdn.com/artworks-yaJIvDknnIzjDxIn-gEkf1A-original.jpg",
    url: "https://soundcloud.com/symb4/sets/living-in-reality",
    tracks: [
      ["Jealous", "prod. Abalonegray", "https://soundcloud.com/symb4/jealous-prod-abalonegray"],
      ["Vip Section", "", "https://soundcloud.com/symb4/vip-section"],
      ["Through The Night", "prod. MikeFrost", "https://soundcloud.com/symb4/through-the-night-prod"],
      ["Fixture", "", "https://soundcloud.com/symb4/fixture"],
      ["Reminded – Interlude", "", "https://soundcloud.com/symb4/reminded-interlude"],
      ["Blurry Vision", "prod. 777toreno", "https://soundcloud.com/symb4/blurry-vision-prod-777toreno"],
      ["Lost In Time", "", "https://soundcloud.com/symb4/lost-in-time"],
      ["Chose to let go", "prod. MikeFrost", "https://soundcloud.com/symb4/chose-to-let-go-prod-mikefrost"],
      ["Rozzay", "", "https://soundcloud.com/symb4/rozzay"],
      ["Us Together", "", "https://soundcloud.com/symb4/us-together"],
      ["Figure It Out", "feat. Vagex", "https://soundcloud.com/symb4/figure-it-out-ft-vagex-1"],
    ] },
  { id: "lies", title: "LIES", type: "Single", year: 2020,
    cover: "https://i1.sndcdn.com/artworks-zEhBlBIRolGNyn3S-TkNoOw-t500x500.jpg",
    hires: "https://i1.sndcdn.com/artworks-zEhBlBIRolGNyn3S-TkNoOw-original.jpg",
    url: "https://soundcloud.com/symb4/lies-symb4" },
  { id: "find-me", title: "Find Me", type: "Single", year: 2020,
    cover: "https://i1.sndcdn.com/artworks-d1nCEXYK3AcP2eyd-cq8jkQ-t500x500.jpg",
    hires: "https://i1.sndcdn.com/artworks-d1nCEXYK3AcP2eyd-cq8jkQ-original.jpg",
    url: "https://soundcloud.com/symb4/symb4-find-me" },
  { id: "mags", title: "Mags", type: "Single", year: 2020,
    cover: "https://i1.sndcdn.com/artworks-Ry51AkYL82T2t7fn-B76YiA-t500x500.jpg",
    hires: "https://i1.sndcdn.com/artworks-Ry51AkYL82T2t7fn-B76YiA-original.jpg",
    url: "https://soundcloud.com/symb4/symb4-mags" },
  { id: "you-should", title: "You Should", type: "Single", year: 2020,
    cover: "https://i1.sndcdn.com/artworks-dEgJEtgiWBGRL5aP-wDukUw-t500x500.jpg",
    hires: "https://i1.sndcdn.com/artworks-dEgJEtgiWBGRL5aP-wDukUw-original.jpg",
    url: "https://soundcloud.com/symb4/symb4-you-should" },
  { id: "knew-this", title: "KNEW THIS", type: "Single", year: 2020,
    cover: "https://i1.sndcdn.com/artworks-7F7cai47C9yyMhZy-BqtNGw-t500x500.jpg",
    hires: "https://i1.sndcdn.com/artworks-7F7cai47C9yyMhZy-BqtNGw-original.jpg",
    url: "https://soundcloud.com/symb4/symb4-knew-this" },
];

/* ============================================================
   APP — you shouldn't need to edit below this line
   ============================================================ */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = (s) => { s = Math.max(0, Math.floor(s || 0)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
const money = (n) => (n == null ? "Inquire" : `$${n}`);
const prices = BEATS.map((b) => b.price).filter((p) => p != null);
const minPrice = prices.length ? Math.min(...prices) : null;
const cleanTag = (t) => t.replace(/\s+type beat$/i, "");
const openTab = (url) => window.open(url, "_blank", "noopener");

function seeded(str) {
  let h = 2166136261;
  for (const c of String(str)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
}

// generated cover palettes (used when an item has no cover image)
const PALETTES = [
  ["#8a6a2c", "#2a1f0f", "#0b0907"], ["#6b2c3a", "#24131a", "#0e0a0c"], ["#2e3a44", "#121619", "#08090b"],
  ["#7a5232", "#2a1c12", "#0e0b09"], ["#3e3a5c", "#16141f", "#09080c"], ["#a0582a", "#3a1d0f", "#0f0a07"],
  ["#2c4a52", "#10191c", "#07090a"], ["#5a3f3a", "#1f1614", "#0c0a09"], ["#6e5a2e", "#251e10", "#0d0c08"],
];
const paletteFor = (item) => item.colors || PALETTES[Math.floor(seeded(item.id)() * PALETTES.length)];

const ICON = {
  play: '<svg class="i-play" viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z"/></svg>',
  pause: '<svg class="i-pause" viewBox="0 0 24 24"><path d="M7 4h3.5v16H7zM13.5 4H17v16h-3.5z"/></svg>',
  out: '<svg class="i-out" viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg>',
};

function coverHTML(item, cls = "", { title = false, overlay = "" } = {}) {
  const [c1, c2, c3] = paletteFor(item);
  const img = item.cover ? `background-image:url('${esc(item.cover)}');` : "";
  return `<div class="cover ${cls} ${item.cover ? "has-img" : ""}" style="--c1:${c1};--c2:${c2};--c3:${c3};${img}">
    ${title && !item.cover ? `<span class="cover-mark">${esc(SITE.name)}</span><span class="cover-title">${esc(item.title)}</span>` : ""}
    ${overlay ? `<span class="play-overlay">${overlay}</span>` : ""}
  </div>`;
}

/* ---------------- Site name, stats, socials, marquee ---------------- */
$$("[data-site-name]").forEach((el) => (el.innerHTML = `${esc(SITE.name)}<sup>©</sup>`));
$$("[data-site-name-plain]").forEach((el) => (el.textContent = SITE.name));
$("#socials").innerHTML = Object.entries(SITE.socials).map(([k, v]) => `<a href="${esc(v)}" target="_blank" rel="noopener">${esc(k)}</a>`).join("");
$("#year").textContent = new Date().getFullYear();
$("#statBeats").textContent = BEATS.length;
$("#statReleases").textContent = RELEASES.length;
$("#statFrom").textContent = minPrice != null ? `$${minPrice}` : "—";


/* ============================================================
   BEAT PLAYER — plays a beat's own preview file (audio field)
   ============================================================ */
const playerEl = $("#player");
const spin = { beat: false, music: false };
const setSpin = () => {}; // (the old spinning ring reacted to playback; the reel doesn't need to)

const Player = {
  queue: [], index: -1, item: null, audio: new Audio(),
  get playing() { return !!this.item && !this.audio.paused; },
  load(queue, index) {
    this.queue = queue; this.index = index; this.item = queue[index];
    this.audio.src = this.item.audio;
    UI.onLoad(this.item);
    this.play();
  },
  play() {
    if (!this.item) return;
    Music.pause();
    this.audio.play().catch(() => toast("Couldn’t play that preview. Check the audio path in app.js"));
  },
  pause() { this.audio.pause(); },
  toggle() { this.audio.paused ? this.play() : this.pause(); },
  step(d) { if (this.queue.length) this.load(this.queue, (this.index + d + this.queue.length) % this.queue.length); },
  seek(frac) { if (this.audio.duration) this.audio.currentTime = frac * this.audio.duration; },
};
["play", "pause"].forEach((ev) => Player.audio.addEventListener(ev, () => UI.onState()));
Player.audio.addEventListener("ended", () => Player.step(1));
Player.audio.addEventListener("loadedmetadata", () => UI.tick());

const UI = {
  onLoad(item) {
    playerEl.classList.add("show");
    document.body.style.setProperty("--player-h", `${playerEl.offsetHeight + 24}px`);
    $("#pCover").outerHTML = coverHTML(item, "cover-sm").replace('class="cover', 'id="pCover" class="cover');
    $("#pTitle").textContent = item.title;
    $("#pSub").textContent = [item.bpm && `${item.bpm} BPM`, item.key].filter(Boolean).join(" · ") || `Beat · ${money(item.price)}`;
    markBeat();
  },
  onState() {
    playerEl.classList.toggle("is-playing", Player.playing);
    spin.beat = Player.playing; setSpin();
    markBeat();
  },
  tick() {
    const t = Player.audio.currentTime || 0, d = Player.audio.duration || 0, frac = d ? Math.min(1, t / d) : 0;
    $("#pFill").style.width = `${frac * 100}%`;
    $("#pCur").textContent = fmt(t); $("#pDur").textContent = fmt(d);
    const wave = Player.item && $(`.beat[data-id="${Player.item.id}"] .wave`);
    if (wave) { const bars = wave.children, on = Math.round(frac * bars.length); for (let i = 0; i < bars.length; i++) bars[i].classList.toggle("on", i < on); }
  },
};
function markBeat() {
  $$(".beat").forEach((el) => {
    const cur = !!Player.item && el.dataset.id === Player.item.id;
    el.classList.toggle("current", cur);
    el.classList.toggle("is-playing", cur && Player.playing);
  });
}

/* ---------------- Beats list ---------------- */
const state = { q: "", sort: "new" };
let visibleBeats = BEATS.slice();
if (BEATS.some((b) => b.bpm)) $("#sort").insertAdjacentHTML("beforeend", '<option value="bpm-asc">BPM ↑</option><option value="bpm-desc">BPM ↓</option>');

function waveHTML(id) {
  const r = seeded(id); let h = "";
  for (let i = 0; i < 56; i++) {
    const env = 0.35 + 0.65 * Math.sin((i / 56) * Math.PI) ** 0.6;
    h += `<i style="height:${Math.round((0.18 + r() * 0.82) * env * 100)}%"></i>`;
  }
  return `<div class="wave" aria-hidden="true">${h}</div>`;
}


function renderBeats() {
  const q = state.q.trim().toLowerCase();
  visibleBeats = BEATS.filter((b) =>
    !q || [b.title, ...(b.tags || []), b.key].join(" ").toLowerCase().includes(q));
  if (state.sort === "az") visibleBeats.sort((a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: "base" }));
  if (state.sort === "bpm-asc") visibleBeats.sort((a, b) => (a.bpm || 999) - (b.bpm || 999));
  if (state.sort === "bpm-desc") visibleBeats.sort((a, b) => (b.bpm || 0) - (a.bpm || 0));

  $("#beatList").innerHTML = visibleBeats.map((b, i) => {
    return `
    <div class="beat ${b.audio ? "playable" : ""}" data-id="${esc(b.id)}" title="${b.audio ? "Play preview" : "Listen on Traktrain"}">
      <span class="beat-num"><span class="beat-num-txt">${String(i + 1).padStart(2, "0")}</span><span class="eq"><span></span><span></span><span></span></span></span>
      ${coverHTML(b, "", { overlay: b.audio ? ICON.play + ICON.pause : ICON.out })}
      <div class="beat-title">
        <strong>${esc(b.title)}</strong>
        <div class="beat-tags">${(b.tags || []).slice(0, 4).map((t) => `<span class="tag">${esc(cleanTag(t))}</span>`).join("")}</div>
      </div>
      ${waveHTML(b.id)}
      <span class="beat-price"><small>${b.price == null ? "" : "MP3 lease"}</small>${money(b.price)}</span>
      <a class="btn btn-ghost btn-sm" href="${esc(b.url)}" target="_blank" rel="noopener" data-buy>Buy</a>
    </div>`;
  }).join("");
  $("#emptyState").hidden = visibleBeats.length > 0;
  markBeat();
}

$("#beatList").addEventListener("click", (e) => {
  if (e.target.closest("[data-buy]")) return; // the Buy link opens Traktrain itself
  const row = e.target.closest(".beat"); if (!row) return;
  const beat = BEATS.find((b) => b.id === row.dataset.id);
  if (!beat.audio) return openTab(beat.url);
  if (Player.item?.id === beat.id) return Player.toggle();
  const queue = visibleBeats.filter((b) => b.audio);
  Player.load(queue, queue.indexOf(beat));
});
$("#search").addEventListener("input", (e) => { state.q = e.target.value; renderBeats(); });
$("#sort").addEventListener("change", (e) => { state.sort = e.target.value; renderBeats(); });

// scroll to a beat's row and light it up (used by the hero ring and spotlight card)
function jumpToBeat(beat) {
  if (state.q) { state.q = ""; $("#search").value = ""; renderBeats(); }
  const row = $(`.beat[data-id="${beat.id}"]`); if (!row) return;
  row.scrollIntoView({ behavior: "smooth", block: "center" });
  row.classList.remove("flash"); void row.offsetWidth; row.classList.add("flash");
}

$("#pPlay").addEventListener("click", () => Player.toggle());
$("#pNext").addEventListener("click", () => Player.step(1));
$("#pPrev").addEventListener("click", () => (Player.audio.currentTime > 3 ? Player.seek(0) : Player.step(-1)));
$("#pVol").addEventListener("input", (e) => { Player.audio.volume = +e.target.value; });
$("#pBar").addEventListener("click", (e) => { const r = e.currentTarget.getBoundingClientRect(); Player.seek((e.clientX - r.left) / r.width); UI.tick(); });
$("#pBuy").addEventListener("click", () => Player.item && openTab(Player.item.url));

/* ---------------- Licensing ---------------- */
$("#tiers").innerHTML = LICENSES.map((l) => `
  <div class="tier reveal ${l.featured ? "highlight" : ""}">
    <h3>${esc(l.name)}</h3>
    <div class="tier-price">${l.price == null ? "Inquire" : `<sup>$</sup>${l.price}`}</div>
    <div class="tier-note">${esc(l.note)}</div>
    <ul>${l.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
    <a href="${esc(l.cta.href)}" class="btn ${l.featured ? "btn-gold" : "btn-ghost"}">${esc(l.cta.label)}</a>
  </div>`).join("");

/* ============================================================
   MUSIC — official SoundCloud player, driven by the tracklist
   ============================================================ */
const Music = {
  widget: null, ready: false, playing: false, pending: null,
  pause() { if (this.widget && this.playing) this.widget.pause(); },
  run(fn) { if (this.ready) fn(this.widget); else this.pending = fn; },
};
let currentRelease = RELEASES.find((r) => r.featured) || RELEASES[0];
const tracksOf = (r) => r.tracks || [[r.title, r.credits || "", r.url]];
const scSrc = (url) => "https://w.soundcloud.com/player/?url=" + encodeURIComponent(url) +
  "&color=%231d1b17&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=true";

function renderFeatured() {
  const r = currentRelease, tracks = tracksOf(r);
  const info = [r.tracks && `${tracks.length} tracks`, r.date && `Released ${r.date}`].filter(Boolean).join(" · ");
  $("#featured").innerHTML = `
    ${coverHTML(r, "", { title: true })}
    <div>
      <span class="featured-type">${esc(r.type)} · ${r.year}</span>
      <h3>${esc(r.title)}</h3>
      ${info ? `<p class="featured-info">${esc(info)}</p>` : ""}
      ${r.credits ? `<p class="featured-desc">${esc(r.credits)}</p>` : ""}
      <div class="featured-actions">
        <button class="btn btn-gold" data-play-release>Play</button>
        <a class="btn btn-ghost btn-sm" href="${esc(r.url)}" target="_blank" rel="noopener">Open in SoundCloud ↗</a>
      </div>
      ${tracks.length > 1 ? `<ol class="tracklist">${tracks.map(([t, c, u], i) => `
        <li><a class="track" href="${esc(u)}" target="_blank" rel="noopener" data-i="${i}">
          <span class="track-n"><span class="track-n-txt">${String(i + 1).padStart(2, "0")}</span><span class="eq"><span></span><span></span><span></span></span></span>
          <span class="track-title">${esc(t)}</span><span class="track-credit">${esc(c)}</span>
        </a></li>`).join("")}</ol>` : ""}
      <div class="sc-embed"><iframe title="${esc(r.title)} on SoundCloud" allow="autoplay" src="${scSrc(r.url)}"></iframe></div>
    </div>`;
  $$(".release").forEach((el) => el.classList.toggle("active", el.dataset.id === r.id));
  bindWidget();
}

function bindWidget() {
  Object.assign(Music, { widget: null, ready: false, playing: false, pending: null });
  spin.music = false; setSpin();
  const iframe = $("#featured iframe");
  if (!window.SC || !iframe) return; // SoundCloud API blocked: the links still work
  const w = (Music.widget = SC.Widget(iframe)), E = SC.Widget.Events;
  w.bind(E.READY, () => { Music.ready = true; if (Music.pending) { Music.pending(w); Music.pending = null; } });
  const playBtn = $("#featured [data-play-release]");
  w.bind(E.PLAY, () => {
    Music.playing = true; spin.music = true; setSpin(); playBtn.textContent = "Pause";
    if (Player.playing) Player.pause();
    w.getCurrentSoundIndex((i) => markTrack(i));
  });
  const stopped = () => { Music.playing = false; spin.music = false; setSpin(); markTrack(null); playBtn.textContent = "Play"; };
  w.bind(E.PAUSE, stopped);
  w.bind(E.FINISH, stopped);
}

function markTrack(i) {
  $$("#featured .track").forEach((el) => {
    if (i === null) return el.classList.remove("is-playing");
    const on = +el.dataset.i === i;
    el.classList.toggle("current", on);
    el.classList.toggle("is-playing", on);
  });
}

$("#featured").addEventListener("click", (e) => {
  const play = e.target.closest("[data-play-release]"), track = e.target.closest(".track");
  if (!play && !track) return;
  if (!Music.widget) { if (play) openTab(currentRelease.url); return; } // fall back to SoundCloud links
  e.preventDefault();
  if (play) return Music.run((w) => w.toggle());
  const i = +track.dataset.i;
  Music.run((w) => { w.skip(i); w.play(); });
});

$("#releaseGrid").innerHTML = RELEASES.map((r) => `
  <div class="release reveal" data-id="${esc(r.id)}" role="button" tabindex="0" aria-label="Show ${esc(r.title)}">
    ${coverHTML(r, "", { title: true })}
    <div class="release-meta"><strong>${esc(r.title)}</strong><span>${esc(r.type)} · ${r.year}</span></div>
  </div>`).join("");
function showRelease(el) {
  currentRelease = RELEASES.find((r) => r.id === el.dataset.id);
  renderFeatured();
  $("#featured").scrollIntoView({ behavior: "smooth", block: "start" });
}
$("#releaseGrid").addEventListener("click", (e) => { const el = e.target.closest(".release"); if (el) showRelease(el); });
$("#releaseGrid").addEventListener("keydown", (e) => { const el = e.target.closest(".release"); if (el && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); showRelease(el); } });
if (SITE.socials.SoundCloud) $("#moreMusic").innerHTML = `<a class="btn btn-ghost" href="${esc(SITE.socials.SoundCloud)}" target="_blank" rel="noopener">All music on SoundCloud ↗</a>`;

/* ---------------- Contact ---------------- */
const form = $("#contactForm");
if (SITE.email) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const body = `${form.message.value}\n\n— ${form.name.value} (${form.email.value})`;
    location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`${form.topic.value} — ${form.name.value}`)}&body=${encodeURIComponent(body)}`;
  });
  // the form opens the visitor's email app; the plain address is the fallback for people without one
  form.insertAdjacentHTML("afterend", `<p class="contact-direct">Or email <a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a> directly.</p>`);
} else {
  // no email yet: show direct links instead of a form that can't send
  form.outerHTML = `<div class="contact-links reveal">${Object.entries(SITE.socials)
    .map(([k, v]) => `<a class="btn btn-ghost" href="${esc(v)}" target="_blank" rel="noopener">${esc(k)} ↗</a>`).join("")}</div>`;
}

/* ============================================================
   HERO REEL — release artwork, rebuilt in vertical strips on
   every change (like the CUUB reference). Hover pauses it.
   ============================================================ */
const Reel = {
  el: $("#reel"), i: 0, N: 10, DUR: 6000, swap: null,
  reduce: matchMedia("(prefers-reduced-motion: reduce)").matches,
  items: RELEASES.filter((r) => r.hires || r.cover),
  img(r) { return r.hires || r.cover; },
  init() {
    if (!this.items.length) return;
    this.items.forEach((r) => { new Image().src = this.img(r); }); // preload so changes are instant
    $(".reel-strips", this.el).innerHTML = Array.from({ length: this.N }, (_, i) =>
      `<span><i style="--i:${i};--n:${this.N};--from:${i % 2 ? "100%" : "-100%"}"></i></span>`).join("");
    $("#reelProgress").addEventListener("animationend", () => this.go(1));
    $("#reelPrev").addEventListener("click", (e) => { e.stopPropagation(); this.go(-1); });
    $("#reelNext").addEventListener("click", (e) => { e.stopPropagation(); this.go(1); });
    this.el.addEventListener("click", (e) => { if (!e.target.closest(".reel-nav")) this.open(); });
    this.show(0, true);
  },
  go(d) { this.show((this.i + d + this.items.length) % this.items.length); },
  show(i, first) {
    this.i = i;
    const r = this.items[i], url = `url('${esc(this.img(r))}')`;
    const art = $(".reel-art", this.el), strips = $$(".reel-strips i", this.el);
    $(".reel-bg", this.el).style.backgroundImage = url;
    if (first || this.reduce) {
      art.style.backgroundImage = url;
    } else {
      strips.forEach((s) => { s.style.backgroundImage = url; s.style.animation = "none"; void s.offsetWidth; s.style.animation = ""; });
      clearTimeout(this.swap);
      this.swap = setTimeout(() => { art.style.backgroundImage = url; }, 900 + this.N * 55);
    }
    $("#reelCount").textContent = String(i + 1).padStart(2, "0");
    $("#reelTitle").textContent = r.title;
    $("#reelMeta").textContent = `${r.type} · ${r.year}`;
    $("#reelOpen").setAttribute("aria-label", `Open ${r.title} (${r.type}, ${r.year})`);
    const bar = $("#reelProgress");
    bar.style.animation = "none"; void bar.offsetWidth;
    bar.style.animation = this.reduce ? "none" : `reelbar ${this.DUR}ms linear forwards`;
  },
  open() {
    currentRelease = this.items[this.i]; renderFeatured();
    $("#featured").scrollIntoView({ behavior: "smooth", block: "start" });
  },
};

// glass "latest release" bar under the hero (RELEASES is newest-first)
const latest = RELEASES[0], drop = $("#dropCard");
drop.innerHTML = `
  <span class="drop-thumb">${coverHTML(latest, "cover-drop")}<span class="drop-badge" aria-hidden="true">${ICON.play}</span></span>
  <span class="drop-title">Latest · ${esc(latest.title)} ’${String(latest.year).slice(-2)}${ICON.out}</span>
  <span class="drop-spec">${esc(latest.type)}<br>by ${esc(SITE.name)}<br>${latest.tracks ? `${latest.tracks.length} tracks` : latest.year}</span>
  <span class="drop-arrow" aria-hidden="true">${ICON.out}</span>`;
drop.setAttribute("aria-label", `Latest release: ${latest.title}`);

// hero spotlight card: one beat at a time; "Next beat" cycles through the catalogue
let spotIndex = 0;
const spotCard = $("#spotCard");
function renderSpot() {
  const b = BEATS[spotIndex]; if (!b) return;
  const [c1, c2, c3] = paletteFor(b);
  spotCard.style.setProperty("--c1", c1); spotCard.style.setProperty("--c2", c2); spotCard.style.setProperty("--c3", c3);
  spotCard.innerHTML = `<span class="spot-kicker">Beat · ${money(b.price)}</span>
    <span><strong class="spot-title">${esc(b.title)}</strong><span class="spot-genre">Prod. ${esc(SITE.name)}</span></span>
    <span class="spot-btn" aria-hidden="true">${ICON.out}</span>`;
  spotCard.setAttribute("aria-label", `${b.title}, ${money(b.price)} beat: show it in the catalogue`);
  $("#spotCount").textContent = `${String(spotIndex + 1).padStart(2, "0")} / ${String(BEATS.length).padStart(2, "0")}`;
}
spotCard.addEventListener("click", (e) => { e.preventDefault(); jumpToBeat(BEATS[spotIndex]); });
$("#spotNext").addEventListener("click", () => {
  spotIndex = (spotIndex + 1) % BEATS.length;
  spotCard.classList.remove("swap"); void spotCard.offsetWidth; spotCard.classList.add("swap");
  renderSpot();
});
renderSpot();
drop.addEventListener("click", (e) => {
  e.preventDefault(); currentRelease = latest; renderFeatured();
  $("#featured").scrollIntoView({ behavior: "smooth", block: "start" });
});

/* ---------------- Nav, keys, reveal, toast ---------------- */
const nav = $("#nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 40), { passive: true });
$("#menuBtn").addEventListener("click", () => document.body.classList.toggle("menu-open"));
$("#navLinks").addEventListener("click", (e) => { if (e.target.closest("a")) document.body.classList.remove("menu-open"); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") document.body.classList.remove("menu-open");
  if (e.code === "Space" && Player.item && !e.target.closest("input, textarea, select, button, a, [role=button]")) { e.preventDefault(); Player.toggle(); }
});

let toastT;
function toast(msg) {
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 3800);
}

renderBeats(); renderFeatured(); Reel.init();
let lastFrame = performance.now();
(function loop(now) {
  const dt = Math.min(64, now - lastFrame); lastFrame = now;
  if (Player.playing) UI.tick();
  requestAnimationFrame(loop);
})(performance.now());
const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.12 });
$$(".reveal").forEach((el) => io.observe(el));
