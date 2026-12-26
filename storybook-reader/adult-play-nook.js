/* DimmiVU Story Nook — Adult Play Nook.
   Daily Challenge on top, then collapsible categories with two
   equal-size game cards each, like the Kids Play Nook cards.
   Elegant cream / charcoal / muted gold / soft teal. */
(function () {
  "use strict";
  var host = document.getElementById("adultPlayNook");
  if (!host) return;

  var css = document.createElement("style");
  css.textContent = [
    ".apn{--cream:#FAF5EA;--char:#2E2A26;--gold:#B08D3E;--gold2:#D9BE7A;--teal:#2F6F6A;--teal2:#7FB3AC;color:var(--char);text-align:left}",
    ".apn *{box-sizing:border-box}",
    ".apn-daily{background:linear-gradient(135deg,#2E2A26,#234F4B);color:#FAF5EA;border:2px solid var(--gold);border-radius:20px;padding:18px;margin:14px 0 16px;box-shadow:0 10px 24px rgba(46,42,38,.25)}",
    ".apn-daily h3{margin:0 0 4px;font-family:Georgia,serif;font-size:1.45rem;letter-spacing:.02em}",
    ".apn-daily p{margin:0 0 12px;font-weight:600;opacity:.92;line-height:1.45}",
    ".apn-daily .apn-meta{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}",
    ".apn-chip{border:1px solid var(--gold2);color:#F3E3B3;border-radius:999px;padding:4px 11px;font-weight:800;font-size:.85rem}",
    ".apn-btn{background:var(--teal);color:#fff;border:2px solid var(--teal);border-radius:999px;padding:10px 20px;font-weight:800;font-size:1rem;cursor:pointer}",
    ".apn-btn.gold{background:linear-gradient(135deg,#C6A24B,#9A7A2E);border-color:#8A6D28}",
    ".apn-btn.ghost{background:transparent;color:var(--teal);border-color:var(--teal2)}",
    ".apn-cat{border:2px solid #E3D7BE;background:var(--cream);border-radius:18px;margin:0 0 12px;overflow:hidden}",
    ".apn-cat-head{width:100%;display:flex;justify-content:space-between;align-items:center;gap:10px;background:linear-gradient(90deg,#F3EAD3,#E7EFEA);border:0;padding:15px 16px;cursor:pointer;color:var(--char);text-align:left}",
    ".apn-cat-head strong{font-family:Georgia,serif;font-size:1.22rem}",
    ".apn-cat-head span{display:block;font-size:.88rem;font-weight:700;color:#6B6252;margin-top:2px}",
    ".apn-chev{font-size:1.3rem;color:var(--gold);transition:transform .2s}",
    ".apn-cat.open .apn-chev{transform:rotate(180deg)}",
    ".apn-cat-body{padding:14px}",
    ".apn-cards{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}",
    ".apn-card{min-height:118px;border-radius:18px;border:3px solid rgba(255,255,255,.75);color:#fff;padding:14px 10px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;text-align:center;font-weight:800;font-size:1.02rem;cursor:pointer;box-shadow:0 6px 14px rgba(46,42,38,.22)}",
    ".apn-card small{font-weight:700;font-size:.8rem;opacity:.92;line-height:1.3}",
    ".apn-card svg{width:36px;height:36px}",
    ".apn-card[aria-expanded=true]{border-color:#FFD968;box-shadow:0 0 0 3px #FFD968,0 8px 18px rgba(46,42,38,.28)}",
    ".apn-panel{margin-top:14px;background:#fffdf7;border:2px solid #E3D7BE;border-radius:18px;padding:16px}",
    ".apn-panel h4{font-family:Georgia,serif;font-size:1.3rem;margin:0 0 4px}",
    ".apn-how{margin:0 0 14px;font-weight:600;color:#5C5546;line-height:1.5}",
    ".apn-status{text-align:center;font-weight:800;color:var(--teal);min-height:1.4em;margin:13px 0 0}",
    ".apn-actions{text-align:center;margin-top:12px;display:flex;gap:9px;justify-content:center;flex-wrap:wrap}",
    ".apn-grid{display:grid;gap:5px;max-width:460px;margin:0 auto}",
    ".apn-cell{aspect-ratio:1;border:2px solid #D8CBA9;background:#fff;border-radius:9px;font-weight:800;font-size:1.05rem;color:var(--char);cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center}",
    ".apn-cell.sel{background:#DCEDE8;border-color:var(--teal)}",
    ".apn-cell.given{background:#F3EAD3;color:#6B5312}",
    ".apn-cell.found{background:#F6E7BC;border-color:var(--gold);color:#6B5312}",
    ".apn-cell.pick{background:#DCEDE8;border-color:var(--teal)}",
    ".apn-pad{display:flex;gap:7px;justify-content:center;flex-wrap:wrap;margin-top:13px}",
    ".apn-pad button{width:46px;height:46px;border-radius:12px;border:2px solid var(--teal2);background:#fff;font-weight:800;font-size:1.1rem;color:var(--teal);cursor:pointer}",
    ".apn-sudoku-wrap{width:min(100%,440px);margin:0 auto}",
    ".apn-sudoku{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));width:100%;border:3px solid var(--char);border-radius:10px;overflow:hidden;background:#fff}",
    ".apn-sudoku .apn-cell{min-width:0;width:100%;aspect-ratio:1;border:0;border-right:1px solid #D8CBA9;border-bottom:1px solid #D8CBA9;border-radius:0;background:#fff;font-size:clamp(.9rem,4.5vw,1.15rem)}",
    ".apn-sudoku .apn-cell.alt{background:#EAF2EE}",
    ".apn-sudoku .apn-cell.given{background:#F3EAD3;color:#6B5312}",
    ".apn-sudoku .apn-cell.alt.given{background:#EAD9AE}",
    ".apn-sudoku .apn-cell.br{border-right:3px solid var(--char)}",
    ".apn-sudoku .apn-cell.bb{border-bottom:3px solid var(--char)}",
    ".apn-sudoku .apn-cell.last-col{border-right:0}",
    ".apn-sudoku .apn-cell.last-row{border-bottom:0}",
    ".apn-sudoku .apn-cell.sel{background:#BFE0D6;box-shadow:inset 0 0 0 3px var(--teal)}",
    ".apn-sudoku-pad{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:5px;width:min(100%,440px);margin:12px auto 0;position:static;clear:both}",
    ".apn-sudoku-pad button{min-width:0;height:48px;border-radius:12px;border:2px solid var(--teal2);background:#fff;font-weight:800;font-size:1.1rem;color:var(--teal);cursor:pointer;padding:0}",
    "@media(max-width:480px){.apn-panel{padding:12px}.apn-cat-body{padding:10px}.apn-sudoku-pad{grid-template-columns:repeat(5,minmax(0,1fr));gap:7px}.apn-sudoku-pad button{height:50px}}",
    ".apn-words{display:flex;flex-wrap:wrap;gap:7px;justify-content:center;margin-top:13px}",
    ".apn-word{border:2px solid #D8CBA9;background:var(--cream);border-radius:999px;padding:5px 12px;font-weight:800;letter-spacing:.05em;font-size:.88rem}",
    ".apn-word.found{text-decoration:line-through;background:#F6E7BC;border-color:var(--gold)}",
    ".apn-opts{display:flex;flex-direction:column;gap:9px;max-width:480px;margin:0 auto}",
    ".apn-opt{min-height:52px;border-radius:15px;border:2px solid #D8CBA9;background:#fff;font-weight:800;font-size:1rem;color:var(--char);cursor:pointer;padding:10px 14px}",
    ".apn-opt.right{background:#E1EFE7;border-color:var(--teal);color:#1E4A45}",
    ".apn-opt.wrong{background:#F9E8E2;border-color:#C46A55;color:#7C3524}",
    ".apn-opt.sel{background:#F6E7BC;border-color:var(--gold)}",
    ".apn-big{text-align:center;font-family:Georgia,serif;font-size:1.5rem;margin:6px 0 16px;line-height:1.4}",
    ".apn-clues{max-width:480px;margin:0 auto 14px;padding-left:22px;font-weight:650;line-height:1.65}",
    ".apn-mem{display:grid;grid-template-columns:repeat(4,1fr);gap:9px;max-width:480px;margin:0 auto}",
    ".apn-mem button{aspect-ratio:1;border-radius:15px;border:2px solid var(--gold2);background:linear-gradient(145deg,#2F6F6A,#234F4B);cursor:pointer;padding:7px;color:#F3E3B3;font-family:Georgia,serif;font-size:1.3rem}",
    ".apn-mem button.up{background:#fffdf7}",
    ".apn-mem button.done{background:#F6E7BC;border-color:var(--gold)}",
    ".apn-mem svg{width:100%;height:100%;display:block}",
    ".apn-slide{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;max-width:400px;margin:0 auto}",
    ".apn-slide button{aspect-ratio:1;border-radius:13px;border:2px solid var(--gold2);font-family:Georgia,serif;font-weight:800;font-size:1.35rem;color:#fff;cursor:pointer}",
    ".apn-slide button.blank{background:transparent;border-style:dashed;box-shadow:none}",
    ".apn-conn{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:520px;margin:0 auto}",
    "@media(max-width:480px){.apn-conn{grid-template-columns:repeat(2,1fr)}}",
    ".apn-conn button{min-height:56px;border-radius:13px;border:2px solid #D8CBA9;background:#fff;font-weight:800;color:var(--char);cursor:pointer;padding:8px 5px}",
    ".apn-conn button.sel{background:#2E2A26;color:#FAF5EA;border-color:#2E2A26}",
    ".apn-group{max-width:520px;margin:0 auto 8px;border-radius:13px;padding:11px;text-align:center;font-weight:800;color:#fff}",
    ".apn-palette{display:flex;gap:9px;justify-content:center;flex-wrap:wrap;margin-bottom:14px}",
    ".apn-palette button{width:44px;height:44px;border-radius:50%;border:3px solid #D8CBA9;cursor:pointer;padding:0}",
    ".apn-palette button.sel{border-color:var(--char);transform:scale(1.12)}",
    ".apn-art{display:block;max-width:420px;width:100%;margin:0 auto}",
    ".apn-jig{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;max-width:420px;margin:0 auto}",
    ".apn-jig button{aspect-ratio:1;border:2px solid #fff;border-radius:10px;cursor:pointer;padding:0;background-size:300% 300%}",
    ".apn-jig button.sel{outline:4px solid var(--gold)}",
    ".apn-rewards{border:2px solid #E3D7BE;background:var(--cream);border-radius:18px;padding:16px;margin:0 0 14px}",
    ".apn-rewards h3{font-family:Georgia,serif;margin:0 0 4px;font-size:1.35rem}",
    ".apn-rewards p{margin:0 0 10px;font-weight:650;color:#5C5546;line-height:1.45}",
    ".apn-progress{height:14px;background:#E8DFC8;border-radius:999px;overflow:hidden;margin:8px 0 12px}",
    ".apn-progress i{display:block;height:100%;background:linear-gradient(90deg,var(--teal),var(--gold));border-radius:999px}",
    ".apn-reward{display:flex;gap:10px;align-items:center;justify-content:space-between;border-top:1px solid #E3D7BE;padding:11px 0}",
    ".apn-reward strong{display:block}.apn-reward small{display:block;color:#6B6252;font-weight:700;margin-top:2px;line-height:1.35}",
    ".apn-reward .apn-btn{flex:none;padding:9px 15px;font-size:.92rem;text-decoration:none;display:inline-block}",
    ".apn-code{font-family:Georgia,serif;font-size:1.15rem;letter-spacing:.06em;background:#fff;border:2px dashed var(--gold);border-radius:12px;padding:8px 12px;display:inline-block;margin:4px 0}",
    ".apn-packrow{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:0 0 13px}",
    ".apn-packrow button{border:2px solid var(--teal2);background:#fff;color:var(--teal);border-radius:999px;padding:8px 14px;font-weight:800;cursor:pointer}",
    ".apn-packrow button.sel{background:var(--teal);color:#fff}",
    ".apn-packrow button:disabled{opacity:.55;cursor:not-allowed}",
    "@media(prefers-color-scheme:dark){.apn{--cream:#26221C;--char:#F0E7D3}.apn-panel{background:#211D17}.apn-cell,.apn-opt,.apn-conn button,.apn-pad button{background:#2C2720;color:#F0E7D3}.apn-cat-head{background:linear-gradient(90deg,#332B1E,#22332F);color:#F0E7D3}.apn-how{color:#CBBFA4}.apn-sudoku{background:#211D17}.apn-sudoku .apn-cell{background:#2C2720}.apn-sudoku .apn-cell.alt{background:#26332F}.apn-sudoku .apn-cell.given{background:#3A3220;color:#F2D492}.apn-sudoku .apn-cell.alt.given{background:#443A24}.apn-sudoku-pad button{background:#2C2720}}"
  ].join("\n");
  document.head.appendChild(css);

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function todayKey(d) {
    d = d || new Date();
    return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  }

  var ICONS = {
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/></svg>',
    seq: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 18 9 10l4 4 7-9"/><circle cx="4" cy="18" r="1.6"/><circle cx="20" cy="5" r="1.6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m20.5 20.5-5.6-5.6"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>',
    cards: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="12" height="16" rx="2"/><path d="M9 3h10a2 2 0 0 1 2 2v12"/></svg>',
    slide: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><path d="M17 13v8M13 17h8"/></svg>',
    who: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6"/></svg>',
    detective: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 21h14M6 21v-6a6 6 0 0 1 12 0v6"/><path d="M12 3v3M8.5 5.5 10 8M15.5 5.5 14 8"/></svg>',
    color: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10" r="1.4"/><circle cx="15" cy="8.5" r="1.4"/><circle cx="15.5" cy="15" r="1.4"/></svg>',
    jigsaw: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 4h6v3a2.5 2.5 0 1 0 0 5h-2v8H4v-6h3a2.5 2.5 0 1 0 0-5H4V4h5z"/></svg>'
  };

  var CATS = [
    { id: "brain", name: "Brain Games", sub: "Logic, reasoning & numbers", games: [
      { id: "sudoku", name: "Sudoku Challenge", sub: "A full grown-up grid", icon: "grid", bg: "linear-gradient(135deg,#2F6F6A,#234F4B)" },
      { id: "sequence", name: "The Missing Number", sub: "Spot the pattern", icon: "seq", bg: "linear-gradient(135deg,#6E5518,#8A6D28)" }
    ]},
    { id: "word", name: "Word Games", sub: "Vocabulary & language", games: [
      { id: "wordsearch", name: "Word Search", sub: "Diagonals & backwards, too", icon: "search", bg: "linear-gradient(135deg,#31556E,#2F6F6A)" },
      { id: "connections", name: "Word Connections", sub: "Find four that belong", icon: "link", bg: "linear-gradient(135deg,#5C3A1E,#7A5A24)" }
    ]},
    { id: "visual", name: "Visual & Memory Games", sub: "Quick, beautiful, tricky", games: [
      { id: "memory", name: "Memory Match", sub: "Eight pairs of artwork", icon: "cards", bg: "linear-gradient(135deg,#4A3B5C,#7A5C8E)" },
      { id: "sliding", name: "Sliding Puzzle", sub: "Fifteen tiles, one gap", icon: "slide", bg: "linear-gradient(135deg,#7A4A3A,#C07A4A)" }
    ]},
    { id: "mystery", name: "Strategy & Mystery Games", sub: "Clues, cases & deduction", games: [
      { id: "whoami", name: "Who Am I?", sub: "Name them from the clues", icon: "who", bg: "linear-gradient(135deg,#2E2A26,#5C5546)" },
      { id: "detective", name: "The Logic Detective", sub: "Work the case file", icon: "detective", bg: "linear-gradient(135deg,#5C3A4A,#8E5C6E)" }
    ]},
    { id: "relax", name: "Relax & Unwind", sub: "No timers, just enjoy", games: [
      { id: "coloring", name: "Adult Coloring", sub: "Tap a space, add color", icon: "color", bg: "linear-gradient(135deg,#3E7A72,#234F4B)" },
      { id: "jigsaw", name: "Jigsaw Puzzle", sub: "Swap tiles to rebuild", icon: "jigsaw", bg: "linear-gradient(135deg,#8A6D28,#6E5518)" }
    ]}
  ];
  var GAME = {};
  CATS.forEach(function (c) { c.games.forEach(function (g) { g.cat = c.id; GAME[g.id] = g; }); });

  /* Daily Challenge rotates by weekday */
  var DAILY = ["detective", "connections", "sudoku", "whoami", "sequence", "sliding", "memory"];
  var DAILY_LABEL = ["Sunday Mystery Case", "Monday Word Connections", "Tuesday Logic Challenge",
    "Wednesday Mystery Clues", "Thursday Number Challenge", "Friday Visual Challenge", "Saturday Memory Challenge"];
  var now = new Date(), dailyId = DAILY[now.getDay()];

  /* ---- Points, levels & rewards ----
     Points are a ledger of dated events (game wins + Daily), so the
     same win can never be counted twice when a device and an account
     merge. Signed in, the ledger syncs to the account's Firestore doc
     (same purchases doc as kid profiles); signed out it stays on this
     device and merges into the account at sign-in. */
  var GAME_POINTS = { sudoku: 50, sequence: 25, wordsearch: 50, connections: 50,
    memory: 25, sliding: 50, whoami: 25, detective: 25, coloring: 25, jigsaw: 25 };
  var LEVELS = [
    { at: 0, name: "Curious Reader" }, { at: 500, name: "Book Explorer" },
    { at: 1500, name: "Puzzle Pro" }, { at: 3000, name: "Nook Master" },
    { at: 5000, name: "Bright Mind" }
  ];
  var GUEST_KEY = "adultNookPointsV1:guest";
  var authUid = null, cloudUid = null, syncTimer = null;
  var state = loadLocal(GUEST_KEY);

  function blankState() { return { events: {}, dailyDates: [], claims: {}, updatedAt: 0 }; }
  function cleanState(raw) {
    var out = blankState();
    if (!raw || typeof raw !== "object") return out;
    if (raw.events && typeof raw.events === "object") {
      Object.keys(raw.events).forEach(function (k) {
        var v = Number(raw.events[k]);
        if (isFinite(v) && v > 0) out.events[k] = Math.min(v, 5000);
      });
    }
    if (Array.isArray(raw.dailyDates)) {
      raw.dailyDates.forEach(function (d) {
        if (typeof d === "string" && out.dailyDates.indexOf(d) < 0) out.dailyDates.push(d);
      });
    }
    if (raw.claims && typeof raw.claims === "object") {
      ["reward10", "reward20"].forEach(function (k) {
        var c = raw.claims[k];
        if (c && typeof c.code === "string" && /^NOOK(10|20)-[A-Z0-9]{6}-[A-Z0-9]$/.test(c.code)) {
          out.claims[k] = { code: c.code, claimedAt: Number(c.claimedAt) || 0 };
        }
      });
    }
    out.updatedAt = Number(raw.updatedAt) || 0;
    return out;
  }
  function loadLocal(key) {
    try { return cleanState(JSON.parse(localStorage.getItem(key) || "null")); }
    catch (e) { return blankState(); }
  }
  function activeKey() { return authUid ? "adultNookPointsV1:" + authUid : GUEST_KEY; }
  function saveLocal() {
    try { localStorage.setItem(activeKey(), JSON.stringify(state)); } catch (e) {}
  }
  /* Migrate the first Daily-only points (adultNookDaily) once. The
     legacy event key is shared, so merging devices cannot double it. */
  (function migrateLegacy() {
    try {
      var old = JSON.parse(localStorage.getItem("adultNookDaily") || "null");
      if (!old || !(old.points > 0)) return;
      if (!state.events.legacy) state.events.legacy = Number(old.points) || 0;
      if (old.done && state.dailyDates.indexOf(old.done) < 0) state.dailyDates.push(old.done);
      saveLocal();
    } catch (e) {}
  })();
  function mergeStates(a, b) {
    var out = cleanState(a);
    b = cleanState(b);
    Object.keys(b.events).forEach(function (k) {
      out.events[k] = Math.max(out.events[k] || 0, b.events[k]);
    });
    b.dailyDates.forEach(function (d) {
      if (out.dailyDates.indexOf(d) < 0) out.dailyDates.push(d);
    });
    ["reward10", "reward20"].forEach(function (k) {
      if (b.claims[k] && (!out.claims[k] || b.claims[k].claimedAt < out.claims[k].claimedAt)) {
        out.claims[k] = b.claims[k];
      }
    });
    out.updatedAt = Math.max(out.updatedAt, b.updatedAt);
    return out;
  }
  function dateNum(key) {
    var p = String(key).split("-");
    return Date.UTC(+p[0], +p[1] - 1, +p[2]) / 86400000;
  }
  function streakInfo() {
    var days = {};
    state.dailyDates.forEach(function (d) { days[dateNum(d)] = true; });
    var today = dateNum(todayKey());
    var cur = days[today] ? today : today - 1, streak = 0;
    while (days[cur]) { streak++; cur--; }
    /* +200 for every completed 7-day run, kept even after a break. */
    var sorted = Object.keys(days).map(Number).sort(function (x, y) { return x - y; });
    var bonus = 0, run = 0, prev = null;
    sorted.forEach(function (d) {
      run = (prev !== null && d === prev + 1) ? run + 1 : 1;
      if (run % 7 === 0) bonus += 200;
      prev = d;
    });
    return { streak: streak, bonus: bonus };
  }
  function points() {
    var total = streakInfo().bonus;
    Object.keys(state.events).forEach(function (k) { total += state.events[k]; });
    return total;
  }
  function levelInfo() {
    var pts = points(), cur = LEVELS[0], next = null;
    LEVELS.forEach(function (l) { if (pts >= l.at) cur = l; else if (!next) next = l; });
    return { pts: pts, cur: cur, next: next };
  }
  function unlocked(at) { return points() >= at; }
  function persist() {
    state.updatedAt = Date.now();
    saveLocal();
    renderDaily();
    renderRewards();
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(syncCloud, 900);
  }
  function syncCloud() {
    try {
      if (!authUid || typeof firebase === "undefined" || !firebase.firestore) return;
      firebase.firestore().collection("purchases").doc(authUid).set(
        { adultPlayNook: state }, { merge: true }).catch(function () {});
    } catch (e) {}
  }
  function loadCloud() {
    try {
      if (!authUid || typeof firebase === "undefined" || !firebase.firestore) return;
      if (cloudUid === authUid) return;
      cloudUid = authUid;
      firebase.firestore().collection("purchases").doc(authUid).get()
        .then(function (snap) {
          var data = snap && snap.exists ? snap.data() : null;
          state = mergeStates(state, data && data.adultPlayNook);
          saveLocal(); renderDaily(); renderRewards(); syncCloud();
        })
        .catch(function () { cloudUid = null; });
    } catch (e) {}
  }
  /* Follow the reader's Google sign-in. Guest points merge into the
     account once, then the guest ledger clears so they cannot be
     claimed again under a different account on this device. */
  (function watchAuth(tries) {
    try {
      if (typeof firebase !== "undefined" && firebase.apps && firebase.apps.length && firebase.auth) {
        firebase.auth().onAuthStateChanged(function (user) {
          var uid = user ? user.uid : null;
          if (uid === authUid) return;
          if (uid) {
            var guest = loadLocal(GUEST_KEY);
            var wasGuest = !authUid;
            authUid = uid;
            state = mergeStates(loadLocal(activeKey()), guest);
            if (wasGuest) state = mergeStates(state, loadLocal(GUEST_KEY));
            try { localStorage.removeItem(GUEST_KEY); } catch (e) {}
            saveLocal(); loadCloud();
          } else {
            authUid = null; cloudUid = null;
            state = loadLocal(GUEST_KEY);
          }
          renderDaily(); renderRewards();
        });
        return;
      }
    } catch (e) {}
    if (tries < 20) setTimeout(function () { watchAuth(tries + 1); }, 500);
  })(0);

  function win(gameId, overridePts) {
    var t = todayKey(), msgs = [], before = points();
    var gk = "game:" + t + ":" + gameId;
    var award = overridePts != null ? overridePts : (GAME_POINTS[gameId] || 25);
    if (!state.events[gk] || award > state.events[gk]) {
      var extra = award - (state.events[gk] || 0);
      state.events[gk] = award;
      msgs.push("+" + extra + " points");
    } else {
      msgs.push("Points for this game already counted today");
    }
    if (gameId === dailyId) {
      var dk = "daily:" + t;
      if (!state.events[dk]) {
        state.events[dk] = 100;
        if (state.dailyDates.indexOf(t) < 0) state.dailyDates.push(t);
        msgs.push("Daily Challenge +100");
      } else {
        msgs.push("Daily Challenge already counted today");
      }
    }
    var gained = points() - before;
    if (gained > 0 && streakInfo().streak > 0 && streakInfo().streak % 7 === 0 &&
        gameId === dailyId) {
      msgs.push("7-day streak bonus +200");
    }
    persist();
    return " " + msgs.join(" · ") + " · " + points() + " points total.";
  }

  host.className = "apn";
  host.innerHTML = "";
  var dailyBox = el("div", "apn-daily");
  host.appendChild(dailyBox);
  var rewardsBox = el("div", "apn-rewards");
  host.appendChild(rewardsBox);

  var openCat = null, openGame = null, panel = null;
  var catEls = {};

  function renderDaily() {
    var done = !!state.events["daily:" + todayKey()] ||
      state.dailyDates.indexOf(todayKey()) >= 0;
    dailyBox.innerHTML = "";
    dailyBox.appendChild(el("h3", null, "Daily Challenge"));
    dailyBox.appendChild(el("p", null, DAILY_LABEL[now.getDay()] + " — " + GAME[dailyId].name +
      (done ? ". Done for today, beautifully played." : ". Finish it to earn 100 points and keep your streak alive.")));
    var meta = el("div", "apn-meta");
    meta.appendChild(el("span", "apn-chip", points() + " points"));
    meta.appendChild(el("span", "apn-chip", streakInfo().streak + "-day streak"));
    if (done) meta.appendChild(el("span", "apn-chip", "Today ✓"));
    dailyBox.appendChild(meta);
    var b = el("button", "apn-btn gold", done ? "Play it again" : "Play today's challenge");
    b.type = "button";
    b.addEventListener("click", function () { openGameById(dailyId, true); });
    dailyBox.appendChild(b);
  }


  /* Unique one-time gift-shop codes. The cart/checkout validate the
     same checksum and mark a code used on that device after payment.
     Codes are only ever shown here, after claiming — never posted. */
  function codeCheck(body) {
    var chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", sum = 7, salt = "dim-nook-reward";
    var all = body + salt;
    for (var i = 0; i < all.length; i++) sum += all.charCodeAt(i) * (i + 3);
    return chars[sum % chars.length];
  }
  function makeCode(pct) {
    var chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", rand = "";
    var buf = new Uint32Array(6);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(buf);
    else for (var i = 0; i < 6; i++) buf[i] = Math.floor(Math.random() * 1e9);
    for (var j = 0; j < 6; j++) rand += chars[buf[j] % chars.length];
    var body = "NOOK" + pct + "-" + rand;
    return body + "-" + codeCheck(body);
  }
  function claimReward(key, pct) {
    if (state.claims[key]) return;
    if (!authUid) {
      var signIn = document.getElementById("signInBtn");
      if (signIn) { signIn.scrollIntoView({ behavior: "smooth", block: "center" }); signIn.focus(); }
      return;
    }
    state.claims[key] = { code: makeCode(pct), claimedAt: Date.now() };
    persist();
    syncCloud();
  }
  function rewardRow(title, sub, at, key, pct) {
    var row = el("div", "apn-reward");
    var left = el("div");
    left.appendChild(el("strong", null, title));
    var claim = key ? state.claims[key] : null;
    if (claim) {
      left.appendChild(el("span", "apn-code", claim.code));
      left.appendChild(el("small", null,
        "Your one-time code. Enter it in the gift shop cart — it stops working after one paid order on this device."));
    } else {
      left.appendChild(el("small", null, sub));
    }
    row.appendChild(left);
    if (claim) {
      var shop = el("a", "apn-btn gold", "Shop the gift shop");
      shop.href = "https://dimbrightideas.com/";
      shop.target = "_blank"; shop.rel = "noopener";
      row.appendChild(shop);
    } else if (key && unlocked(at)) {
      var b = el("button", "apn-btn gold",
        authUid ? "Claim my code" : "Sign in to claim");
      b.type = "button";
      b.addEventListener("click", function () { claimReward(key, pct); });
      row.appendChild(b);
    } else {
      row.appendChild(el("span", "apn-chip",
        unlocked(at) ? "Unlocked ✓" : at.toLocaleString() + " pts"));
      row.lastChild.style.color = "#6B5312";
      row.lastChild.style.borderColor = "#D9BE7A";
    }
    return row;
  }
  function renderRewards() {
    if (!rewardsBox) return;
    var info = levelInfo(), si = streakInfo();
    rewardsBox.innerHTML = "";
    rewardsBox.appendChild(el("h3", null, "Your points & rewards"));
    rewardsBox.appendChild(el("p", null,
      info.pts.toLocaleString() + " points · " + info.cur.name +
      " · " + si.streak + "-day Daily streak" +
      (info.next ? " · " + (info.next.at - info.pts).toLocaleString() +
        " points to " + info.next.name : " · Top level reached") +
      (authUid ? ". Saved to your account." :
        ". Saved on this device — sign in above and they follow your account.")));
    var bar = el("div", "apn-progress");
    var fill = document.createElement("i");
    var span = info.next ? info.next.at - info.cur.at : 1;
    fill.style.width = (info.next ?
      Math.min(100, Math.round((info.pts - info.cur.at) / span * 100)) : 100) + "%";
    bar.appendChild(fill);
    rewardsBox.appendChild(bar);
    rewardsBox.appendChild(el("p", null,
      "Earn: Daily Challenge 100 · each game 25–50 once a day · 7-day streak bonus 200."));
    rewardsBox.appendChild(rewardRow("500 points — Coloring Pack 2",
      "A second design in Adult Coloring.", 500, null, 0));
    rewardsBox.appendChild(rewardRow("1,500 points — Jigsaw Pack 2 + Memory Set 2",
      "A new jigsaw scene and a second set of Memory artwork.", 1500, null, 0));
    rewardsBox.appendChild(rewardRow("3,000 points — 10% off the gift shop",
      "Claim a one-time code for dimbrightideas.com.", 3000, "reward10", 10));
    rewardsBox.appendChild(rewardRow("5,000 points — 20% off the gift shop",
      "Claim a one-time code for dimbrightideas.com.", 5000, "reward20", 20));
  }

  CATS.forEach(function (cat) {
    var box = el("div", "apn-cat");
    var head = el("button", "apn-cat-head");
    head.type = "button";
    head.setAttribute("aria-expanded", "false");
    var left = el("span");
    left.appendChild(el("strong", null, cat.name));
    left.appendChild(el("span", null, cat.sub));
    head.appendChild(left);
    head.appendChild(el("span", "apn-chev", "⌄"));
    var body = el("div", "apn-cat-body");
    body.hidden = true;
    var cards = el("div", "apn-cards");
    cat.games.forEach(function (g) {
      var card = el("button", "apn-card");
      card.type = "button";
      card.style.background = g.bg;
      card.setAttribute("aria-expanded", "false");
      card.dataset.game = g.id;
      card.innerHTML = ICONS[g.icon];
      card.appendChild(el("span", null, g.name));
      card.appendChild(el("small", null, g.sub + " · " + GAME_POINTS[g.id] + " pts"));
      card.addEventListener("click", function () {
        if (openGame === g.id) closePanel();
        else openGameById(g.id, false);
      });
      cards.appendChild(card);
    });
    body.appendChild(cards);
    head.addEventListener("click", function () {
      var willOpen = body.hidden;
      CATS.forEach(function (c) {
        catEls[c.id].body.hidden = true;
        catEls[c.id].box.classList.remove("open");
        catEls[c.id].head.setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        body.hidden = false;
        box.classList.add("open");
        head.setAttribute("aria-expanded", "true");
        openCat = cat.id;
      } else {
        openCat = null;
        closePanel();
      }
    });
    box.appendChild(head);
    box.appendChild(body);
    host.appendChild(box);
    catEls[cat.id] = { box: box, head: head, body: body, cards: cards };
  });

  function closePanel() {
    if (panel) { panel.remove(); panel = null; }
    openGame = null;
    host.querySelectorAll(".apn-card").forEach(function (c) { c.setAttribute("aria-expanded", "false"); });
  }

  function openGameById(id, scroll) {
    var g = GAME[id];
    /* open its category, collapse the others */
    CATS.forEach(function (c) {
      var on = c.id === g.cat;
      catEls[c.id].body.hidden = !on;
      catEls[c.id].box.classList.toggle("open", on);
      catEls[c.id].head.setAttribute("aria-expanded", on ? "true" : "false");
    });
    openCat = g.cat;
    closePanel();
    openGame = id;
    var card = host.querySelector('[data-game="' + id + '"]');
    if (card) card.setAttribute("aria-expanded", "true");
    panel = el("div", "apn-panel");
    panel.appendChild(el("h4", null, g.name));
    catEls[g.cat].body.appendChild(panel);
    BUILDERS[id](panel);
    if (scroll) panel.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function status(panelEl) {
    var s = el("p", "apn-status");
    s.setAttribute("role", "status");
    panelEl.appendChild(s);
    return s;
  }
  function againBtn(panelEl, label, fn) {
    var row = el("div", "apn-actions");
    var b = el("button", "apn-btn ghost", label || "New puzzle");
    b.type = "button";
    b.addEventListener("click", fn);
    row.appendChild(b);
    panelEl.appendChild(row);
    return b;
  }
  function how(panelEl, text) { panelEl.appendChild(el("p", "apn-how", text)); }

  /* ---------------- Sudoku ---------------- */
  function buildSudoku(p) {
    how(p, "Fill every row, column and 3×3 box with 1–9. Tap a square, then tap a number. Tap a filled square again to clear it.");
    var wrap = el("div"); p.appendChild(wrap);
    var st = status(p);
    function newGame() {
      wrap.innerHTML = ""; st.textContent = "";
      var base = [1,2,3,4,5,6,7,8,9];
      var digits = shuffle(base);
      var rows = [], cols = [];
      [0,1,2].forEach(function (b) {
        shuffle([0,1,2]).forEach(function (r) { rows.push(b * 3 + r); });
        shuffle([0,1,2]).forEach(function (c) { cols.push(b * 3 + c); });
      });
      var sol = [];
      for (var r = 0; r < 9; r++) { sol.push([]); for (var c = 0; c < 9; c++) {
        var v = (rows[r] * 3 + Math.floor(rows[r] / 3) + cols[c]) % 9;
        sol[r].push(digits[v]);
      } }
      var given = {}, holes = shuffle(Array.from({length:81}, function (_, i) { return i; })).slice(0, 42);
      holes.forEach(function (i) { given[i] = false; });
      var grid = el("div", "apn-sudoku");
      var cells = [], sel = -1;
      for (var i = 0; i < 81; i++) (function (i) {
        var r = Math.floor(i / 9), c = i % 9;
        var cls = "apn-cell" + (given[i] === false ? "" : " given");
        if ((Math.floor(r / 3) + Math.floor(c / 3)) % 2) cls += " alt";
        if (c === 2 || c === 5) cls += " br";
        if (r === 2 || r === 5) cls += " bb";
        if (c === 8) cls += " last-col";
        if (r === 8) cls += " last-row";
        var b = el("button", cls, given[i] === false ? "" : String(sol[r][c]));
        b.type = "button";
        b.setAttribute("aria-label", "Row " + (r + 1) + " column " + (c + 1));
        b.addEventListener("click", function () {
          if (given[i] !== false) return;
          if (sel === i && b.textContent) { b.textContent = ""; return; }
          sel = i;
          cells.forEach(function (x) { x.classList.remove("sel"); });
          b.classList.add("sel");
        });
        cells.push(b); grid.appendChild(b);
      })(i);
      var sudokuWrap = el("div", "apn-sudoku-wrap");
      sudokuWrap.appendChild(grid);
      wrap.appendChild(sudokuWrap);
      var pad = el("div", "apn-sudoku-pad");
      base.forEach(function (n) {
        var b = el("button", null, String(n)); b.type = "button";
        b.addEventListener("click", function () {
          if (sel < 0) { st.textContent = "Tap an empty square first."; return; }
          cells[sel].textContent = String(n);
          check();
        });
        pad.appendChild(b);
      });
      wrap.appendChild(pad);
      function check() {
        for (var i = 0; i < 81; i++) {
          if (cells[i].textContent !== String(sol[Math.floor(i / 9)][i % 9])) {
            st.textContent = cells.every(function (x) { return x.textContent; })
              ? "Full grid — but something is off. Keep looking." : "";
            return;
          }
        }
        st.textContent = "Solved. Beautifully done." + win("sudoku");
      }
    }
    newGame();
    againBtn(p, "New Sudoku", newGame);
  }

  /* ---------------- Missing Number ---------------- */
  function buildSequence(p) {
    how(p, "Five sequences. Find the pattern and choose the missing number.");
    var wrap = el("div"); p.appendChild(wrap);
    var st = status(p);
    var round = 0, score = 0;
    var makers = [
      function () { var a = 3 + Math.floor(Math.random() * 20), d = 3 + Math.floor(Math.random() * 9);
        return { seq: [0,1,2,3,4].map(function (i) { return a + d * i; }), why: "add " + d + " each time" }; },
      function () { var a = 2 + Math.floor(Math.random() * 6);
        return { seq: [0,1,2,3,4].map(function (i) { return a * Math.pow(2, i); }), why: "double each time" }; },
      function () { var a = 1 + Math.floor(Math.random() * 8);
        return { seq: [0,1,2,3,4].map(function (i) { return (a + i) * (a + i); }), why: "square numbers" }; },
      function () { var a = 5 + Math.floor(Math.random() * 30), d = 2 + Math.floor(Math.random() * 6);
        var s = [a]; for (var i = 1; i < 5; i++) s.push(s[i-1] + d + i * 2);
        return { seq: s, why: "the jump grows by 2" }; },
      function () { var a = 100 - Math.floor(Math.random() * 40), d = 4 + Math.floor(Math.random() * 9);
        return { seq: [0,1,2,3,4].map(function (i) { return a - d * i; }), why: "subtract " + d + " each time" }; },
      function () { var a = 2 + Math.floor(Math.random() * 5), b = a + 1 + Math.floor(Math.random() * 5);
        var s = [a, b]; for (var i = 2; i < 5; i++) s.push(s[i-1] + s[i-2]);
        return { seq: s, why: "add the two numbers before it" }; }
    ];
    function next() {
      wrap.innerHTML = "";
      if (round >= 5) {
        wrap.appendChild(el("p", "apn-big", "You scored " + score + " of 5."));
        st.textContent = (score >= 4 ? "Sharp mind." : "Good stretch for the brain.") +
          win("sequence", Math.max(5, score * 5));
        return;
      }
      var q = shuffle(makers)[0]();
      var hide = 2 + Math.floor(Math.random() * 3);
      var answer = q.seq[hide];
      wrap.appendChild(el("p", "apn-big",
        q.seq.map(function (n, i) { return i === hide ? "?" : n; }).join("  ·  ")));
      var opts = el("div", "apn-opts");
      shuffle([answer, answer + 2, answer - 3, answer + 10]).forEach(function (n) {
        var b = el("button", "apn-opt", String(n)); b.type = "button";
        b.addEventListener("click", function () {
          opts.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
          if (n === answer) { b.classList.add("right"); score++; st.textContent = "Correct — " + q.why + "."; }
          else { b.classList.add("wrong"); st.textContent = "It was " + answer + " — " + q.why + "."; }
          round++;
          setTimeout(next, 1400);
        });
        opts.appendChild(b);
      });
      wrap.appendChild(opts);
      st.textContent = "Sequence " + (round + 1) + " of 5";
    }
    next();
    againBtn(p, "Play again", function () { round = 0; score = 0; next(); });
  }

  /* ---------------- Word Search (harder) ---------------- */
  var WS_THEMES = [
    ["LIBRARY","CHAPTER","AUTHOR","NOVEL","POETRY","MYSTERY","JOURNAL","BOOKMARK","STORY","READER"],
    ["GARDEN","BLOSSOM","HARVEST","MEADOW","WILLOW","SUNSHINE","RAINFALL","ORCHARD","PETALS","BREEZE"],
    ["KITCHEN","CINNAMON","VANILLA","SKILLET","RECIPE","SIMMER","BAKING","FLAVOR","TEAPOT","PANTRY"],
    ["JOURNEY","HARBOR","LANTERN","VOYAGE","COMPASS","MEADOW","SUMMIT","VALLEY","ISLAND","TRAVEL"]
  ];
  function buildWordSearch(p) {
    how(p, "Twelve by twelve, words run forwards, backwards and diagonally. Tap the first letter, then the last letter.");
    var wrap = el("div"); p.appendChild(wrap);
    var st = status(p);
    function newGame() {
      wrap.innerHTML = ""; st.textContent = "";
      var N = 12, words = shuffle(WS_THEMES)[0].slice();
      var grid = Array.from({length:N}, function () { return Array(N).fill(""); });
      var dirs = [[0,1],[1,0],[1,1],[-1,1],[0,-1],[-1,0],[-1,-1],[1,-1]];
      var placed = {};
      words.forEach(function (w) {
        for (var tries = 0; tries < 300 && !placed[w]; tries++) {
          var d = dirs[Math.floor(Math.random() * dirs.length)];
          var r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N);
          var ok = true, cells = [];
          for (var i = 0; i < w.length; i++) {
            var rr = r + d[0] * i, cc = c + d[1] * i;
            if (rr < 0 || cc < 0 || rr >= N || cc >= N || (grid[rr][cc] && grid[rr][cc] !== w[i])) { ok = false; break; }
            cells.push([rr, cc]);
          }
          if (!ok) continue;
          cells.forEach(function (cell, i) { grid[cell[0]][cell[1]] = w[i]; });
          placed[w] = cells;
        }
      });
      var letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      var g = el("div", "apn-grid");
      g.style.gridTemplateColumns = "repeat(12,1fr)";
      g.style.maxWidth = "520px"; g.style.gap = "3px";
      var btns = [], first = null, found = {};
      for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) (function (r, c) {
        if (!grid[r][c]) grid[r][c] = letters[Math.floor(Math.random() * 26)];
        var b = el("button", "apn-cell", grid[r][c]); b.type = "button";
        b.style.fontSize = "clamp(.68rem,3vw,.95rem)"; b.style.borderRadius = "6px";
        b.addEventListener("click", function () {
          if (!first) { first = [r, c]; b.classList.add("pick"); return; }
          var dr = Math.sign(r - first[0]), dc = Math.sign(c - first[1]);
          var len = Math.max(Math.abs(r - first[0]), Math.abs(c - first[1])) + 1;
          var straight = (r === first[0] || c === first[1] ||
            Math.abs(r - first[0]) === Math.abs(c - first[1]));
          btns.forEach(function (x) { x.classList.remove("pick"); });
          if (straight && len > 2) {
            var s = "";
            for (var i = 0; i < len; i++) s += grid[first[0] + dr * i][first[1] + dc * i];
            var match = words.filter(function (w) { return w === s && !found[w]; })[0];
            if (match) {
              found[match] = true;
              placed[match].forEach(function (cell) {
                btns[cell[0] * N + cell[1]].classList.add("found");
              });
              wordEls[match].classList.add("found");
              var left = words.filter(function (w) { return placed[w] && !found[w]; }).length;
              st.textContent = left ? "Found " + match + ". " + left + " to go."
                : "Every word found. Lovely hunting." + win("wordsearch");
            } else st.textContent = "Not one of the hidden words — try again.";
          }
          first = null;
        });
        btns.push(b); g.appendChild(b);
      })(r, c);
      wrap.appendChild(g);
      var wl = el("div", "apn-words"), wordEls = {};
      words.forEach(function (w) {
        if (!placed[w]) return;
        var s = el("span", "apn-word", w);
        wordEls[w] = s; wl.appendChild(s);
      });
      wrap.appendChild(wl);
    }
    newGame();
    againBtn(p, "New puzzle", newGame);
  }

  /* ---------------- Word Connections ---------------- */
  var CONN_SETS = [
    [ ["Shades of gold", ["AMBER","HONEY","BRASS","WHEAT"]],
      ["Things with keys", ["PIANO","MAP","LOCK","TYPEWRITER"]],
      ["___ cake", ["PAN","CUP","CHEESE","SHORT"]],
      ["Book parts", ["SPINE","COVER","INDEX","CHAPTER"]] ],
    [ ["Tea words", ["STEEP","LEAF","CUP","SAUCER"]],
      ["Garden tools", ["SPADE","HOSE","RAKE","TROWEL"]],
      ["___ light", ["MOON","CANDLE","SPOT","DAY"]],
      ["Card games", ["BRIDGE","POKER","RUMMY","HEARTS"]] ],
    [ ["Shades of blue", ["NAVY","SKY","DENIM","TEAL"]],
      ["Things that ring", ["BELL","PHONE","ALARM","CHIME"]],
      ["___ house", ["LIGHT","GREEN","WARE","DOLL"]],
      ["Baking words", ["FLOUR","YEAST","OVEN","DOUGH"]] ]
  ];
  function buildConnections(p) {
    how(p, "Sixteen words, four hidden groups of four. Tap four words you think belong together, then submit. Four mistakes allowed.");
    var wrap = el("div"); p.appendChild(wrap);
    var st = status(p);
    var COLORS = ["#B08D3E", "#2F6F6A", "#31556E", "#7A4A5C"];
    function newGame() {
      wrap.innerHTML = ""; st.textContent = "";
      var set = shuffle(CONN_SETS)[0];
      var solved = [], mistakes = 0, selected = [];
      var solvedBox = el("div"); wrap.appendChild(solvedBox);
      var grid = el("div", "apn-conn"); wrap.appendChild(grid);
      var all = shuffle(set.reduce(function (a, g) { return a.concat(g[1]); }, []));
      var btns = {};
      all.forEach(function (w) {
        var b = el("button", null, w); b.type = "button";
        b.addEventListener("click", function () {
          var i = selected.indexOf(w);
          if (i >= 0) { selected.splice(i, 1); b.classList.remove("sel"); }
          else if (selected.length < 4) { selected.push(w); b.classList.add("sel"); }
        });
        btns[w] = b; grid.appendChild(b);
      });
      var row = el("div", "apn-actions");
      var submit = el("button", "apn-btn", "Submit four"); submit.type = "button";
      submit.addEventListener("click", function () {
        if (selected.length !== 4) { st.textContent = "Pick exactly four words."; return; }
        var hit = set.filter(function (g) {
          return solved.indexOf(g[0]) < 0 &&
            g[1].every(function (w) { return selected.indexOf(w) >= 0; });
        })[0];
        if (hit) {
          solved.push(hit[0]);
          var bar = el("div", "apn-group", hit[0] + ": " + hit[1].join(", "));
          bar.style.background = COLORS[solved.length - 1];
          solvedBox.appendChild(bar);
          hit[1].forEach(function (w) { btns[w].remove(); });
          selected = [];
          st.textContent = solved.length === 4
            ? "All four groups found." + win("connections")
            : "That's a group. " + (4 - solved.length) + " to go.";
        } else {
          mistakes++;
          var oneAway = set.some(function (g) {
            return solved.indexOf(g[0]) < 0 &&
              g[1].filter(function (w) { return selected.indexOf(w) >= 0; }).length === 3;
          });
          st.textContent = mistakes >= 4
            ? "Out of mistakes — tap New puzzle to try another set."
            : (oneAway ? "One away. " : "Not a group. ") + (4 - mistakes) + " mistakes left.";
          if (mistakes >= 4) submit.disabled = true;
        }
      });
      row.appendChild(submit);
      wrap.appendChild(row);
    }
    newGame();
    againBtn(p, "New puzzle", newGame);
  }

  /* ---------------- Memory Match (unique artwork) ---------------- */
  var ART = [
    ["Moon", '<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#23304D"/><path d="M68 18a34 34 0 1 0 14 52A40 40 0 0 1 68 18z" fill="#F3D98B"/><circle cx="28" cy="26" r="3" fill="#fff"/><circle cx="82" cy="24" r="2.4" fill="#fff"/><circle cx="76" cy="82" r="2.6" fill="#fff"/></svg>'],
    ["Teapot", '<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#EFE3CC"/><ellipse cx="50" cy="60" rx="27" ry="21" fill="#2F6F6A"/><path d="M24 55 8 44l4 16z" fill="#2F6F6A"/><path d="M76 50q16 4 8 18" fill="none" stroke="#2F6F6A" stroke-width="7"/><rect x="43" y="34" width="14" height="8" rx="3" fill="#B08D3E"/><path d="M40 28q4-7 0-13M56 28q4-7 0-13" stroke="#B08D3E" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>'],
    ["Key", '<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#3A2E28"/><circle cx="36" cy="36" r="17" fill="none" stroke="#D9BE7A" stroke-width="8"/><path d="M48 48 82 82M68 68l10-4M77 77l10-4" stroke="#D9BE7A" stroke-width="8" stroke-linecap="round"/></svg>'],
    ["Lighthouse", '<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#BFD9D4"/><path d="M42 92 47 34h10l5 58z" fill="#FAF5EA"/><path d="M45 58h14l1.5 13h-17zM46.5 38h11l1 10h-13z" fill="#B5503C"/><rect x="45" y="24" width="14" height="10" fill="#2E2A26"/><path d="M59 29 92 18v18zM45 29 12 18v18z" fill="#F3D98B" opacity=".85"/><path d="M0 92q16-8 32 0t34 0 34 0v8H0z" fill="#2F6F6A"/></svg>'],
    ["Leaf", '<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#E7EFEA"/><path d="M78 16C40 20 20 42 22 80c38-2 58-24 56-64z" fill="#4E7D4A"/><path d="M28 74C44 52 58 36 74 24" stroke="#DCE8CF" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M22 80q-4 6-8 8" stroke="#4E7D4A" stroke-width="5" fill="none" stroke-linecap="round"/></svg>'],
    ["Violin", '<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#EFE3CC"/><path d="M38 78a17 15 0 1 1 12-24 13 12 0 1 1 14 8 15 14 0 1 1-26 16z" fill="#9A5A2E"/><path d="M58 46 84 14" stroke="#5C3A1E" stroke-width="6" stroke-linecap="round"/><circle cx="86" cy="12" r="6" fill="#5C3A1E"/><path d="M44 66q-4 8 3 12M60 58q6 6 2 12" stroke="#3A2412" stroke-width="3" fill="none"/></svg>'],
    ["Compass", '<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#E8DFC8"/><circle cx="50" cy="50" r="36" fill="#FAF5EA" stroke="#B08D3E" stroke-width="6"/><path d="M50 20 58 50 50 80 42 50z" fill="#B5503C"/><path d="M20 50h60" stroke="#2F6F6A" stroke-width="4"/><circle cx="50" cy="50" r="6" fill="#2E2A26"/></svg>'],
    ["Butterfly", '<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#EFE7F2"/><ellipse cx="32" cy="36" rx="20" ry="15" fill="#7A5C8E" transform="rotate(-24 32 36)"/><ellipse cx="68" cy="36" rx="20" ry="15" fill="#7A5C8E" transform="rotate(24 68 36)"/><ellipse cx="34" cy="66" rx="16" ry="13" fill="#B08D3E" transform="rotate(20 34 66)"/><ellipse cx="66" cy="66" rx="16" ry="13" fill="#B08D3E" transform="rotate(-20 66 66)"/><rect x="46" y="28" width="8" height="46" rx="4" fill="#2E2A26"/><path d="M48 28q-10-14-18-14M52 28q10-14 18-14" stroke="#2E2A26" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>'],
    ["Candle", '<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#2E2A26"/><path d="M50 12q12 16 0 28-12-12 0-28z" fill="#F3B84B"/><path d="M50 24q6 8 0 15-6-7 0-15z" fill="#FAF5EA"/><rect x="38" y="44" width="24" height="42" rx="4" fill="#FAF5EA"/><path d="M38 52q6 8 12 0t12 0v-8H38z" fill="#E8DFC8"/><ellipse cx="50" cy="90" rx="24" ry="5" fill="#B08D3E"/></svg>'],
    ["Owl", '<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#DCE8CF"/><ellipse cx="50" cy="56" rx="28" ry="34" fill="#7A5A3A"/><circle cx="39" cy="46" r="11" fill="#FAF5EA"/><circle cx="61" cy="46" r="11" fill="#FAF5EA"/><circle cx="39" cy="46" r="5" fill="#2E2A26"/><circle cx="61" cy="46" r="5" fill="#2E2A26"/><path d="M46 58h8l-4 7z" fill="#E8A33D"/><path d="M30 30l-6-12 14 6M70 30l6-12-14 6" fill="#7A5A3A"/><ellipse cx="50" cy="74" rx="15" ry="13" fill="#EFE3CC"/></svg>']
  ];
  var ART2 = [
    ["Book", '<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#31556E"/><path d="M50 28c-8-7-20-8-30-4v52c10-4 22-3 30 4 8-7 20-8 30-4V24c-10-4-22-3-30 4z" fill="#FAF5EA"/><path d="M50 28v52" stroke="#B08D3E" stroke-width="4"/></svg>'],
    ["Flower", '<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#F6E7BC"/><g fill="#C46A8E"><circle cx="50" cy="28" r="14"/><circle cx="72" cy="44" r="14"/><circle cx="64" cy="68" r="14"/><circle cx="36" cy="68" r="14"/><circle cx="28" cy="44" r="14"/></g><circle cx="50" cy="48" r="13" fill="#E8A33D"/></svg>'],
    ["House", '<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#BFD9D4"/><path d="M18 52 50 22l32 30z" fill="#B5503C"/><rect x="28" y="50" width="44" height="36" fill="#FAF5EA"/><rect x="44" y="64" width="13" height="22" fill="#6E4A2F"/><rect x="32" y="58" width="10" height="10" fill="#F3D98B"/><rect x="60" y="58" width="10" height="10" fill="#F3D98B"/></svg>'],
    ["Star", '<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#23304D"/><path d="M50 14l10 24 26 3-19 17 6 26-23-14-23 14 6-26-19-17 26-3z" fill="#F3D98B"/></svg>'],
    ["Umbrella", '<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#E7EFEA"/><path d="M14 52a36 36 0 0 1 72 0q-9-8-18 0t-18 0-18 0-18 0z" fill="#B5503C"/><path d="M50 16v58a10 10 0 0 0 20 0" fill="none" stroke="#2E2A26" stroke-width="6" stroke-linecap="round"/></svg>'],
    ["Clock", '<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#EFE3CC"/><circle cx="50" cy="50" r="36" fill="#FAF5EA" stroke="#B08D3E" stroke-width="6"/><path d="M50 50V30M50 50l16 10" stroke="#2E2A26" stroke-width="6" stroke-linecap="round"/></svg>'],
    ["Tree", '<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#DCE8CF"/><circle cx="50" cy="38" r="27" fill="#357A4A"/><circle cx="32" cy="52" r="18" fill="#4E7D4A"/><circle cx="68" cy="52" r="18" fill="#4E7D4A"/><rect x="45" y="62" width="10" height="26" fill="#6E4A2F"/></svg>'],
    ["Gift", '<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="14" fill="#5C3A4A"/><rect x="24" y="42" width="52" height="44" fill="#2F6F6A"/><rect x="20" y="32" width="60" height="14" fill="#357A72"/><rect x="45" y="32" width="10" height="54" fill="#F3D98B"/><path d="M50 32c-16 2-20-18-8-18 8 0 8 12 8 18zm0 0c16 2 20-18 8-18-8 0-8 12-8 18z" fill="none" stroke="#F3D98B" stroke-width="5"/></svg>']
  ];
  function buildMemory(p) {
    how(p, "Eight pairs of artwork, sixteen cards. Flip two at a time and remember where each picture lives.");
    var wrap = el("div"); p.appendChild(wrap);
    var st = status(p);
    var setNo = 1;
    var packRow = el("div", "apn-packrow");
    [1, 2].forEach(function (n) {
      var b = el("button", n === 1 ? "sel" : "",
        n === 1 ? "Artwork Set 1" : (unlocked(1500) ? "Artwork Set 2" : "Set 2 · 1,500 pts"));
      b.type = "button";
      b.disabled = n === 2 && !unlocked(1500);
      b.addEventListener("click", function () {
        setNo = n;
        packRow.querySelectorAll("button").forEach(function (x) { x.classList.remove("sel"); });
        b.classList.add("sel");
        newGame();
      });
      packRow.appendChild(b);
    });
    p.insertBefore(packRow, wrap);
    function newGame() {
      wrap.innerHTML = ""; st.textContent = "";
      var picks = shuffle(setNo === 2 ? ART2 : ART).slice(0, 8);
      var deck = shuffle(picks.concat(picks));
      var grid = el("div", "apn-mem");
      var up = [], matched = 0, moves = 0, lock = false;
      deck.forEach(function (art) {
        var b = el("button", null, "✦"); b.type = "button";
        b.setAttribute("aria-label", "Face-down card");
        b.addEventListener("click", function () {
          if (lock || b.classList.contains("up")) return;
          b.classList.add("up"); b.innerHTML = art[1];
          b.setAttribute("aria-label", art[0]);
          up.push({ b: b, art: art });
          if (up.length < 2) return;
          moves++;
          if (up[0].art === up[1].art) {
            up.forEach(function (x) { x.b.classList.add("done"); });
            matched++; up = [];
            st.textContent = matched === 8
              ? "All eight pairs in " + moves + " moves." + win("memory")
              : matched + " of 8 pairs · " + moves + " moves";
          } else {
            lock = true;
            var pair = up; up = [];
            setTimeout(function () {
              pair.forEach(function (x) {
                x.b.classList.remove("up"); x.b.textContent = "✦";
              });
              lock = false;
            }, 850);
            st.textContent = matched + " of 8 pairs · " + moves + " moves";
          }
        });
        grid.appendChild(b);
      });
      wrap.appendChild(grid);
    }
    newGame();
    againBtn(p, "Shuffle & play again", newGame);
  }

  /* ---------------- Sliding Puzzle ---------------- */
  function buildSliding(p) {
    how(p, "Slide tiles into the empty space until 1–15 sit in order. Tap a tile next to the gap.");
    var wrap = el("div"); p.appendChild(wrap);
    var st = status(p);
    var SHADES = ["#2F6F6A","#357A72","#3E867B","#4A9384","#B08D3E","#BA9A4C","#C4A75C","#CEB46E",
      "#31556E","#3A627C","#456F89","#517D96","#7A4A5C","#875A6B","#966B7C"];
    function newGame() {
      wrap.innerHTML = ""; st.textContent = "";
      var tiles = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,0];
      var blank = 15, moves = 0;
      /* shuffle by legal slides so it is always solvable */
      for (var s = 0; s < 140; s++) {
        var opts = neighbors(blank);
        var t = opts[Math.floor(Math.random() * opts.length)];
        tiles[blank] = tiles[t]; tiles[t] = 0; blank = t;
      }
      var grid = el("div", "apn-slide");
      var btns = [];
      tiles.forEach(function (v, i) {
        var b = el("button", v ? "" : "blank", v ? String(v) : "");
        b.type = "button";
        if (v) b.style.background = "linear-gradient(145deg," + SHADES[v - 1] + ",#2E2A26)";
        b.addEventListener("click", function () { slide(i); });
        btns.push(b); grid.appendChild(b);
      });
      wrap.appendChild(grid);
      function neighbors(i) {
        var r = Math.floor(i / 4), c = i % 4, out = [];
        if (r > 0) out.push(i - 4);
        if (r < 3) out.push(i + 4);
        if (c > 0) out.push(i - 1);
        if (c < 3) out.push(i + 1);
        return out;
      }
      function slide(i) {
        if (neighbors(blank).indexOf(i) < 0) return;
        tiles[blank] = tiles[i]; tiles[i] = 0;
        paint(blank); paint(i); blank = i; moves++;
        var done = tiles.every(function (v, j) { return v === (j + 1) % 16; });
        st.textContent = done ? "In order, in " + moves + " moves." + win("sliding")
          : moves + " moves";
      }
      function paint(i) {
        var v = tiles[i], b = btns[i];
        b.textContent = v ? String(v) : "";
        b.className = v ? "" : "blank";
        b.style.background = v ? "linear-gradient(145deg," + SHADES[v - 1] + ",#2E2A26)" : "";
      }
    }
    newGame();
    againBtn(p, "Shuffle again", newGame);
  }

  /* ---------------- Who Am I? ---------------- */
  var WHO = [
    { name: "Marie Curie", clues: ["I was born in Warsaw in 1867.", "I coined the word “radioactivity.”", "I won Nobel Prizes in two different sciences."],
      opts: ["Marie Curie", "Ada Lovelace", "Rosalind Franklin", "Florence Nightingale"] },
    { name: "Leonardo da Vinci", clues: ["I filled notebooks with mirror writing.", "I painted a woman with a very famous smile.", "I sketched flying machines centuries early."],
      opts: ["Michelangelo", "Leonardo da Vinci", "Galileo", "Rembrandt"] },
    { name: "Harriet Tubman", clues: ["I escaped slavery in Maryland.", "I returned again and again to guide others north.", "They called me “Moses” of my people."],
      opts: ["Sojourner Truth", "Harriet Tubman", "Rosa Parks", "Ida B. Wells"] },
    { name: "The Eiffel Tower", clues: ["I was finished in Paris in 1889.", "I was meant to stand for only twenty years.", "I grow a little taller on hot days."],
      opts: ["Big Ben", "The Eiffel Tower", "The Colosseum", "The Statue of Liberty"] },
    { name: "A honeybee", clues: ["I communicate with a waggle dance.", "I visit around fifty flowers on one trip.", "My colony keeps one queen."],
      opts: ["A butterfly", "A hummingbird", "A honeybee", "A firefly"] },
    { name: "William Shakespeare", clues: ["I wrote around thirty-seven plays.", "I invented or popularized over 1,700 words.", "My theatre in London was called the Globe."],
      opts: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"] }
  ];
  function buildWho(p) {
    how(p, "Clues appear one at a time. Guess early for glory, or reveal them all — three people to name.");
    var wrap = el("div"); p.appendChild(wrap);
    var st = status(p);
    var order = shuffle(WHO), round = 0, score = 0;
    function next() {
      wrap.innerHTML = "";
      if (round >= 3) {
        wrap.appendChild(el("p", "apn-big", "You named " + score + " of 3."));
        st.textContent = (score >= 2 ? "Well deduced." : "Tricky ones today.") +
          win("whoami", 10 + score * 5);
        return;
      }
      var q = order[round], shown = 1;
      var list = el("ol", "apn-clues");
      wrap.appendChild(list);
      function paintClues() {
        list.innerHTML = "";
        q.clues.slice(0, shown).forEach(function (c) { list.appendChild(el("li", null, c)); });
      }
      paintClues();
      var moreRow = el("div", "apn-actions");
      var more = el("button", "apn-btn ghost", "Reveal another clue"); more.type = "button";
      more.addEventListener("click", function () {
        if (shown < q.clues.length) { shown++; paintClues(); }
        if (shown >= q.clues.length) more.disabled = true;
      });
      moreRow.appendChild(more); wrap.appendChild(moreRow);
      var opts = el("div", "apn-opts");
      shuffle(q.opts).forEach(function (name) {
        var b = el("button", "apn-opt", name); b.type = "button";
        b.addEventListener("click", function () {
          opts.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
          if (name === q.name) { b.classList.add("right"); score++; st.textContent = "Correct — " + q.name + "."; }
          else { b.classList.add("wrong"); st.textContent = "It was " + q.name + "."; }
          round++;
          setTimeout(next, 1500);
        });
        opts.appendChild(b);
      });
      wrap.appendChild(opts);
      st.textContent = "Person " + (round + 1) + " of 3";
    }
    next();
    againBtn(p, "Play again", function () { order = shuffle(WHO); round = 0; score = 0; next(); });
  }

  /* ---------------- Logic Detective ---------------- */
  var CASES = [
    { title: "The Missing Manuscript",
      clues: ["The manuscript vanished between 2 and 3 o'clock.",
        "Ada was in the garden all afternoon, seen by two neighbors.",
        "Ben's train did not arrive until 4 o'clock.",
        "Clara was alone in the library, and her coat pocket held the library key.",
        "The only door was locked from the library side."],
      q: "Who took the manuscript?", opts: ["Ada", "Ben", "Clara", "Nobody — it was misfiled"], a: "Clara",
      why: "Only Clara was inside, alone, with the key." },
    { title: "Three Houses on Elm Street",
      clues: ["The baker lives in the middle house.",
        "The teacher lives immediately left of the baker.",
        "The doctor does not live next to the teacher."],
      q: "Who lives in the right-hand house?", opts: ["The baker", "The teacher", "The doctor", "It cannot be known"], a: "The doctor",
      why: "Teacher, baker, then doctor — left to right." },
    { title: "The Four Teas",
      clues: ["Mia drinks neither the mint nor the ginger tea.",
        "Noah drinks the tea served in the blue cup, which is chamomile.",
        "Priya will only drink mint.",
        "Sam takes whatever is left."],
      q: "What does Mia drink?", opts: ["Mint", "Ginger", "Chamomile", "The remaining fourth tea"], a: "The remaining fourth tea",
      why: "Priya has mint, Noah chamomile, and Mia ruled out ginger too." },
    { title: "The Locked Studio",
      clues: ["Paint was still wet on one canvas at noon.",
        "Only June and Marco have studio keys.",
        "Marco was photographed across town all morning.",
        "June's shoes carried the same blue paint as the canvas."],
      q: "Who painted the canvas?", opts: ["Marco", "June", "A visitor", "Nobody"], a: "June",
      why: "Marco was away; June had the key and the paint." }
  ];
  function buildDetective(p) {
    how(p, "Read the case file, weigh every clue, and make your call. Three cases per sitting.");
    var wrap = el("div"); p.appendChild(wrap);
    var st = status(p);
    var order = shuffle(CASES), round = 0, score = 0;
    function next() {
      wrap.innerHTML = "";
      if (round >= 3) {
        wrap.appendChild(el("p", "apn-big", "Cases solved: " + score + " of 3."));
        st.textContent = (score >= 2 ? "Fine detective work." : "The clues were slippery today.") +
          win("detective", 10 + score * 5);
        return;
      }
      var c = order[round];
      wrap.appendChild(el("p", "apn-big", c.title));
      var list = el("ul", "apn-clues");
      c.clues.forEach(function (x) { list.appendChild(el("li", null, x)); });
      wrap.appendChild(list);
      wrap.appendChild(el("p", "apn-big", c.q));
      var opts = el("div", "apn-opts");
      c.opts.forEach(function (name) {
        var b = el("button", "apn-opt", name); b.type = "button";
        b.addEventListener("click", function () {
          opts.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
          if (name === c.a) { b.classList.add("right"); score++; st.textContent = "Solved. " + c.why; }
          else { b.classList.add("wrong"); st.textContent = "It was " + c.a + ". " + c.why; }
          round++;
          setTimeout(next, 2200);
        });
        opts.appendChild(b);
      });
      wrap.appendChild(opts);
      st.textContent = "Case " + (round + 1) + " of 3";
    }
    next();
    againBtn(p, "New cases", function () { order = shuffle(CASES); round = 0; score = 0; next(); });
  }

  /* ---------------- Adult Coloring ---------------- */
  function buildColoring(p) {
    how(p, "Pick a color, then tap any space in the design to fill it. No rules — make it yours.");
    var wrap = el("div"); p.appendChild(wrap);
    var st = status(p);
    var COLORS = ["#B5503C","#E8A33D","#F3D98B","#7FB069","#2F6F6A","#31556E","#7A5C8E","#C46A8E","#FAF5EA","#2E2A26"];
    var current = COLORS[4];
    var pal = el("div", "apn-palette");
    COLORS.forEach(function (col) {
      var b = el("button"); b.type = "button";
      b.style.background = col;
      b.setAttribute("aria-label", "Color " + col);
      if (col === current) b.classList.add("sel");
      b.addEventListener("click", function () {
        current = col;
        pal.querySelectorAll("button").forEach(function (x) { x.classList.remove("sel"); });
        b.classList.add("sel");
      });
      pal.appendChild(b);
    });
    wrap.appendChild(pal);
    var designNo = 1, painted = 0, svgBox = el("div");
    var packRow = el("div", "apn-packrow");
    [1, 2].forEach(function (n) {
      var b = el("button", n === 1 ? "sel" : "",
        n === 1 ? "Classic Mandala" : (unlocked(500) ? "Garden Bloom" : "Pack 2 · 500 pts"));
      b.type = "button";
      b.disabled = n === 2 && !unlocked(500);
      b.addEventListener("click", function () {
        designNo = n;
        packRow.querySelectorAll("button").forEach(function (x) { x.classList.remove("sel"); });
        b.classList.add("sel");
        drawDesign();
      });
      packRow.appendChild(b);
    });
    wrap.appendChild(packRow);
    wrap.appendChild(svgBox);
    var regions = "";
    for (var i = 0; i < 8; i++) {
      var a = i * 45;
      regions += '<path class="rg" d="M150 150 m0-108 a108 108 0 0 1 76 32 L150 150z" transform="rotate(' + a + ' 150 150)" fill="#fffdf7" stroke="#2E2A26" stroke-width="2.5"/>';
      regions += '<circle class="rg" cx="150" cy="62" r="17" transform="rotate(' + (a + 22) + ' 150 150)" fill="#fffdf7" stroke="#2E2A26" stroke-width="2.5"/>';
    }
    function drawDesign() {
      painted = 0; st.textContent = "";
      var extra = "";
      if (designNo === 2) {
        for (var k = 0; k < 12; k++) {
          extra += '<ellipse class="rg" cx="150" cy="46" rx="17" ry="30" transform="rotate(' +
            (k * 30) + ' 150 150)" fill="#fffdf7" stroke="#2E2A26" stroke-width="2.5"/>';
        }
        extra += '<circle class="rg" cx="150" cy="150" r="58" fill="#fffdf7" stroke="#2E2A26" stroke-width="2.5"/>';
      }
      svgBox.innerHTML = '<svg class="apn-art" viewBox="0 0 300 300" role="img" aria-label="Coloring design">' +
        '<circle cx="150" cy="150" r="142" fill="#fffdf7" stroke="#B08D3E" stroke-width="4"/>' +
        (designNo === 2 ? extra : regions) +
        '<circle class="rg" cx="150" cy="150" r="42" fill="#fffdf7" stroke="#2E2A26" stroke-width="2.5"/>' +
        '<circle class="rg" cx="150" cy="150" r="20" fill="#fffdf7" stroke="#2E2A26" stroke-width="2.5"/></svg>';
      svgBox.querySelectorAll(".rg").forEach(function (r) {
        r.style.cursor = "pointer";
        r.addEventListener("click", function () {
          if (r.getAttribute("fill") === "#fffdf7") painted++;
          r.setAttribute("fill", current);
          st.textContent = painted >= 10 ? "Coming to life. Keep going as long as you like." + win("coloring")
            : painted + " spaces colored";
        });
      });
    }
    drawDesign();
    againBtn(p, "Start fresh", drawDesign);
  }

  /* ---------------- Jigsaw ---------------- */
  function buildJigsaw(p) {
    how(p, "The picture is cut into nine tiles. Tap one tile, then another, to swap them until the scene is whole.");
    var wrap = el("div"); p.appendChild(wrap);
    var st = status(p);
    var scene = "data:image/svg+xml," + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">' +
      '<rect width="300" height="300" fill="#BFD9D4"/>' +
      '<circle cx="228" cy="62" r="34" fill="#F3B84B"/>' +
      '<path d="M0 210 90 110l70 70 60-55 80 85v90H0z" fill="#4E7D4A"/>' +
      '<path d="M0 252q50-22 100 0t100 0 100 0v48H0z" fill="#2F6F6A"/>' +
      '<path d="M52 210v-58h52v58z" fill="#FAF5EA"/><path d="M44 154 78 122l34 32z" fill="#B5503C"/>' +
      '<rect x="70" y="176" width="16" height="34" fill="#6E4A2F"/>' +
      '<circle cx="196" cy="176" r="30" fill="#357A4A"/><rect x="191" y="196" width="10" height="34" fill="#6E4A2F"/>' +
      '<path d="M30 60q14-12 28 0M74 44q12-10 24 0" stroke="#2E2A26" stroke-width="4" fill="none" stroke-linecap="round"/></svg>');
    var scene2 = "data:image/svg+xml," + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300">' +
      '<rect width="300" height="300" fill="#F2C894"/><circle cx="150" cy="150" r="52" fill="#E8734A"/>' +
      '<rect y="188" width="300" height="112" fill="#31556E"/>' +
      '<path d="M0 210q40-16 80 0t80 0 80 0 60 0v14H0z" fill="#2F6F6A"/>' +
      '<path d="M196 188l14-92h22l12 92z" fill="#FAF5EA"/><path d="M202 140h34l4 26h-42z" fill="#B5503C"/>' +
      '<rect x="204" y="82" width="22" height="16" fill="#2E2A26"/>' +
      '<path d="M40 70q14-12 28 0M86 48q12-10 24 0" stroke="#2E2A26" stroke-width="4" fill="none" stroke-linecap="round"/></svg>');
    var sceneNo = 1;
    var packRow = el("div", "apn-packrow");
    [1, 2].forEach(function (n) {
      var b = el("button", n === 1 ? "sel" : "",
        n === 1 ? "Cottage Scene" : (unlocked(1500) ? "Sunset Lighthouse" : "Pack 2 · 1,500 pts"));
      b.type = "button";
      b.disabled = n === 2 && !unlocked(1500);
      b.addEventListener("click", function () {
        sceneNo = n;
        packRow.querySelectorAll("button").forEach(function (x) { x.classList.remove("sel"); });
        b.classList.add("sel");
        newGame();
      });
      packRow.appendChild(b);
    });
    p.insertBefore(packRow, wrap);
    function newGame() {
      wrap.innerHTML = ""; st.textContent = "";
      var order = shuffle([0,1,2,3,4,5,6,7,8]);
      var grid = el("div", "apn-jig");
      var btns = [], sel = -1, moves = 0;
      function paint() {
        order.forEach(function (tile, i) {
          btns[i].style.backgroundImage = "url(\"" + (sceneNo === 2 ? scene2 : scene) + "\")";
          btns[i].style.backgroundPosition =
            (tile % 3) * 50 + "% " + Math.floor(tile / 3) * 50 + "%";
        });
      }
      order.forEach(function (_, i) {
        var b = el("button"); b.type = "button";
        b.setAttribute("aria-label", "Puzzle tile " + (i + 1));
        b.addEventListener("click", function () {
          if (sel < 0) { sel = i; b.classList.add("sel"); return; }
          if (sel !== i) {
            var t = order[sel]; order[sel] = order[i]; order[i] = t;
            moves++; paint();
            var done = order.every(function (v, j) { return v === j; });
            st.textContent = done ? "Picture complete in " + moves + " swaps." + win("jigsaw")
              : moves + " swaps";
          }
          btns[sel].classList.remove("sel"); sel = -1;
        });
        btns.push(b); grid.appendChild(b);
      });
      wrap.appendChild(grid);
      paint();
    }
    newGame();
    againBtn(p, "Shuffle again", newGame);
  }

  var BUILDERS = {
    sudoku: buildSudoku, sequence: buildSequence, wordsearch: buildWordSearch,
    connections: buildConnections, memory: buildMemory, sliding: buildSliding,
    whoami: buildWho, detective: buildDetective, coloring: buildColoring, jigsaw: buildJigsaw
  };

  renderDaily();
  renderRewards();
})();
