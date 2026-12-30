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
    ".apn-cat.open .apn-chev,.apn-rewards.open .apn-chev{transform:rotate(180deg)}",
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
    ".apn-cell.pick{background:#BFE0D6;border-color:var(--teal);box-shadow:inset 0 0 0 2px var(--teal)}",
    ".apn-ws{touch-action:none;-webkit-user-select:none;user-select:none;width:min(100%,520px)}",
    ".apn-ws .apn-cell{min-width:0;width:100%;padding:0}",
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
    ".apn-sudoku .apn-cell.wrong{background:#F8D2CC;color:#A61C12;font-weight:800}",
    ".apn-sudoku .apn-cell.wrong.sel{background:#F3B7AE;box-shadow:inset 0 0 0 3px #C0392B}",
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
    ".apn-mem{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;width:min(100%,440px);margin:0 auto;position:static;clear:both}",
    ".apn-mem button{min-width:0;width:100%;aspect-ratio:1;border-radius:15px;border:2px solid var(--gold2);background:linear-gradient(145deg,#2F6F6A,#234F4B);cursor:pointer;padding:5px;color:#F3E3B3;font-family:Georgia,serif;font-size:1.3rem;overflow:hidden}",
    ".apn-mem button.up{background:#fffdf7}",
    ".apn-mem button.done{background:#F6E7BC;border-color:var(--gold)}",
    ".apn-mem svg,.apn-mem img{width:100%;height:100%;display:block;object-fit:cover;border-radius:10px}",
    "@media(max-width:480px){.apn-mem{gap:6px}.apn-mem button{padding:3px;border-radius:12px}.apn-how{margin-bottom:10px}}",
    ".apn-slide{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;max-width:400px;margin:0 auto}",
    ".apn-slide button{aspect-ratio:1;border-radius:13px;border:2px solid var(--gold2);font-family:Georgia,serif;font-weight:800;font-size:1.35rem;color:#fff;cursor:pointer}",
    ".apn-slide button.blank{background:transparent;border-style:dashed;box-shadow:none}",
    ".apn-conn{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:520px;margin:0 auto}",
    "@media(max-width:480px){.apn-conn{grid-template-columns:repeat(2,1fr)}}",
    ".apn-conn button{min-height:56px;border-radius:13px;border:2px solid #D8CBA9;background:#fff;font-weight:800;color:var(--char);cursor:pointer;padding:8px 5px}",
    ".apn-conn button.sel{background:#2E2A26;color:#FAF5EA;border-color:#2E2A26}",
    ".apn-conn button.hinted{border-color:#C6A24B;box-shadow:0 0 0 3px rgba(198,162,75,.5)}",
    ".apn-group{max-width:520px;margin:0 auto 8px;border-radius:13px;padding:11px;text-align:center;font-weight:800;color:#fff}",
    ".apn-palette{display:flex;gap:9px;justify-content:center;flex-wrap:wrap;margin-bottom:14px}",
    ".apn-palette button{width:44px;height:44px;border-radius:50%;border:3px solid #D8CBA9;cursor:pointer;padding:0}",
    ".apn-palette button.sel{border-color:var(--char);transform:scale(1.12)}",
    ".apn-art{display:block;max-width:420px;width:100%;margin:0 auto}",
    ".apn-jig{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;max-width:420px;margin:0 auto}",
    ".apn-jig button{aspect-ratio:1;border:2px solid #fff;border-radius:10px;cursor:pointer;padding:0;background-size:300% 300%}",
    ".apn-jig button.sel{outline:4px solid var(--gold)}",
    ".apn-rewards{border:2px solid #B08D3E;background:linear-gradient(160deg,#F8EFF5,#EFE2EE);border-radius:18px;padding:0;margin:0 0 14px;overflow:hidden;box-shadow:0 8px 20px rgba(67,48,79,.22)}",
    ".apn-rewards .apn-cat-head{background:linear-gradient(90deg,#43304F,#5C4066);color:#FAF5EA}",
    ".apn-rewards .apn-cat-head span{color:#E9D8EF}",
    ".apn-rewards .apn-cat-head strong{color:#F3E3B3}",
    ".apn-rewards .apn-chev{color:#D9BE7A}",
    ".apn-rewards-body{padding:16px}",
    ".apn-rewards .apn-reward{border-top-color:#D8C3DC}",
    ".apn-rewards .apn-progress{background:#E2CFE4}",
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
    ".apn-pickerrow{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:0 0 8px}",
    ".apn-pickerrow select{border:2px solid var(--teal2);background:#fff;color:var(--teal);border-radius:999px;padding:8px 12px;font-weight:800;font-size:.95rem;cursor:pointer;max-width:100%}",
    ".apn-locknote{text-align:center;font-weight:700;color:#6B6252;font-size:.88rem;margin:0 0 13px;line-height:1.4}",
    ".apn-color-box{max-width:460px;margin:0 auto}",
    ".apn-color-canvas{display:block;width:100%;height:auto;background:#fff;border:2px solid #E3D7BE;border-radius:14px;box-shadow:0 8px 20px rgba(46,42,38,.18);touch-action:manipulation;cursor:pointer}",
    ".apn-fs{position:fixed;inset:0;z-index:9999;display:none;flex-direction:column;background:#FAF5EA}",
    ".apn-fs-head{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:12px 14px;background:linear-gradient(90deg,#2E2A26,#234F4B);color:#F3E3B3}",
    ".apn-fs-head strong{font-family:Georgia,serif;font-size:1.2rem}",
    ".apn-fs-tools{display:flex;gap:7px;flex-wrap:wrap}",
    ".apn-fs-tools button{border:2px solid #D9BE7A;background:transparent;color:#FAF5EA;border-radius:999px;padding:7px 14px;font-weight:800;cursor:pointer;font-size:.95rem}",
    ".apn-fs-stage{flex:1;overflow:hidden;touch-action:none;position:relative;background:#EFE7D3}",
    ".apn-fs-inner{transform-origin:0 0;width:min(100%,calc((100dvh - 210px)*0.8));margin:0 auto}",
    ".apn-fs-inner .apn-color-canvas{border:0;border-radius:0;box-shadow:none;touch-action:none}",
    ".apn-fs-foot{padding:12px 14px 8px;background:#FAF5EA;border-top:2px solid #E3D7BE}",
    ".apn-fs-foot .apn-palette{margin-bottom:6px}",
    ".apn-fs-hint{text-align:center;margin:0 0 4px;font-weight:700;color:#6B6252;font-size:.88rem}",
    "@media(prefers-color-scheme:dark){.apn{--cream:#26221C;--char:#F0E7D3}.apn-panel{background:#211D17}.apn-cell,.apn-opt,.apn-conn button,.apn-pad button{background:#2C2720;color:#F0E7D3}.apn-cat-head{background:linear-gradient(90deg,#332B1E,#22332F);color:#F0E7D3}.apn-how{color:#CBBFA4}.apn-sudoku{background:#211D17}.apn-sudoku .apn-cell{background:#2C2720}.apn-sudoku .apn-cell.alt{background:#26332F}.apn-sudoku .apn-cell.given{background:#3A3220;color:#F2D492}.apn-sudoku .apn-cell.alt.given{background:#443A24}.apn-sudoku-pad button{background:#2C2720}.apn-sudoku .apn-cell.wrong{background:#5A2620;color:#FFB3A7}.apn-sudoku .apn-cell.wrong.sel{background:#6E2E26;box-shadow:inset 0 0 0 3px #FF8A7A}.apn-rewards{background:linear-gradient(160deg,#33253D,#2A1F33)}.apn-rewards p{color:#E4D6EA}.apn-rewards .apn-reward small{color:#C9B4D2}.apn-rewards .apn-reward{border-top-color:#4E3A5C}.apn-rewards .apn-progress{background:#4E3A5C}.apn-pickerrow select{background:#2C2720;color:#F0E7D3}.apn-locknote{color:#CBBFA4}}"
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
      { id: "sliding", name: "Sliding Puzzle", sub: "Starts easy, gets harder", icon: "slide", bg: "linear-gradient(135deg,#7A4A3A,#C07A4A)" }
    ]},
    { id: "mystery", name: "Strategy & Mystery Games", sub: "Clues, cases & deduction", games: [
      { id: "whoami", name: "Who Am I?", sub: "Name them from the clues", icon: "who", bg: "linear-gradient(135deg,#2E2A26,#5C5546)" },
      { id: "detective", name: "The Logic Detective", sub: "90 cases · 3 rounds", icon: "detective", bg: "linear-gradient(135deg,#5C3A4A,#8E5C6E)" }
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
  /* Daily Challenge pays 100 (below); every game pays at most
     10 points once a day, so rewards take about a month. */
  var GAME_POINTS = { sudoku: 10, sequence: 10, wordsearch: 10, connections: 10,
    memory: 10, sliding: 10, whoami: 10, detective: 10, coloring: 10, jigsaw: 10 };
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
        if (isFinite(v) && v > 0) out.events[k] =
          Math.min(v, k.indexOf("game:") === 0 ? 10 : 5000);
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
    var award = Math.min(10,
      overridePts != null ? overridePts : (GAME_POINTS[gameId] || 10));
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
  var rewardsOpen = false;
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
    rewardsBox.classList.toggle("open", rewardsOpen);
    var head = el("button", "apn-cat-head");
    head.type = "button";
    head.setAttribute("aria-expanded", rewardsOpen ? "true" : "false");
    var headLeft = el("span");
    headLeft.appendChild(el("strong", null, "Your points & rewards"));
    headLeft.appendChild(el("span", null,
      info.pts.toLocaleString() + " points · " + info.cur.name +
      " · tap to " + (rewardsOpen ? "close" : "open")));
    head.appendChild(headLeft);
    head.appendChild(el("span", "apn-chev", "⌄"));
    head.addEventListener("click", function () {
      rewardsOpen = !rewardsOpen;
      renderRewards();
    });
    rewardsBox.appendChild(head);
    var rewardsBody = el("div", "apn-rewards-body");
    rewardsBody.hidden = !rewardsOpen;
    rewardsBox.appendChild(rewardsBody);
    rewardsBody.appendChild(el("p", null,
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
    rewardsBody.appendChild(bar);
    rewardsBody.appendChild(el("p", null,
      "Earn: Daily Challenge 100 · each game 10 once a day · 7-day streak bonus 200. " +
      "Discount codes cannot be combined — one code per order."));
    rewardsBody.appendChild(rewardRow("500 points — Harder Coloring Pages",
      "The Detailed Bookshelf and Fairy Garden pages in Adult Coloring.", 500, null, 0));
    rewardsBody.appendChild(rewardRow("1,500 points — Jigsaw Pack 2 + Memory Set 2",
      "Five more rotating jigsaw pictures and a second set of Memory artwork.", 1500, null, 0));
    rewardsBody.appendChild(rewardRow("3,000 points — 10% off the gift shop",
      "Claim a one-time code for dimbrightideas.com. One code per order; " +
      "cannot be combined with other discounts.", 3000, "reward10", 10));
    rewardsBody.appendChild(rewardRow("5,000 points — 20% off the gift shop",
      "Claim a one-time code for dimbrightideas.com. One code per order; " +
      "cannot be combined with other discounts.", 5000, "reward20", 20));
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
          if (sel === i && b.textContent) { b.textContent = ""; b.classList.remove("wrong"); st.textContent = ""; return; }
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
          var wrong = n !== sol[Math.floor(sel / 9)][sel % 9];
          cells[sel].classList.toggle("wrong", wrong);
          check();
          if (wrong) st.textContent = "That number doesn't fit there — it's highlighted red.";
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
    how(p, "Twelve by twelve, words run forwards, backwards and diagonally. Drag across a word, or tap its first letter then its last letter.");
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
      var g = el("div", "apn-grid apn-ws");
      g.style.gridTemplateColumns = "repeat(12,minmax(0,1fr))";
      g.style.gap = "3px";
      var btns = [], first = null, found = {};
      var dragStart = null, dragEnd = null, dragging = false, dragMoved = false;
      function pathCells(a, b) {
        var straight = (a[0] === b[0] || a[1] === b[1] ||
          Math.abs(a[0] - b[0]) === Math.abs(a[1] - b[1]));
        if (!straight) return null;
        var dr = Math.sign(b[0] - a[0]), dc = Math.sign(b[1] - a[1]);
        var len = Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) + 1;
        var cells = [];
        for (var i = 0; i < len; i++) cells.push([a[0] + dr * i, a[1] + dc * i]);
        return cells;
      }
      function paintPick(a, b) {
        btns.forEach(function (x) { x.classList.remove("pick"); });
        var cells = a && b ? pathCells(a, b) : (a ? [a] : []);
        if (cells) cells.forEach(function (cell) {
          btns[cell[0] * N + cell[1]].classList.add("pick");
        });
      }
      function attempt(a, b) {
        var cells = pathCells(a, b);
        paintPick(null, null);
        first = null;
        if (!cells || cells.length < 3) {
          st.textContent = "Drag in a straight line across the whole word.";
          return;
        }
        var s = cells.map(function (cell) { return grid[cell[0]][cell[1]]; }).join("");
        var rev = s.split("").reverse().join("");
        var match = words.filter(function (w) {
          return (w === s || w === rev) && !found[w];
        })[0];
        if (match) {
          found[match] = true;
          placed[match].forEach(function (cell) {
            btns[cell[0] * N + cell[1]].classList.add("found");
          });
          wordEls[match].classList.add("found");
          var left = words.filter(function (w) { return placed[w] && !found[w]; }).length;
          st.textContent = left ? "Found " + match + ". " + left + " to go."
            : "Every word found. Lovely hunting." + win("wordsearch");
        } else {
          st.textContent = "Not one of the hidden words — try again.";
        }
      }
      function cellFromEvent(e) {
        var rect = g.getBoundingClientRect();
        if (!rect.width || !rect.height) return null;
        var c = Math.floor((e.clientX - rect.left) / rect.width * N);
        var r = Math.floor((e.clientY - rect.top) / rect.height * N);
        if (r < 0 || c < 0 || r >= N || c >= N) return null;
        return [r, c];
      }
      g.addEventListener("pointerdown", function (e) {
        var cell = cellFromEvent(e);
        if (!cell) return;
        e.preventDefault();
        try { g.setPointerCapture(e.pointerId); } catch (err) {}
        /* Second tap finishes a tap-tap selection. */
        if (first && (first[0] !== cell[0] || first[1] !== cell[1])) {
          attempt(first, cell);
          dragging = false; dragStart = null;
          return;
        }
        dragging = true; dragMoved = false;
        dragStart = cell; dragEnd = cell;
        paintPick(cell, cell);
      });
      g.addEventListener("pointermove", function (e) {
        if (!dragging || !dragStart) return;
        var cell = cellFromEvent(e);
        if (!cell) return;
        e.preventDefault();
        dragEnd = cell;
        if (cell[0] !== dragStart[0] || cell[1] !== dragStart[1]) dragMoved = true;
        paintPick(dragStart, cell);
      });
      function endDrag(e) {
        if (!dragging || !dragStart) return;
        var cell = cellFromEvent(e) || dragEnd || dragStart;
        dragging = false;
        if (dragMoved && (cell[0] !== dragStart[0] || cell[1] !== dragStart[1])) {
          attempt(dragStart, cell);
        } else {
          /* A plain tap: keep it as the first letter. */
          first = dragStart;
          paintPick(first, first);
          st.textContent = "Now tap the last letter, or drag across the word.";
        }
        dragStart = null; dragEnd = null;
      }
      g.addEventListener("pointerup", endDrag);
      g.addEventListener("pointercancel", function () {
        dragging = false; dragStart = null; paintPick(first, first);
      });
      for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) (function (r, c) {
        if (!grid[r][c]) grid[r][c] = letters[Math.floor(Math.random() * 26)];
        var b = el("button", "apn-cell", grid[r][c]); b.type = "button";
        b.style.fontSize = "clamp(.68rem,3vw,.95rem)"; b.style.borderRadius = "6px";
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
  /* Each group: [name, words, gentle hint clue] */
  var CONN_SETS = [
    [ ["Shades of gold", ["AMBER","HONEY","BRASS","WHEAT"], "Warm colors, like late sunlight."],
      ["Things with keys", ["PIANO","MAP","LOCK","TYPEWRITER"], "A key means something different for each one."],
      ["___ cake", ["PAN","CUP","CHEESE","SHORT"], "The same word can follow each of these."],
      ["Book parts", ["SPINE","COVER","INDEX","CHAPTER"], "You would find these in a printed book."] ],
    [ ["Tea words", ["STEEP","LEAF","CUP","SAUCER"], "Around a warm cup."],
      ["Garden tools", ["SPADE","HOSE","RAKE","TROWEL"], "Out in the yard."],
      ["___ light", ["MOON","CANDLE","SPOT","DAY"], "The same word can follow each of these."],
      ["Card games", ["BRIDGE","POKER","RUMMY","HEARTS"], "Played with a deck."] ],
    [ ["Shades of blue", ["NAVY","SKY","DENIM","TEAL"], "Cool colors."],
      ["Things that ring", ["BELL","PHONE","ALARM","CHIME"], "You can hear these."],
      ["___ house", ["LIGHT","GREEN","WARE","DOLL"], "The same word can follow each of these."],
      ["Baking words", ["FLOUR","YEAST","OVEN","DOUGH"], "For making bread and treats."] ]
  ];
  function buildConnections(p) {
    how(p, "Sixteen words, four hidden groups of four. Tap four words you think belong together, then submit. Stuck? Tap Hint — and groups you solve always stay solved.");
    var wrap = el("div"); p.appendChild(wrap);
    var st = status(p);
    var COLORS = ["#B08D3E", "#2F6F6A", "#31556E", "#7A4A5C"];
    function newGame() {
      wrap.innerHTML = ""; st.textContent = "";
      var set = shuffle(CONN_SETS)[0];
      var solved = [], selected = [];
      var hintGroup = null, hintLevel = 0;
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
      function clearHints() {
        Object.keys(btns).forEach(function (w) { btns[w].classList.remove("hinted"); });
      }
      var row = el("div", "apn-actions");
      var hintBtn = el("button", "apn-btn gold", "Hint"); hintBtn.type = "button";
      hintBtn.addEventListener("click", function () {
        if (solved.length === 4) return;
        /* Hints walk one unsolved group at a time, a little more
           each tap: clue, then 2 words, then 3, then all four. */
        if (!hintGroup || solved.indexOf(hintGroup[0]) >= 0) {
          hintGroup = set.filter(function (g) { return solved.indexOf(g[0]) < 0; })[0];
          hintLevel = 0;
        }
        hintLevel = Math.min(hintLevel + 1, 4);
        clearHints();
        if (hintLevel === 1) {
          st.textContent = "Hint: " + hintGroup[2];
          return;
        }
        var show = hintGroup[1].slice(0, hintLevel);
        show.forEach(function (w) { btns[w].classList.add("hinted"); });
        if (hintLevel < 4) {
          st.textContent = "Hint: " +
            show.slice(0, -1).join(", ") + " and " + show[show.length - 1] +
            " belong together.";
        } else {
          selected = hintGroup[1].slice();
          Object.keys(btns).forEach(function (w) {
            btns[w].classList.toggle("sel", selected.indexOf(w) >= 0);
          });
          st.textContent = "Hint: these four belong together — tap Submit four.";
        }
      });
      row.appendChild(hintBtn);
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
          if (hintGroup && hintGroup[0] === hit[0]) { hintGroup = null; hintLevel = 0; clearHints(); }
          selected = [];
          st.textContent = solved.length === 4
            ? "All four groups found." + win("connections")
            : "That's a group. " + (4 - solved.length) + " to go.";
        } else {
          /* No mistake limit and no restart: solved groups stay
             solved, however many tries the rest take. */
          var oneAway = set.some(function (g) {
            return solved.indexOf(g[0]) < 0 &&
              g[1].filter(function (w) { return selected.indexOf(w) >= 0; }).length === 3;
          });
          st.textContent = (oneAway ? "One away. " : "Not a group. ") +
            "Keep going — your solved groups stay put. Tap Hint if you're stuck.";
        }
      });
      row.appendChild(submit);
      wrap.appendChild(row);
    }
    newGame();
    againBtn(p, "New puzzle", newGame);
  }

  /* ---------------- Memory Match (unique artwork) ---------------- */
  /* Cute glossy 3D icons (dashboard style), cropped tiles served
     from dimbrightideas.com so the reader file stays small. */
  function memIcon(name, label) {
    return [label, '<img src="https://dimbrightideas.com/storybook-reader/memory-icons/' +
      name + '.svg" alt="' + label + '" loading="lazy" decoding="async" />'];
  }
  var ART = ["moon","teapot","key","lighthouse","leaf","violin","compass","butterfly"]
    .map(function (n) { return memIcon(n, n.charAt(0).toUpperCase() + n.slice(1)); });
  var ART2 = ["candle","owl","book","flower","house","star","umbrella","gift"]
    .map(function (n) { return memIcon(n, n.charAt(0).toUpperCase() + n.slice(1)); });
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

  /* ---------------- Sliding Puzzle ----------------
     Starts easy and gets a little harder each time it is solved:
     Levels 1-4 are a 3x3 board (tiles 1-8), Level 5 up is the full
     4x4 board (tiles 1-15), shuffled further at every level.
     The level is remembered on this device. Every shuffle is made
     of legal slides from the solved board, so every puzzle can
     always be solved. */
  var SLIDE_LEVELS = [
    { size: 3, steps: 10, minDist: 6 },
    { size: 3, steps: 18, minDist: 9 },
    { size: 3, steps: 30, minDist: 11 },
    { size: 3, steps: 50, minDist: 13 },
    { size: 4, steps: 20, minDist: 12 },
    { size: 4, steps: 35, minDist: 17 },
    { size: 4, steps: 55, minDist: 21 },
    { size: 4, steps: 80, minDist: 25 },
    { size: 4, steps: 110, minDist: 28 },
    { size: 4, steps: 140, minDist: 30 }
  ];
  function slideLevel() {
    var n = 1;
    try { n = parseInt(localStorage.getItem("apnSlidingLevelV1") || "1", 10) || 1; } catch (e) {}
    return Math.max(1, Math.min(SLIDE_LEVELS.length, n));
  }
  function buildSliding(p) {
    how(p, "Slide tiles into the empty space until the numbers sit in order. Tap a tile next to the gap. It starts easy — every puzzle you solve, the next one is a little harder.");
    var wrap = el("div"); p.appendChild(wrap);
    var st = status(p);
    var SHADES = ["#2F6F6A","#357A72","#3E867B","#4A9384","#B08D3E","#BA9A4C","#C4A75C","#CEB46E",
      "#31556E","#3A627C","#456F89","#517D96","#7A4A5C","#875A6B","#966B7C"];
    var level = slideLevel();
    var again = null, reset = null;
    function saveLevel() {
      try { localStorage.setItem("apnSlidingLevelV1", String(level)); } catch (e) {}
    }
    function newGame() {
      var cfg = SLIDE_LEVELS[level - 1], size = cfg.size, count = size * size;
      wrap.innerHTML = "";
      if (again) again.textContent = "Shuffle again";
      if (reset) reset.parentNode.style.display = level > 1 ? "" : "none";
      function neighbors(i) {
        var r = Math.floor(i / size), c = i % size, out = [];
        if (r > 0) out.push(i - size);
        if (r < size - 1) out.push(i + size);
        if (c > 0) out.push(i - 1);
        if (c < size - 1) out.push(i + 1);
        return out;
      }
      function distance(tiles) {
        var sum = 0;
        tiles.forEach(function (v, i) {
          if (v) sum += Math.abs(Math.floor(i / size) - Math.floor((v - 1) / size)) +
            Math.abs((i % size) - ((v - 1) % size));
        });
        return sum;
      }
      /* Shuffle by legal slides from the solved board (never undoing
         the slide before), so the puzzle is always solvable. Shuffle
         again if it landed too close to solved for this level. */
      var tiles, blank, tries = 0;
      do {
        tiles = [];
        for (var v = 1; v < count; v++) tiles.push(v);
        tiles.push(0);
        blank = count - 1;
        var prev = -1;
        for (var s = 0; s < cfg.steps; s++) {
          var opts = neighbors(blank).filter(function (t) { return t !== prev; });
          var t = opts[Math.floor(Math.random() * opts.length)];
          prev = blank;
          tiles[blank] = tiles[t]; tiles[t] = 0; blank = t;
        }
        tries++;
      } while (distance(tiles) < cfg.minDist && tries < 60);
      var moves = 0, solved = false;
      st.textContent = "Level " + level + " of " + SLIDE_LEVELS.length +
        (size === 3 ? " · tiles 1–8" : " · tiles 1–15") + " · 0 moves";
      var grid = el("div", "apn-slide");
      grid.style.gridTemplateColumns = "repeat(" + size + ",1fr)";
      grid.style.maxWidth = size === 3 ? "310px" : "400px";
      var btns = [];
      tiles.forEach(function (v, i) {
        var b = el("button", v ? "" : "blank", v ? String(v) : "");
        b.type = "button";
        if (v) b.style.background = "linear-gradient(145deg," + SHADES[v - 1] + ",#2E2A26)";
        b.addEventListener("click", function () { slide(i); });
        btns.push(b); grid.appendChild(b);
      });
      wrap.appendChild(grid);
      function slide(i) {
        if (solved || neighbors(blank).indexOf(i) < 0) return;
        tiles[blank] = tiles[i]; tiles[i] = 0;
        paint(blank); paint(i); blank = i; moves++;
        var done = tiles.every(function (v, j) { return v === (j + 1) % count; });
        if (!done) {
          st.textContent = "Level " + level + " · " + moves + (moves === 1 ? " move" : " moves");
          return;
        }
        solved = true;
        var msg = "Solved Level " + level + " in " + moves + " moves!" + win("sliding");
        if (level < SLIDE_LEVELS.length) {
          level++; saveLevel();
          msg += " Tap below for Level " + level + " — a little harder.";
          if (again) again.textContent = "Next puzzle — Level " + level;
        } else {
          msg += " That was the hardest level. Tap below to play it again.";
          if (again) again.textContent = "Play the hardest level again";
        }
        if (reset) reset.parentNode.style.display = level > 1 ? "" : "none";
        st.textContent = msg;
      }
      function paint(i) {
        var v = tiles[i], b = btns[i];
        b.textContent = v ? String(v) : "";
        b.className = v ? "" : "blank";
        b.style.background = v ? "linear-gradient(145deg," + SHADES[v - 1] + ",#2E2A26)" : "";
      }
    }
    newGame();
    again = againBtn(p, "Shuffle again", newGame);
    reset = againBtn(p, "Back to Level 1", function () {
      level = 1; saveLevel(); newGame();
    });
    reset.parentNode.style.display = level > 1 ? "" : "none";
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
    how(p, "Clues appear one at a time. Guess early for glory, or reveal them all — three to name.");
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
      st.textContent = "Clue " + (round + 1) + " of 3";
    }
    next();
    againBtn(p, "Play again", function () { order = shuffle(WHO); round = 0; score = 0; next(); });
  }

  /* ---------------- Logic Detective ----------------
     Dana's 90 cases (Dec 29): 3 progressive rounds x 10 sittings x
     3 cases. Round 1 The Investigator, Round 2 The Strategist,
     Round 3 The Master Detective. Finish a sitting to unlock the
     next; earlier sittings can be replayed any time. Progress is
     remembered on the device. */
  var DETECTIVE_ROUNDS = ["Round 1 — The Investigator", "Round 2 — The Strategist", "Round 3 — The Master Detective"];
  var DETECTIVE_CASES = [[[["The Gallery Opening",["Four guests arrived one at a time: Nina, Omar, Priya and Luis.","Omar arrived before Priya.","Nina arrived after Priya.","Luis arrived before Omar."],"Who arrived first?",["Nina","Omar","Priya","Luis"],"Luis","Luis was before Omar, who was before Priya, who was before Nina."],["The Missing Receipt",["A receipt was placed in one of four folders: blue, green, red or yellow.","It was not in the blue or yellow folder.","The green folder was checked and was empty."],"Where is the receipt?",["Blue","Green","Red","Yellow"],"Red","Blue and yellow are ruled out, and green is confirmed empty. Red is the only remaining folder."],["The Closing Checklist",["Three employees—Mara, Dev and Ellis—completed the closing tasks.","Dev finished before Mara.","Ellis finished after Mara."],"Who finished second?",["Mara","Dev","Ellis","Cannot be determined"],"Mara","The order is Dev, Mara, Ellis."]],[["The Wrong Label",["Four boxes contain mugs, books, cables and files, one item type per box.","The box marked Mugs contains books.","The box marked Books contains cables.","The box marked Cables contains files."],"What is in the box marked Files?",["Mugs","Books","Cables","Files"],"Mugs","The remaining item type, mugs, must be in the box marked Files."],["The Meeting Room",["Rooms A, B and C were booked for three meetings.","The budget meeting was not in A.","The hiring meeting was in C.","The client meeting used the only remaining room."],"Where was the budget meeting?",["A","B","C","Cannot be determined"],"B","Hiring used C, and budget could not use A, so budget used B."],["The Early Shipment",["Three parcels arrived at 9:00, 10:00 and 11:00, one at each time.","The blue parcel arrived before the red parcel.","The green parcel arrived after the red parcel."],"When did the red parcel arrive?",["9:00","10:00","11:00","Cannot be determined"],"10:00","The only order satisfying blue before red before green is blue at 9, red at 10 and green at 11."]],[["The Desk Assignment",["Ava, Ben and Cole each have a different desk: window, center or door.","Ben does not sit by the window.","Cole sits by the door."],"Where does Ava sit?",["Window","Center","Door","Cannot be determined"],"Window","Cole has the door; Ben cannot have the window, so Ben has center and Ava has window."],["The Recipe Cards",["Four recipe cards are stacked: soup, pasta, salad and pie.","Soup is directly above pasta.","Salad is directly below pie.","Pie is on top of the stack."],"Which card is at the bottom?",["Soup","Pasta","Salad","Pie"],"Pasta","Pie must be first, salad second; soup must be directly above pasta, filling third and fourth."],["The Returned Key",["A key was returned by one of four people: Jo, Kim, Lee or Max.","Jo was out of town that day.","Kim was working off-site all day.","Lee's signed log shows Lee returned a different key, not this one."],"Who returned the key?",["Jo","Kim","Lee","Max"],"Max","The clues eliminate Jo, Kim and Lee, leaving Max."]],[["The Print Queue",["Three reports printed in sequence: sales, staffing and inventory.","Staffing printed immediately after sales.","Inventory printed after staffing."],"Which report printed last?",["Sales","Staffing","Inventory","Cannot be determined"],"Inventory","Sales came first, staffing immediately after, and inventory after staffing."],["The Four Envelopes",["Four envelopes are labeled A, B, C and D.","The voucher is not in A or D.","Envelope B is empty."],"Where is the voucher?",["A","B","C","D"],"C","A and D are ruled out, and B is empty. It must be in C."],["The Training Order",["Safety training was completed before software training.","Customer training was completed after software training.","The three sessions were at different times."],"Which training was second?",["Safety","Software","Customer","Cannot be determined"],"Software","The required order is safety, software, customer."]],[["The Spare Key",["A spare key is in one of four drawers.","It is not in the top drawer or the bottom drawer.","The middle-left drawer has a label stating it is empty."],"Which drawer holds the key?",["Top","Middle-left","Middle-right","Bottom"],"Middle-right","Three drawers are eliminated, leaving middle-right."],["The Café Orders",["Three customers—Mia, Noah and Owen—each ordered a different drink: tea, coffee or juice.","Mia ordered tea.","Noah did not order coffee."],"What did Noah order?",["Tea","Coffee","Juice","Cannot be determined"],"Juice","Mia has tea, and Noah cannot have coffee. Since the three drinks are assigned once each, Noah must have juice."],["The Inspection List",["The roof was inspected before the wiring.","The plumbing was inspected after the wiring.","The exterior was inspected before the roof."],"What was inspected first?",["Roof","Wiring","Plumbing","Exterior"],"Exterior","Exterior precedes roof, roof precedes wiring, and wiring precedes plumbing."]],[["The Locker Mix-Up",["Lockers 1, 2 and 3 hold a coat, bag and umbrella, one item each.","The coat is not in locker 1.","The bag is in locker 3."],"Where is the umbrella?",["Locker 1","Locker 2","Locker 3","Cannot be determined"],"Locker 1","Bag is in 3 and coat cannot be 1, so coat is 2 and umbrella is 1."],["The Final Call",["Three calls were made at 10, 11 and noon.","The supplier call was before the client call.","The team call was after the client call."],"Which call was at 11?",["Supplier","Client","Team","Cannot be determined"],"Client","The order is supplier, client, team."],["The File Colors",["A contract, a map and a photograph are in red, blue and black folders, one each.","The map is in the black folder.","The contract is not in red."],"Which folder holds the photograph?",["Red","Blue","Black","Cannot be determined"],"Red","Map is black; contract cannot be red, so contract is blue and photograph red."]],[["The Last Table",["Four tables were assigned to four groups.","Group Cedar was assigned table 4.","Group Birch was assigned a lower-numbered table than Cedar.","Group Ash was assigned table 1."],"Which group was assigned table 1?",["Cedar","Birch","Ash","Cannot be determined"],"Ash","The clue explicitly assigns Ash to table 1."],["The Delivery Labels",["Three packages are labeled fragile, urgent and standard.","The fragile package is not the heaviest.","The urgent package is heavier than the standard package.","The fragile package is lighter than the urgent package."],"Which package is heaviest?",["Fragile","Urgent","Standard","Cannot be determined"],"Urgent","Urgent is heavier than standard and fragile; it is therefore heaviest."],["The Staff Parking",["Three staff members use spaces 1, 2 and 3.","Rita parks in space 1.","Sam parks in a higher-numbered space than Rita."],"Which space does Tori use?",["1","2","3","Cannot be determined"],"Cannot be determined","Rita has space 1, but Sam could have 2 or 3. Tori could therefore have 3 or 2."]],[["The Three Reports",["The sales report is completed before the audit report.","The audit report is completed before the staffing report."],"Which report is completed last?",["Sales","Audit","Staffing","Cannot be determined"],"Staffing","Staffing is after audit, which is after sales."],["The Supply Cabinet",["The printer paper is on a shelf above the envelopes.","The labels are on a shelf below the envelopes.","The three supplies occupy different shelves."],"Which supply is on the highest shelf?",["Paper","Envelopes","Labels","Cannot be determined"],"Paper","Paper is above envelopes, which are above labels."],["The Visitor Badge",["Four visitors receive badges numbered 11, 12, 13 and 14.","Milo receives a number higher than 12.","Nora receives badge 11.","Owen receives a number lower than Milo."],"Who receives badge 14?",["Milo","Nora","Owen","Cannot be determined"],"Cannot be determined","Milo could receive 13 or 14 while the remaining visitor assignments still satisfy the clues."]],[["The Package Shelf",["A parcel is on one of four shelves.","It is not on shelf 1 or shelf 4.","Shelf 2 contains a different parcel."],"Where is the parcel?",["Shelf 1","Shelf 2","Shelf 3","Shelf 4"],"Shelf 3","Shelves 1 and 4 are excluded and shelf 2 is occupied, leaving shelf 3."],["The Workstations",["Four analysts use desks A, B, C and D.","Jules uses desk A.","Kai does not use B or D.","Lena uses desk D."],"Which desk does Kai use?",["A","B","C","D"],"C","A and D are assigned; Kai cannot use B or D, leaving C."],["The Morning Tasks",["The calls are made before the emails are sent.","The emails are sent before the reports are filed.","All three tasks occur once."],"What happens second?",["Calls","Emails","Reports","Cannot be determined"],"Emails","The sequence is calls, emails, reports."]],[["The Museum Tickets",["Tickets numbered 21, 22, 23 and 24 are assigned one per visitor.","Rae has an even-numbered ticket.","Sol has ticket 21.","Tess has a number higher than Rae."],"Who has ticket 24?",["Rae","Sol","Tess","Cannot be determined"],"Tess","Sol has 21. Rae must have an even number and Tess must be higher; Rae cannot be 24, so Rae has 22 and Tess has 24."],["The Storage Bins",["A camera, tripod and microphone are stored in bins 1, 2 and 3, one each.","The camera is not in bin 1.","The tripod is in bin 3."],"Where is the microphone?",["Bin 1","Bin 2","Bin 3","Cannot be determined"],"Bin 1","Tripod is 3 and camera cannot be 1, so camera is 2 and microphone is 1."],["The Review Queue",["Three applications are reviewed in order: Chen, Diaz and Evans.","Diaz is reviewed after Chen.","Evans is reviewed after Diaz."],"Who is reviewed last?",["Chen","Diaz","Evans","Cannot be determined"],"Evans","The order is Chen, Diaz, Evans."]]],[[["The Conference Schedule",["Four sessions—Data, Design, Finance and Security—run in four consecutive slots.","Design is immediately after Data.","Finance is later than Design.","Security is not first."],"Which session is first?",["Data","Design","Finance","Security"],"Data","Data must precede Design, which precedes Finance. With four slots and Security not first, the only valid order is Data, Design, Finance, Security."],["The Inventory Variance",["A shop counted 48 notebooks on Monday.","It sold 13 notebooks on Tuesday and received a delivery of 9 on Wednesday.","The Thursday count was 44.","No notebooks were damaged or removed except through sales."],"How many notebooks were sold on Wednesday?",["0","4","9","Cannot be determined"],"0","48 - 13 + 9 = 44. The Thursday count is fully explained, so no Wednesday sales occurred."],["The Three Statements",["Exactly one of these statements is true.","A: The key is in Drawer 1.","B: The key is in Drawer 2.","C: The key is not in Drawer 1.","The key is in Drawer 1 or Drawer 3."],"Where is the key?",["Drawer 1","Drawer 2","Drawer 3","Cannot be determined"],"Drawer 3","If the key is in Drawer 1, A and C are both true. If it is in Drawer 2, B and C are both true. If it is in Drawer 3, only C is true. Thus Drawer 3."]],[["The Route Change",["A courier visits four stops: clinic, bank, studio and depot.","The bank is visited before the studio.","The clinic is visited after the depot.","The depot is visited before the bank."],"Which stop is visited first?",["Clinic","Bank","Studio","Depot"],"Depot","Depot precedes bank, bank precedes studio, and clinic follows depot. Depot is the only stop constrained to precede bank and clinic."],["The Budget Review",["A project budget is $12,000.","Equipment costs $3,500 and travel costs $1,800.","Training costs twice as much as travel.","The remaining budget is assigned to software."],"How much is assigned to software?",["$2,600","$3,100","$3,600","$4,100"],"$3,100","Training is $3,600. Total known costs are $8,900, leaving $3,100."],["The Shift Swap",["Four staff members—Rae, Sol, Tia and Uma—each work a different shift: 8, 9, 10 or 11 a.m.","Rae starts earlier than Tia.","Sol starts at 11 a.m.","Uma starts immediately before Rae."],"What time does Tia start?",["9 a.m.","10 a.m.","11 a.m.","Cannot be determined"],"10 a.m.","Sol is 11. Uma-Rae must occupy consecutive earlier slots; the only available pair is 8 and 9, so Tia starts at 10."]],[["The Duplicate Invoice",["Invoices 204, 205, 206 and 207 were issued on four consecutive days, one per day.","Invoice 206 was issued the day after 205.","Invoice 204 was issued before 205.","Invoice 207 was issued after 206."],"Which invoice was issued first?",["204","205","206","207"],"204","The sequence is 204, 205, 206, 207."],["The Locked Cabinet",["A cabinet code has three different digits selected from 2, 4, 6 and 8.","The first digit is twice the last digit.","The middle digit is 6.","The code uses only the listed digits."],"What is the code?",["842","864","462","684"],"864","The first digit must be 8 and the last 4. The middle digit is 6, giving 864."],["The Product Launch",["Four tasks are ordered: testing, approval, packaging and launch.","Testing happens before approval.","Packaging happens after approval.","Launch happens after packaging."],"What must happen immediately before launch?",["Testing","Approval","Packaging","Cannot be determined"],"Packaging","Launch follows packaging; with the four-step chain, packaging is immediately before launch."]],[["The Expense Report",["Four expenses are $24, $30, $40 and $50, each used once.","The hotel expense is the largest.","Parking costs $24.","The meal costs $10 more than the taxi."],"What is the meal expense?",["$30","$40","$50","Cannot be determined"],"$40","After hotel ($50) and parking ($24), the remaining values are $30 and $40. Meal is $10 more than taxi, so meal is $40."],["The Four-Day Review",["Four reviews occur Monday through Thursday, one per day.","The compliance review is before the vendor review.","The data review is immediately after compliance.","The staffing review is later than vendor."],"Which review is on Tuesday?",["Compliance","Data","Vendor","Staffing"],"Data","Compliance must be Monday because data immediately follows it and vendor must follow compliance; the only sequence is compliance, data, vendor, staffing."],["The Stock Reconciliation",["Opening stock was 125 units.","The company received 38 units.","It shipped 47 units.","The closing count was 111 units.","No other stock movement occurred."],"How many units are unaccounted for?",["0","5","10","15"],"5","125 + 38 - 47 = 116 expected. Actual is 111, so 5 units are unaccounted for."]],[["The Three Locks",["One key opens one of three locks.","Key X does not open Lock 1.","Key Y opens Lock 3.","Key Z does not open Lock 2.","Each key opens a different lock."],"Which key opens Lock 1?",["X","Y","Z","Cannot be determined"],"Z","Y opens 3. X cannot open 1, so X opens 2 and Z opens 1."],["The Candidate Ranking",["Four candidates—A, B, C and D—finish a test in different positions.","A finishes ahead of C.","B finishes behind C.","D finishes ahead of A."],"Who finishes first?",["A","B","C","D"],"D","D is ahead of A, A ahead of C, and C ahead of B. D is first."],["The Cash Drawer",["A drawer should contain $460.","The counted bills total $320.","Coins total $85.","A sealed envelope contains the remaining cash."],"How much is in the envelope?",["$45","$55","$65","$75"],"$55","460 - 320 - 85 = 55."]],[["The Room Allocation",["Rooms 1–4 are assigned to Legal, Sales, IT and HR, one department each.","IT is in Room 4.","Legal is in a lower-numbered room than Sales.","HR is not in Room 1."],"Which department is in Room 1?",["Legal","Sales","IT","HR"],"Legal","IT is 4. Legal must be before Sales, and HR cannot be 1. The only possible first department is Legal."],["The Shipment Sequence",["Crates A, B, C and D leave in four consecutive time slots.","B leaves immediately after D.","A leaves before D.","C leaves after B."],"Which crate leaves third?",["A","B","C","D"],"B","A must be before D, and B immediately after D, C after B. The order is A, D, B, C."],["The Error Pattern",["A system flags records with either a missing date or a duplicate ID.","Record 17 has a date and a unique ID.","Record 18 has no date but a unique ID.","Record 19 has a date and a duplicate ID."],"Which record is flagged for both reasons?",["17","18","19","None"],"None","Record 18 has only a missing date; 19 has only a duplicate ID; 17 has neither. None has both."]],[["The Four Statements",["Exactly one statement is true.","A: The pass is in drawer 1.","B: The pass is in drawer 2.","C: The pass is not in drawer 1.","The pass is in drawer 1, 2 or 3."],"Where is the pass?",["Drawer 1","Drawer 2","Drawer 3","Cannot be determined"],"Drawer 3","In drawer 1, A and C are both true. In drawer 2, B and C are both true. In drawer 3, only C is true. Thus drawer 3."],["The Delivery Costs",["Three deliveries cost $18, $24 and $30.","The express delivery costs more than standard.","The overnight delivery costs $6 more than express."],"What is the overnight cost?",["$18","$24","$30","Cannot be determined"],"$30","Overnight is $6 more than express, and express is more than standard. Thus overnight is the largest, $30."],["The Audit Team",["Five auditors each review one different file.","Inez reviews before Jon.","Kara reviews after Jon.","Liam reviews before Inez.","Mona reviews after Kara."],"Who must review first?",["Inez","Jon","Kara","Liam"],"Liam","Liam precedes Inez, who precedes Jon, who precedes Kara, who precedes Mona."]],[["The Missing Amount",["A total of $900 is split among three invoices.","Invoice A is $120 more than B.","Invoice C is twice B.","All amounts are whole dollars."],"What is invoice B?",["$150","$180","$195","$220"],"$195","Let B=x; A=x+120 and C=2x. Then 4x+120=900, so x=195."],["The Access Log",["A room was entered by one of four people.","The entry log shows Pat at 8:10 and Quinn at 8:40.","The room was sealed at 8:30.","No one could enter after sealing.","The item disappeared before sealing."],"Who could have removed the item?",["Pat only","Quinn only","Both Pat and Quinn","Neither"],"Pat only","Quinn arrived after the room was sealed. Pat entered before sealing and is the only one who could have removed it."],["The Seating Plan",["Four executives sit in seats 1–4.","Rin sits immediately before Sal.","Taj sits after Sal.","Uma sits in seat 1."],"Who sits in seat 3?",["Rin","Sal","Taj","Uma"],"Sal","Uma is 1. Rin-Sal must be consecutive, and Taj after Sal; so Rin 2, Sal 3, Taj 4."]],[["The Quality Test",["A batch passes only if all three tests pass.","Batch K passed visual and weight tests but failed seal test.","Batch L passed seal and weight but failed visual.","Batch M passed all three."],"Which batch passes?",["K","L","M","All three"],"M","Only Batch M passed all three required tests."],["The Three Boxes",["One prize is in Box A, B or C.","A says: “The prize is not in B.”","B says: “The prize is in C.”","C says: “The prize is in B.”","Exactly one label is true."],"Where is the prize?",["A","B","C","Cannot be determined"],"Cannot be determined","Prize A makes only A true; prize B makes only C true; both satisfy exactly one true. Therefore the clues do not distinguish A from B."],["The Shift Coverage",["Four employees cover shifts 1–4.","Tess works before Uma.","Uma works immediately before Vic.","Wes works after Tess but before Vic."],"Who works shift 2?",["Tess","Uma","Vic","Wes"],"Wes","Uma immediately before Vic; Wes after Tess but before Vic. Thus Tess, Wes, Uma, Vic."]],[["The Profit Calculation",["Revenue was $8,400.","Direct costs were $3,150.","Operating expenses were $2,475.","There were no other costs."],"What was the operating profit?",["$2,675","$2,775","$2,875","$3,125"],"$2,775","8,400 - 3,150 - 2,475 = 2,775."],["The Numbered Files",["Five files are numbered 41–45 and arranged in order.","File 43 is immediately before the blue file.","File 45 is red.","The blue file is not 45."],"Which number is the blue file?",["42","43","44","45"],"44","File 43 is immediately before the blue file, so blue is 44. The other clues are consistent."],["The Project Review",["Four projects are reviewed in different quarters Q1–Q4.","Atlas is reviewed before Beacon.","Cobalt is reviewed immediately after Atlas.","Delta is reviewed after Beacon."],"Which project is reviewed in Q3?",["Atlas","Beacon","Cobalt","Delta"],"Beacon","Atlas is immediately before Cobalt, Beacon follows Cobalt, and Delta is after Beacon. The order is Atlas, Cobalt, Beacon, Delta, so Beacon is third."]]],[[["The Four-Witness File",["Exactly one of four witnesses—Ari, Bea, Cal and Dia—handled the sealed envelope.","Ari says: “Bea handled it.”","Bea says: “Dia handled it.”","Cal says: “I did not handle it.”","Dia says: “Bea is lying.”","Exactly two witness statements are true."],"Who handled the envelope?",["Ari","Bea","Cal","Dia"],"Ari","If Ari handled it, Ari's claim is false, Bea's claim is false, Cal's claim is true, and Dia's claim is true: exactly two statements are true. Testing the other three candidates does not produce exactly two true statements."],["The Audit Trail",["Four transactions occurred in sequence: refund, transfer, deposit and fee.","The refund occurred before the transfer.","The deposit occurred immediately after the transfer.","The fee occurred after the deposit.","No two transactions occurred at the same time."],"Which transaction was third?",["Refund","Transfer","Deposit","Fee"],"Deposit","Refund must precede transfer, followed immediately by deposit, then fee. The sequence is refund, transfer, deposit, fee."],["The Shared Workspace",["Five people—A, B, C, D and E—use five different desks in a row, numbered 1–5 from left to right.","A sits immediately to the left of C.","E sits at desk 5.","B sits somewhere to the left of A.","D does not sit at desk 1.","C does not sit at desk 5."],"Who sits at desk 1?",["A","B","C","D"],"B","B is left of A; A-C are adjacent; E is 5. D cannot be 1, so B must occupy desk 1."]],[["The Three Safe Codes",["One of three safes contains the original contract.","Safe A's label says: “The contract is not in B.”","Safe B's label says: “The contract is in C.”","Safe C's label says: “The contract is not in C.”","Exactly one label is accurate."],"Which safe contains the contract?",["Safe A","Safe B","Safe C","Cannot be determined"],"Safe B","If in A: A true, B false, C true—two true. If in B: A false, B false, C true—one true. If in C: A true, B true, C false—two true. So B."],["The Project Dependencies",["Tasks P, Q, R, S and T must each be completed once.","P must finish before R.","Q must finish before P.","S must finish immediately after R.","T must finish after Q but before S.","No task can overlap another."],"Which task must be first?",["P","Q","R","T"],"Q","Q comes before P and T, P comes before R, and S immediately follows R. Q must be first."],["The Missing Ledger Page",["A ledger contains pages numbered 31 through 40.","Exactly one page was removed.","The sum of the numbers on the remaining pages is 315.","Every other page remains in order."],"Which page is missing?",["35","38","40","39"],"40","The complete sum from 31 through 40 is 355. Since the remaining sum is 315, the missing page is 40."]],[["The Delivery Window",["Mina, Noel and Oren each made one delivery at 1, 2 or 3 p.m.","Mina delivered earlier than Noel.","Oren did not deliver at 1 p.m.","Noel did not deliver at 2 p.m."],"Who delivered at 2 p.m.?",["Mina","Noel","Oren","Cannot be determined"],"Oren","Mina must be before Noel. Noel cannot be second, and Oren cannot be first, forcing Mina first, Oren second and Noel third."],["The Evidence Locker",["Four evidence bags numbered 1–4 contain a key, receipt, photograph and note, one item each.","The photograph is in bag 4.","The receipt is in bag 3.","The note is in bag 2.","Each bag contains exactly one item."],"Which bag contains the key?",["Bag 1","Bag 2","Bag 3","Bag 4"],"Bag 1","Bags 2, 3 and 4 contain the note, receipt and photograph respectively. The key must be in bag 1."],["The Boardroom Vote",["Five directors—Lena, Mark, Nia, Omar and Pia—vote yes or no.","Exactly three vote yes.","Lena and Mark vote the same way.","Nia votes no.","Omar votes yes.","Pia votes differently from Lena."],"Which pair must both vote yes?",["Lena and Mark","Lena and Pia","Mark and Nia","Nia and Omar"],"Lena and Mark","Omar is one yes and Nia one no. Lena and Mark match, while Pia differs from them. To reach exactly three yes votes, Lena and Mark must both vote yes, and Pia no."]],[["The Final Appointment",["Four appointments—A, B, C and D—are scheduled at 9, 10, 11 a.m. and noon.","A is earlier than C.","B is scheduled immediately after A.","D is later than C.","No appointment shares a time."],"Which appointment is at 11 a.m.?",["A","B","C","D"],"C","A and B are consecutive with A before B; C is after A and D after C. The only order is A, B, C, D."],["The Final Schedule",["Five presentations occupy slots 1–5.","Pia presents before Mira.","Mira presents immediately before Noah.","Owen presents after Noah.","Quinn presents after Owen."],"Who presents in slot 3?",["Mira","Noah","Owen","Pia"],"Noah","The only possible order is Pia, Mira, Noah, Owen, Quinn."],["The Warehouse Count",["Expected stock was 240 units.","A delivery added 75 units.","Orders shipped 112 units.","Damaged goods removed 9 units.","The final count was 190."],"How many units are missing beyond the recorded movements?",["0","4","8","12"],"4","Expected count is 240 + 75 - 112 - 9 = 194. Actual is 190, leaving a discrepancy of 4."]],[["The Safe Combination",["A three-digit code uses 1, 3, 5 and 7 without repetition.","The first digit is greater than the second.","The third digit is the smallest available digit.","The first two digits add to 10."],"Which code is possible?",["731","571","351","713"],"731","The third digit is 1. The first two must be 7 and 3; first is greater than second, giving 731."],["The Evidence Timeline",["Four events occurred at 2:00, 2:15, 2:30 and 2:45.","The alarm sounded before the door opened.","The camera stopped recording after the alarm but before the door opened.","The guard arrived after the door opened."],"When did the camera stop recording?",["2:00","2:15","2:30","2:45"],"2:15","The sequence is alarm at 2:00, camera stops at 2:15, door opens at 2:30, guard arrives at 2:45."],["The Investment Committee",["Four proposals are ranked 1–4, with 1 highest.","North ranks above East.","West ranks immediately below North.","South ranks below East."],"Which proposal ranks second?",["North","East","West","South"],"West","North must be above West, which is immediately below it. East is below North and above South, so West is second."]],[["The Staff Rotation",["Four employees rotate through stations 1–4.","Alex is before Blake.","Casey is immediately after Blake.","Drew is before Alex."],"Who is at station 2?",["Alex","Blake","Casey","Drew"],"Alex","Drew must be before Alex, who is before Blake, who is immediately before Casey. The only order is Drew, Alex, Blake, Casey."],["The Server Outage",["Four systems failed in sequence: mail, billing, portal and archive.","Mail failed before billing.","Portal failed immediately after billing.","Archive failed after portal."],"Which system failed third?",["Mail","Billing","Portal","Archive"],"Portal","The sequence is mail, billing, portal, archive."],["The Five-File Order",["Five files are arranged left to right.","K is immediately left of M.","L is somewhere left of K.","N is immediately right of M.","O is at the far right."],"Which file is in the middle?",["K","M","N","L"],"M","L, K, M, N, O is the only order."]],[["The Final Allocation",["Four grants total $120,000.","Grant A is twice Grant B.","Grant C is $10,000 more than B.","Grant D is $10,000 less than A."],"What is Grant B?",["$15,000","$20,000","$25,000","$30,000"],"$20,000","Let B=x. A=2x, C=x+10,000 and D=2x-10,000. Their sum is 6x=$120,000, so x=$20,000."],["The Locked Office",["The office was locked at 5:00 and the alarm activated at 5:05.","A valid access record shows Dana entered at 5:02.","No other entry was recorded after 5:00.","The alarm can only be activated from inside the office."],"Who could have activated the alarm?",["Dana","The office manager","A visitor","Cannot be determined"],"Dana","Dana is the only person recorded entering after the office was locked and before the alarm activated."],["The Number Pattern",["A five-number sequence increases by the same amount each time.","The first number is 7.","The fourth number is 25.","The fifth number is 31."],"What is the third number?",["13","19","21","23"],"19","The common difference is 6, giving 7, 13, 19, 25, 31."]],[["The Final Test",["A candidate passes only if all of tests A, B and C are passed.","Rae passed A and C but failed B.","Sol passed B and C but failed A.","Tia passed all three.","Uma passed A and B but failed C."],"Who passed the full test?",["Rae","Sol","Tia","Uma"],"Tia","Only Tia passed all three required tests."],["The Invoice Trail",["Four invoices total $1,000.","Invoice A is $100 more than B.","Invoice C is $100 less than D.","A and D together total $600.","B and C together total $400."],"What is invoice A?",["$250","$300","$350","Cannot be determined"],"Cannot be determined","The equations establish only B+C=$400 and A+D=$600; they do not determine the individual value of A."],["The Three Managers",["Exactly one of three managers—A, B or C—is responsible.","A says B is responsible.","B says C is responsible.","C says B is not responsible.","Exactly one statement is true."],"Who is responsible?",["A","B","C","Cannot be determined"],"Cannot be determined","If A is responsible, only C's statement is true. If B is responsible, only A's statement is true. Both satisfy exactly one true statement, so responsibility cannot be determined."]],[["The Four Witnesses",["Exactly one of four people—Ari, Bea, Cal and Dia—handled the envelope.","Ari says Bea handled it.","Bea says Dia handled it.","Cal says Ari handled it.","Dia says Bea did not handle it.","Exactly two statements are true."],"Who handled the envelope?",["Ari","Bea","Cal","Dia"],"Ari","If Ari handled it: Ari's statement false, Bea's false, Cal's true, Dia's true—exactly two. Other candidates do not satisfy the condition."],["The Expense Reconciliation",["A department spent $2,300 in total.","Travel was $300 more than supplies.","Training was twice the supplies cost.","Travel, supplies and training are the only expenses."],"How much was spent on supplies?",["$400","$500","$600","$700"],"$500","Let supplies=x. Travel=x+300 and training=2x. Then 4x+300=2,300, so x=500."],["The Dependency Chain",["Tasks A–E each occur once, with no overlap.","B is before A.","A is before D.","C is after B but before D.","E is immediately after D."],"Which task must be first?",["A","B","C","D"],"B","B precedes A and C; A precedes D; E follows D. B must be first."]],[["The Cabinet Labels",["One document is in Cabinet 1, 2 or 3.","Cabinet 1 label: “The document is in Cabinet 2.”","Cabinet 2 label: “The document is not in Cabinet 2.”","Cabinet 3 label: “The document is not in Cabinet 1.”","Exactly two labels are true."],"Where is the document?",["Cabinet 1","Cabinet 2","Cabinet 3","Cannot be determined"],"Cannot be determined","If in 1: labels 1 false, 2 true, 3 false—one true. If in 2: labels 1 true, 2 false, 3 true—two. If in 3: labels 1 false, 2 true, 3 true—two. Both 2 and 3 satisfy; cannot be determined."],["The Final Review",["Four reports are reviewed in order.","The legal report is before finance.","The operations report is immediately after finance.","The risk report is after operations."],"Which report is reviewed second?",["Legal","Finance","Operations","Risk"],"Finance","Legal must precede finance, followed immediately by operations and then risk."],["The Combination Lock",["A four-digit code uses 2, 4, 6 and 8 once each.","The first digit is twice the last digit.","The second digit is smaller than the third.","The third digit is 6."],"What is the code?",["8264","8642","6842","2468"],"8264","The first and last digits must be 8 and 4. The third digit is 6, leaving 2 for the second position. The code is 8264."]]]];
  function buildDetective(p) {
    how(p, "Read every clue carefully, then choose the one answer the clues support. Three cases per sitting — finish a sitting to unlock the next. The rounds get harder as you go.");
    var unlocked = 0;
    try { unlocked = Math.min(29, Math.max(0, parseInt(localStorage.getItem("apnDetectiveProgressV1") || "0", 10) || 0)); } catch (e) {}
    var sittingIdx = unlocked, round = 0, score = 0, timer = null;
    var picker = el("div", "apn-pickerrow"); p.appendChild(picker);
    p.appendChild(el("p", "apn-locknote", "🔒 Finish a sitting to unlock the next one. Signing in doesn't unlock them — your progress is saved on this device."));
    var wrap = el("div"); p.appendChild(wrap);
    var st = status(p);
    function saveProgress() {
      try { localStorage.setItem("apnDetectiveProgressV1", String(unlocked)); } catch (e) {}
    }
    function sittingCases() {
      return DETECTIVE_CASES[Math.floor(sittingIdx / 10)][sittingIdx % 10];
    }
    function drawPicker() {
      picker.innerHTML = "";
      var curRound = Math.floor(sittingIdx / 10);
      var roundSel = el("select");
      roundSel.setAttribute("aria-label", "Choose a round");
      DETECTIVE_ROUNDS.forEach(function (name, r) {
        var o = el("option", null, name + (unlocked < r * 10 ? " 🔒" : ""));
        o.value = String(r);
        o.disabled = unlocked < r * 10;
        if (r === curRound) o.selected = true;
        roundSel.appendChild(o);
      });
      roundSel.addEventListener("change", function () {
        startSitting(parseInt(roundSel.value, 10) * 10);
      });
      picker.appendChild(roundSel);
      var sitSel = el("select");
      sitSel.setAttribute("aria-label", "Choose a sitting");
      for (var i = 0; i < 10; i++) {
        var idx = curRound * 10 + i;
        var so = el("option", null, "Sitting " + (i + 1) + (idx > unlocked ? " 🔒" : ""));
        so.value = String(idx);
        so.disabled = idx > unlocked;
        if (idx === sittingIdx) so.selected = true;
        sitSel.appendChild(so);
      }
      sitSel.addEventListener("change", function () {
        startSitting(parseInt(sitSel.value, 10));
      });
      picker.appendChild(sitSel);
    }
    function startSitting(idx) {
      if (timer) { clearTimeout(timer); timer = null; }
      sittingIdx = idx; round = 0; score = 0;
      drawPicker(); next();
    }
    function next() {
      wrap.innerHTML = "";
      var label = DETECTIVE_ROUNDS[Math.floor(sittingIdx / 10)] + " · Sitting " + (sittingIdx % 10 + 1) + " of 10";
      if (round >= 3) {
        var wasFrontier = sittingIdx === unlocked && unlocked < 29;
        if (wasFrontier) { unlocked++; saveProgress(); drawPicker(); }
        wrap.appendChild(el("p", "apn-big", label + " complete — cases solved: " + score + " of 3."));
        st.textContent = (score >= 2 ? "Fine detective work." : "The clues were slippery this sitting.") +
          (sittingIdx === 29 ? " You have finished all 90 cases — Master Detective!" :
            wasFrontier ? " Next sitting unlocked." : "") +
          win("detective", 10 + score * 5);
        var row = el("div", "apn-actions");
        if (sittingIdx < 29) {
          var nb = el("button", "apn-btn gold", "Next sitting ›"); nb.type = "button";
          nb.addEventListener("click", function () { startSitting(sittingIdx + 1); });
          row.appendChild(nb);
        }
        var rb = el("button", "apn-btn ghost", "Replay this sitting"); rb.type = "button";
        rb.addEventListener("click", function () { startSitting(sittingIdx); });
        row.appendChild(rb);
        wrap.appendChild(row);
        return;
      }
      var c = sittingCases()[round];
      wrap.appendChild(el("p", "apn-big", label));
      wrap.appendChild(el("p", "apn-big", "Case " + (round + 1) + ": " + c[0]));
      var list = el("ul", "apn-clues");
      c[1].forEach(function (x) { list.appendChild(el("li", null, x)); });
      wrap.appendChild(list);
      wrap.appendChild(el("p", "apn-big", c[2]));
      var opts = el("div", "apn-opts");
      c[3].forEach(function (name) {
        var b = el("button", "apn-opt", name); b.type = "button";
        b.addEventListener("click", function () {
          opts.querySelectorAll("button").forEach(function (x) {
            x.disabled = true;
            if (x.textContent === c[4]) x.classList.add("right");
          });
          if (name === c[4]) { score++; st.textContent = "Solved. " + c[5]; }
          else { b.classList.add("wrong"); st.textContent = "It was " + c[4] + ". " + c[5]; }
          round++;
          timer = setTimeout(next, 3200);
        });
        opts.appendChild(b);
      });
      wrap.appendChild(opts);
      st.textContent = "Case " + (round + 1) + " of 3";
    }
    drawPicker();
    next();
  }

  /* ---------------- Adult Coloring ----------------
     Original realistic line-art pages (created for the Nook, not copied),
     redrawn Dec 27 with fewer, larger joined spaces so they are easy to
     tap on a phone: six simple pages for everyone (vase of flowers,
     cozy bookshelf, palm sunset, flower garden, fish bowl, owl) and two harder unlock
     pages at 500 pts (detailed bookshelf, fairy garden). Tap a space
     and it flood-fills to the black outlines. Full-screen pop-up with
     pinch zoom + drag pan. Progress is saved on the device so a page
     can be finished over several sittings. */
  function buildColoring(p) {
    how(p, "Pick a color, then tap a big space to fill it. Tap Full screen for a bigger page you can pinch to zoom.");
    var wrap = el("div"); p.appendChild(wrap);
    var st = status(p);
    var COLORS = ["#B5503C","#E8734A","#E8A33D","#F3D98B","#A8C256","#7FB069","#2F6F6A","#4E9BB5",
      "#31556E","#5B5EA6","#7A5C8E","#C46A8E","#E8A0B4","#8A5A3B","#FAF5EA","#2E2A26"];
    var DESIGNS = {
      1: { name: "Vase of Flowers", src: "coloring/vase-flowers.svg?v=2" },
      2: { name: "Cozy Bookshelf", src: "coloring/cozy-bookshelf.svg?v=4" },
      3: { name: "Palm Sunset", src: "coloring/palm-sunset.svg?v=2" },
      4: { name: "Flower Garden", src: "coloring/flower-garden.svg?v=2" },
      5: { name: "Detailed Bookshelf", src: "coloring/cozy-bookshelf-detailed.svg?v=2", lock: 500 },
      6: { name: "Fairy Garden", src: "coloring/fairy-garden.svg?v=4", lock: 500 },
      7: { name: "Fish Bowl", src: "coloring/fish-bowl.svg?v=2" },
      8: { name: "Owl on a Branch", src: "coloring/owl-branch.svg?v=2" }
    };
    var current = COLORS[6];
    var designNo = 2;
    var fillCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0 };
    try {
      var fc = JSON.parse(localStorage.getItem("apnColoringCountsV3") || "{}");
      [1, 2, 3, 4, 5, 6, 7, 8].forEach(function (n) { fillCounts[n] = fc[n] || 0; });
    } catch (e) {}

    var palettes = [];
    function makePalette(container) {
      var pal = el("div", "apn-palette");
      COLORS.forEach(function (col) {
        var b = el("button"); b.type = "button";
        b.style.background = col;
        b.setAttribute("aria-label", "Color " + col);
        if (col === current) b.classList.add("sel");
        b.addEventListener("click", function () {
          current = col;
          palettes.forEach(function (pp) {
            pp.querySelectorAll("button").forEach(function (x, i) {
              x.classList.toggle("sel", COLORS[i] === current);
            });
          });
        });
        pal.appendChild(b);
      });
      container.appendChild(pal);
      palettes.push(pal);
      return pal;
    }
    makePalette(wrap);

    var packRow = el("div", "apn-packrow");
    [1, 2, 3, 4, 7, 8, 5, 6].forEach(function (n) {
      var locked = DESIGNS[n].lock && !unlocked(DESIGNS[n].lock);
      var b = el("button", n === designNo ? "sel" : "",
        DESIGNS[n].name + (locked ? " · " + DESIGNS[n].lock + " pts" : ""));
      b.type = "button";
      b.disabled = !!locked;
      b.addEventListener("click", function () {
        if (designNo === n) return;
        savePage();
        designNo = n;
        packRow.querySelectorAll("button").forEach(function (x) { x.classList.remove("sel"); });
        b.classList.add("sel");
        loadDesign();
      });
      packRow.appendChild(b);
    });
    wrap.appendChild(packRow);

    var fsBtnRow = el("div", "apn-actions");
    var fsBtn = el("button", "apn-btn gold", "⛶ Full screen");
    fsBtn.type = "button";
    fsBtn.addEventListener("click", openFullscreen);
    fsBtnRow.appendChild(fsBtn);
    wrap.appendChild(fsBtnRow);

    /* one canvas is the page; it moves into the full-screen pop-up */
    var canvas = document.createElement("canvas");
    canvas.className = "apn-color-canvas";
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", "Coloring page — tap a space to fill it");
    var ctx = canvas.getContext("2d", { willReadFrequently: true });
    var pageReady = false;
    var homeBox = el("div", "apn-color-box");
    homeBox.appendChild(canvas);
    wrap.appendChild(homeBox);

    function updateStatus() {
      var n = fillCounts[designNo];
      st.textContent = n >= 15
        ? n + " spaces colored. Beautiful — keep going." + win("coloring")
        : (n ? n + " spaces colored" : "Tap a space to start coloring");
    }
    function savePage() {
      if (!pageReady) return;
      try {
        localStorage.setItem("apnColoringPageV3" + designNo,
          canvas.toDataURL("image/jpeg", 0.88));
        localStorage.setItem("apnColoringCountsV3", JSON.stringify(fillCounts));
      } catch (e) { /* storage full/private: page still works this visit */ }
    }
    function loadDesign() {
      pageReady = false;
      st.textContent = "Loading your page…";
      var img = new Image();
      img.onload = function () {
        /* force full page resolution: SVG wrappers without intrinsic
           size can report a tiny natural size on phones, which made
           the line art render as speckled noise */
        canvas.width = 864;
        canvas.height = 1080;
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        pageReady = true;
        /* restore saved coloring for this design, if any */
        var saved = null;
        try { saved = localStorage.getItem("apnColoringPageV3" + designNo); } catch (e) {}
        if (saved) {
          var simg = new Image();
          simg.onload = function () {
            ctx.drawImage(simg, 0, 0, canvas.width, canvas.height);
            updateStatus();
          };
          simg.onerror = updateStatus;
          simg.src = saved;
        } else updateStatus();
      };
      img.onerror = function () {
        st.textContent = "The page didn't load — check your connection and reopen Adult Coloring.";
      };
      img.src = DESIGNS[designNo].src;
    }

    /* flood fill: spreads through pixels like the tapped one and stops
       at the black outlines */
    function hexRgb(hex) {
      return [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16),
        parseInt(hex.slice(5, 7), 16)];
    }
    function floodFill(sx, sy) {
      if (!pageReady) return;
      var W = canvas.width, H = canvas.height;
      if (sx < 0 || sy < 0 || sx >= W || sy >= H) return;
      var image = ctx.getImageData(0, 0, W, H);
      var d = image.data;
      var start = (sy * W + sx) * 4;
      var sr = d[start], sg = d[start + 1], sb = d[start + 2];
      var lum = 0.299 * sr + 0.587 * sg + 0.114 * sb;
      if (lum < 110) return; /* tapped an outline */
      var fill = hexRgb(current);
      if (Math.abs(sr - fill[0]) < 12 && Math.abs(sg - fill[1]) < 12 &&
          Math.abs(sb - fill[2]) < 12) return; /* already this color */
      var tol = 72;
      function matches(i) {
        var r = d[i], g = d[i + 1], b = d[i + 2];
        if (0.299 * r + 0.587 * g + 0.114 * b < 110) return false; /* outline */
        return Math.abs(r - sr) <= tol && Math.abs(g - sg) <= tol &&
          Math.abs(b - sb) <= tol;
      }
      var seen = new Uint8Array(W * H);
      var stack = [sx, sy], area = 0;
      while (stack.length) {
        var y = stack.pop(), x = stack.pop();
        var idx = y * W + x;
        if (seen[idx]) continue;
        /* walk left to the edge of this run */
        var lx = x;
        while (lx >= 0 && !seen[y * W + lx] && matches((y * W + lx) * 4)) lx--;
        lx++;
        var spanUp = false, spanDown = false;
        for (var cx = lx; cx < W; cx++) {
          var cidx = y * W + cx, ci = cidx * 4;
          if (seen[cidx] || !matches(ci)) break;
          seen[cidx] = 1;
          d[ci] = fill[0]; d[ci + 1] = fill[1]; d[ci + 2] = fill[2]; d[ci + 3] = 255;
          area++;
          if (y > 0) {
            var up = matches(((y - 1) * W + cx) * 4) && !seen[(y - 1) * W + cx];
            if (up && !spanUp) { stack.push(cx, y - 1); spanUp = true; }
            else if (!up) spanUp = false;
          }
          if (y < H - 1) {
            var down = matches(((y + 1) * W + cx) * 4) && !seen[(y + 1) * W + cx];
            if (down && !spanDown) { stack.push(cx, y + 1); spanDown = true; }
            else if (!down) spanDown = false;
          }
        }
      }
      if (!area) return;
      ctx.putImageData(image, 0, 0);
      if (area > 40) fillCounts[designNo]++;
      updateStatus();
      savePage();
    }
    function tapPoint(e) {
      var rect = canvas.getBoundingClientRect();
      return {
        x: Math.floor((e.clientX - rect.left) / rect.width * canvas.width),
        y: Math.floor((e.clientY - rect.top) / rect.height * canvas.height)
      };
    }
    /* tap-to-fill that ignores drags/pinches */
    var tapDown = null;
    canvas.addEventListener("pointerdown", function (e) {
      tapDown = { x: e.clientX, y: e.clientY, t: Date.now(), id: e.pointerId };
    });
    canvas.addEventListener("pointerup", function (e) {
      if (!tapDown || e.pointerId !== tapDown.id) return;
      var moved = Math.hypot(e.clientX - tapDown.x, e.clientY - tapDown.y);
      var quick = Date.now() - tapDown.t < 700;
      tapDown = null;
      if (moved > 10 || !quick) return;
      var pt = tapPoint(e);
      floodFill(pt.x, pt.y);
    });
    canvas.addEventListener("pointercancel", function () { tapDown = null; });

    /* ---- full-screen pop-up with pinch zoom + pan ---- */
    var fsEl = null, fsStage = null, fsInner = null, fsTitle = null, fsOpen = false;
    var view = { scale: 1, x: 0, y: 0 };
    function applyView() {
      if (fsInner) fsInner.style.transform =
        "translate(" + view.x + "px," + view.y + "px) scale(" + view.scale + ")";
    }
    function openFullscreen() {
      if (!fsEl) buildFullscreen();
      fsOpen = true;
      fsTitle.textContent = DESIGNS[designNo].name;
      view = { scale: 1, x: 0, y: 0 };
      fsInner.appendChild(canvas); /* same canvas, coloring carries over */
      applyView();
      fsEl.style.display = "flex";
      document.body.style.overflow = "hidden";
    }
    function closeFullscreen() {
      fsOpen = false;
      if (fsEl) fsEl.style.display = "none";
      document.body.style.overflow = "";
      homeBox.appendChild(canvas);
      savePage();
    }
    function buildFullscreen() {
      fsEl = el("div", "apn-fs");
      fsEl.setAttribute("role", "dialog");
      fsEl.setAttribute("aria-label", "Adult coloring full screen");
      var head = el("div", "apn-fs-head");
      fsTitle = el("strong", "", DESIGNS[designNo].name);
      head.appendChild(fsTitle);
      var tools = el("div", "apn-fs-tools");
      [["−", function () { zoomBy(0.75); }], ["+", function () { zoomBy(1.35); }],
       ["Reset", function () { view = { scale: 1, x: 0, y: 0 }; applyView(); }],
       ["✕ Close", closeFullscreen]].forEach(function (pair) {
        var b = el("button", "", pair[0]); b.type = "button";
        b.addEventListener("click", pair[1]);
        tools.appendChild(b);
      });
      head.appendChild(tools);
      fsEl.appendChild(head);
      fsStage = el("div", "apn-fs-stage");
      fsInner = el("div", "apn-fs-inner");
      fsStage.appendChild(fsInner);
      fsEl.appendChild(fsStage);
      var foot = el("div", "apn-fs-foot");
      makePalette(foot);
      foot.appendChild(el("p", "apn-fs-hint",
        "Pinch or double-tap to zoom · drag to move · tap a space to color"));
      fsEl.appendChild(foot);
      document.body.appendChild(fsEl);

      var pointers = {}, pinch = null, lastTap = 0, lastTapAt = null;
      function zoomAt(cx, cy, factor) {
        var rect = fsStage.getBoundingClientRect();
        var px = cx - rect.left, py = cy - rect.top;
        var next = Math.min(6, Math.max(1, view.scale * factor));
        var k = next / view.scale;
        view.x = px - (px - view.x) * k;
        view.y = py - (py - view.y) * k;
        view.scale = next;
        if (view.scale === 1) { view.x = 0; view.y = 0; }
        applyView();
      }
      fsEl._zoomAt = zoomAt;
      fsStage.addEventListener("pointerdown", function (e) {
        pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
        if (Object.keys(pointers).length === 2) {
          var pts = Object.values(pointers);
          pinch = { d: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) };
          tapDown = null; /* a pinch is never a coloring tap */
        }
      });
      fsStage.addEventListener("pointermove", function (e) {
        if (!pointers[e.pointerId]) return;
        var prev = pointers[e.pointerId];
        pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
        var ids = Object.keys(pointers);
        if (ids.length === 2 && pinch) {
          var pts = Object.values(pointers);
          var d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
          if (pinch.d > 0) {
            zoomAt((pts[0].x + pts[1].x) / 2, (pts[0].y + pts[1].y) / 2, d / pinch.d);
          }
          pinch.d = d;
        } else if (ids.length === 1 && view.scale > 1) {
          view.x += e.clientX - prev.x;
          view.y += e.clientY - prev.y;
          applyView();
        }
      });
      function endPointer(e) {
        delete pointers[e.pointerId];
        if (Object.keys(pointers).length < 2) pinch = null;
      }
      fsStage.addEventListener("pointerup", function (e) {
        endPointer(e);
        var nowT = Date.now();
        if (nowT - lastTap < 320 && lastTapAt &&
            Math.hypot(e.clientX - lastTapAt.x, e.clientY - lastTapAt.y) < 40) {
          zoomAt(e.clientX, e.clientY, view.scale > 1 ? 1 / view.scale : 2.4);
          lastTap = 0; lastTapAt = null;
        } else { lastTap = nowT; lastTapAt = { x: e.clientX, y: e.clientY }; }
      });
      fsStage.addEventListener("pointercancel", endPointer);
      fsStage.addEventListener("wheel", function (e) {
        e.preventDefault();
        zoomAt(e.clientX, e.clientY, e.deltaY < 0 ? 1.15 : 0.87);
      }, { passive: false });
      document.addEventListener("keydown", function (e) {
        if (fsOpen && e.key === "Escape") closeFullscreen();
      });
    }
    function zoomBy(factor) {
      if (!fsStage || !fsEl._zoomAt) return;
      var rect = fsStage.getBoundingClientRect();
      fsEl._zoomAt(rect.left + rect.width / 2, rect.top + rect.height / 2, factor);
    }

    loadDesign();
    againBtn(p, "Start fresh", function () {
      fillCounts[designNo] = 0;
      try { localStorage.removeItem("apnColoringPageV3" + designNo); } catch (e) {}
      loadDesign();
    });
  }

  /* ---------------- Jigsaw ---------------- */
  function buildJigsaw(p) {
    how(p, "A new real picture every day — tap Shuffle again for another. Tap one piece, then another, to swap them until the picture is whole.");
    var wrap = el("div"); p.appendChild(wrap);
    var st = status(p);
    /* Rotating picture pools: Pack 1 for everyone, Pack 2 unlocks at
       1,500 points. The day picks the starting picture (same all day,
       new tomorrow); Shuffle again moves to a different picture. */
    var PACKS = {
      1: [
        { src: "jigsaw/cottage.svg", name: "Cottage Garden" },
        { src: "jigsaw/autumn-bridge.svg", name: "Autumn Bridge" },
        { src: "jigsaw/cozy-bookstore.svg", name: "Cozy Bookstore" },
        { src: "jigsaw/tropical-beach.svg", name: "Tropical Beach" },
        { src: "jigsaw/snowy-village.svg", name: "Snowy Village" }
      ],
      2: [
        { src: "jigsaw/lighthouse.svg", name: "Sunset Lighthouse" },
        { src: "jigsaw/flower-market.svg", name: "Flower Market" },
        { src: "jigsaw/waterfall-rainbow.svg", name: "Waterfall Rainbow" },
        { src: "jigsaw/balloon-vineyard.svg", name: "Balloon Vineyard" },
        { src: "jigsaw/sunset-harbor.svg", name: "Sunset Harbor" }
      ]
    };
    var packNo = 1;
    function dayIndex() {
      var d = new Date();
      return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
    }
    var picIdx = dayIndex() % PACKS[1].length;
    var packRow = el("div", "apn-packrow");
    [1, 2].forEach(function (n) {
      var b = el("button", n === 1 ? "sel" : "",
        n === 1 ? "Pack 1 · 5 pictures" : (unlocked(1500) ? "Pack 2 · 5 pictures" : "Pack 2 · 1,500 pts"));
      b.type = "button";
      b.disabled = n === 2 && !unlocked(1500);
      b.addEventListener("click", function () {
        packNo = n;
        picIdx = dayIndex() % PACKS[packNo].length;
        packRow.querySelectorAll("button").forEach(function (x) { x.classList.remove("sel"); });
        b.classList.add("sel");
        newGame(false);
      });
      packRow.appendChild(b);
    });
    p.insertBefore(packRow, wrap);

    var N = 4, S = 300, C = S / N;
    /* fixed tab pattern so pieces truly interlock: +1 tab out, -1 blank in */
    var H = [[1,-1,1,-1],[-1,1,-1,1],[1,1,-1,-1]];   /* between rows */
    var V = [[1,-1,1],[-1,1,-1],[1,1,-1],[-1,-1,1]]; /* between cols */
    function edge(x, y, dx, dy, nx, ny, sign) {
      if (!sign) return "L" + (x + dx * C).toFixed(1) + " " + (y + dy * C).toFixed(1);
      function q(along, out) {
        return (x + dx * along * C + nx * out * sign * C).toFixed(1) + " " +
               (y + dy * along * C + ny * out * sign * C).toFixed(1);
      }
      return "L" + q(0.35, 0) +
        "C" + q(0.42, 0) + " " + q(0.40, 0.13) + " " + q(0.45, 0.17) +
        "C" + q(0.48, 0.21) + " " + q(0.52, 0.21) + " " + q(0.55, 0.17) +
        "C" + q(0.60, 0.13) + " " + q(0.58, 0) + " " + q(0.65, 0) +
        "L" + q(1, 0);
    }
    function piecePath(r, c) {
      var x = c * C, y = r * C;
      var top = r === 0 ? 0 : -H[r - 1][c];
      var right = c === N - 1 ? 0 : V[r][c];
      var bottom = r === N - 1 ? 0 : H[r][c];
      var left = c === 0 ? 0 : -V[r][c - 1];
      return "M" + x + " " + y +
        edge(x, y, 1, 0, 0, -1, top) +
        edge(x + C, y, 0, 1, 1, 0, right) +
        edge(x + C, y + C, -1, 0, 0, 1, bottom) +
        edge(x, y + C, 0, -1, -1, 0, left) + "z";
    }

    function newGame(nextPic) {
      if (nextPic) {
        var pool = PACKS[packNo], step = 1 + Math.floor(Math.random() * (pool.length - 1));
        picIdx = (picIdx + step) % pool.length;
      }
      var pic = PACKS[packNo][picIdx];
      wrap.innerHTML = ""; st.textContent = "";
      var order = shuffle([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]);
      if (order.every(function (v, i) { return v === i; })) order.reverse();
      var sel = -1, moves = 0, finished = false;
      var uid = "jg" + Math.floor(Math.random() * 1e9);
      var defs = "", groups = "";
      for (var i = 0; i < N * N; i++) {
        var r = Math.floor(i / N), c = i % N, d = piecePath(r, c);
        defs += '<clipPath id="' + uid + "-" + i + '"><path d="' + d + '"/></clipPath>';
        groups += '<g class="apn-piece" data-slot="' + i + '" style="cursor:pointer">' +
          '<image href="' + pic.src + '" width="' + S + '" height="' + S +
          '" clip-path="url(#' + uid + "-" + i + ')"/>' +
          '<path d="' + d + '" fill="none" stroke="rgba(46,42,38,.65)" stroke-width="1.6"/></g>';
      }
      wrap.innerHTML =
        '<div style="text-align:center;margin-bottom:10px">' +
        '<img src="' + pic.src + '" alt="Finished picture preview" ' +
        'style="width:84px;height:84px;object-fit:cover;border-radius:12px;border:2px solid #D9BE7A">' +
        '<div style="font-size:.82rem;font-weight:700;color:#6B6252;margin-top:3px">Finished picture \u00b7 ' + pic.name + '</div></div>' +
        '<svg class="apn-art" viewBox="-4 -4 308 308" role="img" aria-label="Jigsaw puzzle" ' +
        'style="background:#E7EFEA;border-radius:14px;box-shadow:0 8px 20px rgba(46,42,38,.22)">' +
        "<defs>" + defs + "</defs>" + groups + "</svg>";
      var pieces = Array.prototype.slice.call(wrap.querySelectorAll(".apn-piece"));
      function paint() {
        pieces.forEach(function (g, slot) {
          var tile = order[slot];
          var img = g.querySelector("image");
          img.setAttribute("x", ((slot % N) - (tile % N)) * C);
          img.setAttribute("y", (Math.floor(slot / N) - Math.floor(tile / N)) * C);
          var outline = g.querySelector("path");
          outline.setAttribute("stroke", slot === sel ? "#E8A33D" : "rgba(46,42,38,.65)");
          outline.setAttribute("stroke-width", slot === sel ? "4" : "1.6");
        });
      }
      pieces.forEach(function (g, slot) {
        g.addEventListener("click", function () {
          if (finished) return;
          if (sel < 0) { sel = slot; paint(); return; }
          if (sel === slot) { sel = -1; paint(); return; }
          var t = order[sel]; order[sel] = order[slot]; order[slot] = t;
          moves++; sel = -1; paint();
          var done = order.every(function (v, j) { return v === j; });
          if (done) {
            finished = true;
            /* piece lines fade away so the finished picture is whole */
            pieces.forEach(function (pg) {
              pg.style.cursor = "default";
              var o = pg.querySelector("path");
              o.style.transition = "stroke .7s ease";
              o.setAttribute("stroke", "rgba(46,42,38,0)");
            });
          }
          st.textContent = done ? "Picture complete in " + moves + " swaps. Lovely." + win("jigsaw")
            : moves + " swaps";
        });
      });
      paint();
    }
    newGame(false);
    againBtn(p, "Shuffle again — new picture", function () { newGame(true); });
  }

  var BUILDERS = {
    sudoku: buildSudoku, sequence: buildSequence, wordsearch: buildWordSearch,
    connections: buildConnections, memory: buildMemory, sliding: buildSliding,
    whoami: buildWho, detective: buildDetective, coloring: buildColoring, jigsaw: buildJigsaw
  };

  renderDaily();
  renderRewards();
})();
