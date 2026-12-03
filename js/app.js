/*
  指差し会話シート　app.js
  画面の動きをまとめたファイルです。翻訳の文章は data/phrases.js にあります。

  ・患者さんの個人情報は保存しません（文字を入力できるのは看護師用の「✍ 入力して訳す」だけで、入力した文も保存しません）。
  ・この端末（localStorage）に保存するのは、選んだ言語・モード・設定・フレーズごとのタップ回数だけです。
    （会話の履歴・食事の制限・痛みなど、画面で選んだ内容は保存しません）
  ・外部への通信はしません。
*/
(() => {
  'use strict';

  const app = document.getElementById('app');
  const SVGNS = 'http://www.w3.org/2000/svg';

  /* ---------- 小さな道具 ---------- */
  function el(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    setAttrs(n, attrs);
    addKids(n, kids);
    return n;
  }
  function sv(tag, attrs, ...kids) {
    const n = document.createElementNS(SVGNS, tag);
    setAttrs(n, attrs);
    addKids(n, kids);
    return n;
  }
  function setAttrs(n, attrs) {
    if (!attrs) return;
    for (const k in attrs) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k === 'className' ? 'class' : k, v === true ? '' : String(v));
    }
  }
  function addKids(n, kids) {
    kids.flat(Infinity).forEach(c => {
      if (c == null || c === false) return;
      n.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
    });
  }
  const range = n => Array.from({ length: n }, (_, i) => i);
  const pad = m => String(m).padStart(2, '0');
  const toggleIn = (arr, v) => { const i = arr.indexOf(v); if (i < 0) arr.push(v); else arr.splice(i, 1); };

  /* ---------- 翻訳データの読み込み ---------- */
  if (typeof PHRASES === 'undefined' || !PHRASES || !Array.isArray(PHRASES.phrases) || !Array.isArray(PHRASES.languages)) {
    app.appendChild(el('div', { class: 'data-error' },
      el('h1', {}, '翻訳データ（data/phrases.js）を読み込めませんでした'),
      el('p', {}, 'ファイルの書き方に間違いがある可能性があります。最後に直した場所の「,（カンマ）」「\"（ダブルクォート）」「{ }」を確認してください。'),
      el('p', {}, 'よくある間違い：最後の項目のうしろに「,」が残っている／「,」が足りない／「\"」が閉じていない。'),
      el('p', {}, 'パソコンのブラウザで F12 キーを押して「Console（コンソール）」を開くと、間違いのある行番号が表示されます。')));
    return;
  }
  const D = PHRASES;
  const LANGS = D.languages;
  const CATS = D.categories || [];
  const P = Object.create(null);
  D.phrases.forEach(p => {
    if (P[p.id]) console.warn('[phrases.js] IDが重複しています: ' + p.id);
    P[p.id] = p;
  });
  function get(id) {
    if (P[id]) return P[id];
    console.warn('[phrases.js] 見つからないID: ' + id);
    return { id, ja: id, text: {} };
  }
  const phrasesOf = cat => D.phrases.filter(p => p.category === cat);

  // 患者さんの言葉への「看護師の返事」の候補：フレーズの "replies" → カテゴリの "replies" の順（重なりは1つに）
  function repliesOfCat(catId) {
    const c = CATS.find(x => x.id === catId);
    return (c && Array.isArray(c.replies)) ? c.replies : [];
  }
  // 看護師の質問への「患者さんの答え」の候補（はい／いいえ だけでは答えられない質問につける。phrases.js の "answers"）
  function answersFor(p) {
    return (Array.isArray(p.answers) ? p.answers : []).filter(id => {
      if (P[id]) return true;
      console.warn('[phrases.js] 答えのIDが見つかりません: ' + id + '（' + p.id + '）');
      return false;
    });
  }
  function repliesFor(p) {
    const own = Array.isArray(p.replies) ? p.replies : [];
    return Array.from(new Set(own.concat(repliesOfCat(p.category)))).filter(id => {
      if (P[id]) return true;
      console.warn('[phrases.js] 返事のIDが見つかりません: ' + id + '（' + p.id + '）');
      return false;
    });
  }

  /* ---------- 端末に保存する設定（個人情報は保存しない） ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem('yubisashi.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('yubisashi.' + k, JSON.stringify(v)); } catch (e) { /* 保存できなくても動く */ } }
  };
  const S = {
    lang: store.get('lang', null),
    mode: store.get('mode', 'nurse'),
    counts: store.get('counts', {}),
    rate: store.get('rate', 0.85),
    size: store.get('size', 'l'),
    cat: null,
    picking: false
  };
  if (S.lang && !LANGS.some(l => l.code === S.lang)) S.lang = null;
  if (typeof S.counts !== 'object' || !S.counts) S.counts = {};

  const curLang = () => LANGS.find(l => l.code === S.lang) || LANGS[0];
  const LIST_CATS = CATS.filter(c => c.tab && (c.view === 'list' || c.view === 'food' || c.view === 'ask')).map(c => c.id).concat(['numq']);

  /* ---------- 文章の取り出し ---------- */
  function tx(item, code) {
    const x = item && item.text && item.text[code];
    if (x && x.t) return { t: x.t, checked: !!x.checked, missing: false };
    return { t: item ? item.ja : '', checked: false, missing: true };
  }
  function fill(s, vars) {
    if (!vars || s == null) return s;
    return String(s).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  }
  // 1行分：p＝患者さんの言語、j＝日本語、ok＝確認済みかどうか
  function line(item, varsP, varsJ) {
    const r = tx(item, S.lang);
    return { p: fill(r.t, varsP), j: fill(item.ja, varsJ || varsP), ok: r.checked, missing: r.missing };
  }
  function joinLines(lines, sepP, sepJ) {
    return {
      p: lines.map(l => l.p).join(sepP),
      j: lines.map(l => l.j).join(sepJ),
      ok: lines.every(l => l.ok),
      missing: lines.some(l => l.missing)
    };
  }
  // 患者さんの言語（上）と日本語（下）を並べた表示
  function biEl(ln, cls) {
    const w = el('div', { class: 'bi' + (cls ? ' ' + cls : '') },
      el('div', { class: 'p', lang: curLang().voice }, ln.p));
    if (ln.j && ln.j.trim() !== String(ln.p).trim()) w.appendChild(el('div', { class: 'j', lang: 'ja' }, ln.j));
    if (!ln.ok) w.appendChild(el('span', { class: 'unv' + (ln.mt ? ' mt' : '') }, ln.mt ? '機械翻訳' : ln.missing ? '訳なし' : '未確認'));
    return w;
  }

  /* ---------- 音声読み上げ（ブラウザの機能。端末の中だけで動く） ---------- */
  const hasTTS = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  let voices = [];
  const norm = s => String(s || '').replace('_', '-').toLowerCase();
  function findVoice(code) {
    const c = norm(code), base = c.split('-')[0];
    return voices.find(v => norm(v.lang) === c) || voices.find(v => norm(v.lang).split('-')[0] === base) || null;
  }
  function voiceOK(code) {
    if (!hasTTS) return false;
    if (!voices.length) return true; // 音声の一覧がまだ読み込まれていない端末では、とりあえず試す
    return !!findVoice(code || curLang().voice);
  }
  function speakAs(text, code) {
    if (!hasTTS || !text) return;
    const v = findVoice(code);
    if (voices.length && !v) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = code;
      if (v) u.voice = v;
      u.rate = S.rate;
      speechSynthesis.speak(u);
    } catch (e) { /* 読み上げできなくても表示は使える */ }
  }
  function speakLines(lines) {
    const L = curLang();
    const sep = /^(zh|ja)/.test(L.voice) ? '。 ' : '. ';
    speakAs(lines.map(l => l.p).join(sep), L.voice);
  }
  function stopSpeak() { if (hasTTS) try { speechSynthesis.cancel(); } catch (e) { /* なにもしない */ } }
  function loadVoices() {
    if (!hasTTS) return;
    voices = speechSynthesis.getVoices() || [];
    applyBody();
  }
  if (hasTTS) {
    if (speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', loadVoices);
    else speechSynthesis.onvoiceschanged = loadVoices;
  }

  /* ---------- 全体の表示 ---------- */
  function applyBody() {
    const b = document.body.classList;
    b.toggle('nurse', S.mode === 'nurse');
    b.toggle('patient', S.mode !== 'nurse');
    b.toggle('xl', S.size === 'xl');
    b.toggle('novoice', !!S.lang && !voiceOK());
  }

  function render() {
    applyBody();
    closeOv();
    app.innerHTML = '';
    if (!S.lang || S.picking) {
      app.className = 'picking';
      app.appendChild(picker());
      return;
    }
    app.className = '';
    if (!S.cat) S.cat = Object.keys(S.counts).length ? 'fav' : 'condition';
    app.append(
      header(),
      el('div', { id: 'main' },
        nav(),
        el('div', { id: 'content' }),
        el('div', { id: 'ov', onclick: closeOv })),
      bar());
    renderContent();
  }

  /* ---------- ① 言語を選ぶ画面 ---------- */
  function picker() {
    const heads = el('div', { class: 'pk-head' },
      LANGS.map(l => el('div', { lang: l.voice }, tx(get('ui_chooseLang'), l.code).t)));
    const grid = el('div', { class: 'langgrid' },
      LANGS.map(l => el('button', { class: 'langpick', onclick: () => confirmLang(l) },
        l.flags ? el('span', { class: 'flags', 'aria-hidden': 'true' }, l.flags) : null,
        el('span', { class: 'nm', lang: l.voice }, l.name),
        el('span', { class: 'ja' }, l.jaName))));
    return el('div', { class: 'picker' },
      el('div', { class: 'pk-globe', 'aria-hidden': 'true' }, '🌐'),
      heads, grid,
      el('p', { class: 'note center' }, '看護師の方へ：何語かわからないときは、タブレットを患者さんに渡して選んでもらってください。'),
      S.lang ? el('button', { class: 'bigbtn ghost', onclick: () => { S.picking = false; render(); } }, 'もどる') : null);
  }
  // タップした言語で「この言葉でいいですか？」と表示・読み上げて、確かめてから決める
  function confirmLang(l) {
    const old = document.getElementById('pkconfirm');
    if (old) old.remove();
    const q = tx(get('ui_isThisYourLang'), l.code).t;
    const yes = get('yes'), no = get('no');
    const box = el('div', { id: 'pkconfirm', onclick: e => { if (e.target === box) close(); } },
      el('div', { class: 'pkbox' },
        l.flags ? el('div', { class: 'flags big', 'aria-hidden': 'true' }, l.flags) : null,
        el('div', { class: 'nm', lang: l.voice }, l.name),
        el('div', { class: 'q', lang: l.voice }, q),
        el('div', { class: 'qj' }, l.jaName + '：' + get('ui_isThisYourLang').ja),
        el('div', { class: 'pkbtns' },
          el('button', { class: 'yn yes', onclick: () => { close(); chooseLang(l.code); } },
            el('span', { class: 'ic', 'aria-hidden': 'true' }, yes.icon), el('span', { lang: l.voice }, tx(yes, l.code).t)),
          el('button', { class: 'yn no', onclick: close },
            el('span', { class: 'ic', 'aria-hidden': 'true' }, no.icon), el('span', { lang: l.voice }, tx(no, l.code).t)))));
    function close() { stopSpeak(); box.remove(); }
    app.appendChild(box);
    speakAs(q, l.voice);
  }
  function chooseLang(code) {
    if (code !== S.lang) resetInputs();   // 同じ言語を選びなおしたときは、履歴などを残す
    S.lang = code;
    S.picking = false;
    store.set('lang', code);
    // パソコンの Chrome / Edge では、「入力して訳す」の準備（言語データのダウンロード）を今のうちに始めておく
    prepareLang(curLang());
    render();
  }

  /* ---------- 上の帯 ---------- */
  function header() {
    const L = curLang();
    return el('header', { id: 'top' },
      el('button', { class: 'hbtn nurse-only', onclick: () => { S.picking = true; render(); } }, '🌐 ', el('span', { lang: L.voice }, L.name)),
      el('div', { class: 'langname patient-only', lang: L.voice }, '🌐 ' + L.name),
      el('div', { class: 'ttl' }, '指差し会話シート'),
      el('button', { class: 'hbtn nurse-only', onclick: () => openTranslate() }, '✍ 入力して訳す'),
      el('button', { class: 'hbtn nurse-only', onclick: () => setMode('patient') }, '🔒 患者モードへ'),
      lockBtn(),
      el('button', { class: 'hbtn nurse-only', onclick: openSettings }, '⚙ 設定'));
  }

  // 患者モード → 看護師モード：🔒を3秒長押し
  function lockBtn() {
    const b = el('button', { class: 'hbtn lock patient-only', 'aria-label': '看護師モードに戻る（3秒長押し）' },
      el('span', { class: 'lockfill' }), el('span', { class: 'lockic' }, '🔒'));
    let timer = null, started = 0;
    const start = e => {
      e.preventDefault();
      started = Date.now();
      b.classList.add('pressing');
      timer = setTimeout(() => {
        timer = null;
        b.classList.remove('pressing');
        setMode('nurse');
        toast('看護師モードにしました');
      }, 3000);
    };
    const stop = () => {
      if (!timer) return;
      clearTimeout(timer);
      timer = null;
      b.classList.remove('pressing');
      if (Date.now() - started < 3000) toast('看護師の方へ：🔒を3秒長押しすると戻ります');
    };
    b.addEventListener('pointerdown', start);
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, stop));
    b.addEventListener('contextmenu', e => e.preventDefault());
    return b;
  }
  function setMode(m) {
    S.mode = m;
    store.set('mode', m);
    closeModal();
    applyBody();
    if (m === 'patient') toast('患者モードにしました（戻すときは🔒を3秒長押し）');
  }

  /* ---------- カテゴリ ---------- */
  function nav() {
    return el('nav', { id: 'nav' },
      CATS.filter(c => c.tab).map(c =>
        el('button', {
          class: 'tab' + (S.cat === c.id ? ' on' : ''), 'data-cat': c.id,
          onclick: () => {
            S.cat = c.id;
            document.querySelectorAll('#nav .tab').forEach(t => t.classList.toggle('on', t.getAttribute('data-cat') === c.id));
            closeOv();
            renderContent();
          }
        },
        el('span', { class: 'ic', 'aria-hidden': 'true' }, c.icon || ''),
        biEl(line(c), 'tabtxt'))));
  }

  function renderContent() {
    const c = document.getElementById('content');
    if (!c) return;
    c.innerHTML = '';
    c.scrollTop = 0;
    const cat = CATS.find(x => x.id === S.cat) || CATS[0];
    syncBar();
    if (cat.view === 'fav') favView(c);
    else if (cat.view === 'pain') painView(c);
    else if (cat.view === 'number') numberView(c);
    else if (cat.view === 'food') foodView(c);
    else if (cat.view === 'explain') explainView(c);
    else if (cat.view === 'history') historyView(c);
    else if (cat.view === 'ask') askView(c, cat);
    else c.appendChild(el('div', { class: 'grid' }, phrasesOf(cat.id).map(p => card(p))));
  }

  function card(p, extraCls, badge) {
    const ln = line(p);
    return el('button', {
      class: 'card' + (extraCls ? ' ' + extraCls : ''),
      onclick: () => { bump(p.id); showLines([ln], p.icon, null, false, repliesFor(p), answersFor(p)); }
    },
    el('span', { class: 'ic', 'aria-hidden': 'true' }, p.icon || ''),
    biEl(ln),
    el('span', { class: 'spk', 'aria-hidden': 'true' }, '🔊'),
    badge ? el('span', { class: 'cnt nurse-only' }, badge) : null);
  }
  function bump(id) {
    S.counts[id] = (S.counts[id] || 0) + 1;
    store.set('counts', S.counts);
  }

  /* ---------- ⭐よく使う ---------- */
  function favView(c) {
    const order = new Map(D.phrases.map((p, i) => [p.id, i]));
    const ids = Object.keys(S.counts)
      .filter(id => P[id] && S.counts[id] > 0 && LIST_CATS.includes(P[id].category))
      .sort((a, b) => S.counts[b] - S.counts[a] || order.get(a) - order.get(b))
      .slice(0, 12);
    if (!ids.length) {
      c.appendChild(el('div', { class: 'empty' }, el('div', { class: 'ic' }, '⭐'), biEl(line(get('ui_favEmpty')))));
      return;
    }
    c.appendChild(el('div', { class: 'grid' }, ids.map(id => card(P[id], '', S.counts[id] + '回'))));
  }

  /* ---------- 痛み ---------- */
  const pain = { parts: [], level: null, types: [] };
  const levelGroup = n => (n === 0 ? 0 : Math.min(5, Math.ceil(n / 2)));

  // 体のイラスト（[形, 座標, 場所のID]）
  const ARM_L = ['path', { d: 'M45 86 L26 93 L13 192 L37 195 L47 124 Z' }, 'b_arm'];
  const ARM_R = ['path', { d: 'M115 86 L134 93 L147 192 L123 195 L113 124 Z' }, 'b_arm'];
  const HAND_L = ['ellipse', { cx: 25, cy: 210, rx: 14, ry: 17 }, 'b_hand'];
  const HAND_R = ['ellipse', { cx: 135, cy: 210, rx: 14, ry: 17 }, 'b_hand'];
  const LEG_L = ['path', { d: 'M51 226 L79 232 L77 356 L56 356 Z' }, 'b_leg'];
  const LEG_R = ['path', { d: 'M109 226 L81 232 L83 356 L104 356 Z' }, 'b_leg'];
  const FOOT_L = ['ellipse', { cx: 63, cy: 372, rx: 17, ry: 12 }, 'b_foot'];
  const FOOT_R = ['ellipse', { cx: 97, cy: 372, rx: 17, ry: 12 }, 'b_foot'];
  const BODY = {
    front: [
      ['ellipse', { cx: 80, cy: 36, rx: 25, ry: 29 }, 'b_head'],
      ['rect', { x: 69, y: 64, width: 22, height: 18 }, 'b_neck'],
      ['path', { d: 'M46 84 Q80 74 114 84 L112 140 L48 140 Z' }, 'b_chest'],
      ['rect', { x: 48, y: 140, width: 64, height: 40 }, 'b_stomach'],
      ['path', { d: 'M48 180 H112 L110 220 Q80 232 50 220 Z' }, 'b_lowerabdomen'],
      ARM_L, ARM_R, HAND_L, HAND_R, LEG_L, LEG_R, FOOT_L, FOOT_R
    ],
    back: [
      ['ellipse', { cx: 80, cy: 36, rx: 25, ry: 29 }, 'b_head'],
      ['rect', { x: 69, y: 64, width: 22, height: 18 }, 'b_neck'],
      ['path', { d: 'M46 84 Q80 74 114 84 L112 162 L48 162 Z' }, 'b_back'],
      ['rect', { x: 48, y: 162, width: 64, height: 30 }, 'b_lowerback'],
      ['path', { d: 'M48 192 H112 L110 222 Q80 234 50 222 Z' }, 'b_hip'],
      ARM_L, ARM_R, HAND_L, HAND_R, LEG_L, LEG_R, FOOT_L, FOOT_R
    ]
  };
  const DECO = {
    front: [
      ['circle', { cx: 71, cy: 33, r: 3, class: 'deco fill' }],
      ['circle', { cx: 89, cy: 33, r: 3, class: 'deco fill' }],
      ['path', { d: 'M71 47 Q80 53 89 47', class: 'deco' }]
    ],
    back: [
      ['path', { d: 'M57 22 Q80 2 103 22', class: 'deco' }],
      ['path', { d: 'M80 90 V158', class: 'deco dash' }],
      ['path', { d: 'M80 196 V222', class: 'deco' }]
    ]
  };

  function bodyFig(side) {
    const svg = sv('svg', { viewBox: '0 0 160 390', class: 'bodysvg', role: 'img', 'aria-label': side === 'front' ? '体の前' : '体の後ろ' });
    BODY[side].forEach(([tag, attrs, part]) => {
      const n = sv(tag, Object.assign({ class: 'part', 'data-part': part }, attrs), sv('title', {}, get(part).ja));
      n.addEventListener('click', () => { toggleIn(pain.parts, part); refreshPain(); });
      svg.appendChild(n);
    });
    DECO[side].forEach(([tag, attrs]) => svg.appendChild(sv(tag, attrs)));
    return el('div', { class: 'fig' }, svg, biEl(line(get(side === 'front' ? 'ui_front' : 'ui_rear')), 'xs center'));
  }

  // 痛みの顔（オリジナルの簡単な絵）
  function face(i) {
    const colors = ['#43a047', '#9ccc65', '#fdd835', '#ffb300', '#fb8c00', '#e53935'];
    const curve = [16, 9, 0, -7, -13, -18][i];
    const s = sv('svg', { viewBox: '0 0 100 100', class: 'facesvg', 'aria-hidden': 'true' });
    s.appendChild(sv('circle', { cx: 50, cy: 50, r: 45, fill: colors[i], stroke: '#333', 'stroke-width': 3 }));
    if (i <= 1) {
      s.appendChild(sv('path', { d: 'M27 42 Q34 33 41 42', fill: 'none', stroke: '#222', 'stroke-width': 4, 'stroke-linecap': 'round' }));
      s.appendChild(sv('path', { d: 'M59 42 Q66 33 73 42', fill: 'none', stroke: '#222', 'stroke-width': 4, 'stroke-linecap': 'round' }));
    } else {
      s.appendChild(sv('circle', { cx: 34, cy: 42, r: 5, fill: '#222' }));
      s.appendChild(sv('circle', { cx: 66, cy: 42, r: 5, fill: '#222' }));
    }
    if (i >= 3) {
      const t = (i - 2) * 3;
      s.appendChild(sv('path', { d: `M23 ${30} L41 ${30 - t}`, stroke: '#222', 'stroke-width': 4, 'stroke-linecap': 'round' }));
      s.appendChild(sv('path', { d: `M77 ${30} L59 ${30 - t}`, stroke: '#222', 'stroke-width': 4, 'stroke-linecap': 'round' }));
    }
    s.appendChild(sv('path', { d: `M30 68 Q50 ${68 + curve * 1.6} 70 68`, fill: 'none', stroke: '#222', 'stroke-width': 4, 'stroke-linecap': 'round' }));
    if (i === 5) s.appendChild(sv('path', { d: 'M72 50 q-5 9 0 13 q5 -4 0 -13 Z', fill: '#4fc3f7', stroke: '#0277bd', 'stroke-width': 1.5 }));
    return s;
  }

  function chip(id, onPick, cls, varsP, varsJ) {
    const item = get(id);
    return el('button', { class: 'chip' + (cls ? ' ' + cls : ''), 'data-id': id, onclick: onPick },
      item.icon ? el('span', { class: 'ic', 'aria-hidden': 'true' }, item.icon) : null,
      biEl(line(item, varsP, varsJ), 'sm'));
  }
  function stepHead(mark, ln) {
    return el('h2', { class: 'step' }, el('span', { class: 'stepnum' }, String(mark)), biEl(ln));
  }
  function showBtn(fn) {
    return el('button', { class: 'bigbtn', onclick: fn }, el('span', { class: 'ic', 'aria-hidden': 'true' }, '🔊'), biEl(line(get('ui_show')), 'btn'));
  }
  function clearBtn(fn) {
    return el('button', { class: 'bigbtn ghost', onclick: fn }, biEl(line(get('ui_clear')), 'btn'));
  }

  function painView(c) {
    const q1 = el('section', { class: 'panel' },
      stepHead(1, line(get('ui_whereHurts'))),
      el('div', { class: 'figs' }, bodyFig('front'), bodyFig('back')),
      el('div', { class: 'subh' }, biEl(line(get('ui_otherPlaces')), 'xs')),
      el('div', { class: 'chips' }, ['b_eyes', 'b_ears', 'b_mouth', 'b_throat'].map(id =>
        chip(id, () => { toggleIn(pain.parts, id); refreshPain(); }))));
    const q2 = el('section', { class: 'panel' },
      stepHead(2, line(get('ui_howMuch'))),
      el('div', { class: 'levels' }, range(11).map(n =>
        el('button', { class: 'lv lv' + n, 'data-lv': n, onclick: () => { pain.level = pain.level === n ? null : n; refreshPain(); } }, String(n)))),
      el('div', { class: 'faces' }, range(6).map(i =>
        el('button', { class: 'facebtn', 'data-face': i, onclick: () => { pain.level = i * 2; refreshPain(); } },
          face(i), biEl(line(get('pl' + i)), 'xs center')))));
    const q3 = el('section', { class: 'panel' },
      stepHead(3, line(get('ui_whatKind'))),
      el('div', { class: 'chips' }, phrasesOf('paintype').map(p =>
        chip(p.id, () => { toggleIn(pain.types, p.id); refreshPain(); }))));
    c.append(
      el('div', { class: 'pain' }, el('div', { class: 'col' }, q1), el('div', { class: 'col' }, q2, q3)),
      el('div', { class: 'sumbar', id: 'painsum' }));
    refreshPain();
  }

  function painLines() {
    const L = curLang();
    const lines = [];
    if (pain.parts.length) lines.push(joinLines(pain.parts.map(id => line(get(id))), L.sep, '、'));
    if (pain.level != null) {
      const l = line(get('pl' + levelGroup(pain.level)));
      lines.push({ p: pain.level + ' / 10 — ' + l.p, j: pain.level + ' / 10 — ' + l.j, ok: l.ok, missing: l.missing });
    }
    if (pain.types.length) lines.push(joinLines(pain.types.map(id => line(get(id))), L.sep, '、'));
    return lines;
  }

  function refreshPain() {
    const root = document.getElementById('content');
    if (!root) return;
    root.querySelectorAll('[data-part]').forEach(n => n.classList.toggle('on', pain.parts.includes(n.getAttribute('data-part'))));
    root.querySelectorAll('.chip[data-id]').forEach(n => {
      const id = n.getAttribute('data-id');
      n.classList.toggle('on', pain.parts.includes(id) || pain.types.includes(id));
    });
    root.querySelectorAll('[data-lv]').forEach(n => n.classList.toggle('on', Number(n.getAttribute('data-lv')) === pain.level));
    root.querySelectorAll('[data-face]').forEach(n => n.classList.toggle('on', pain.level != null && levelGroup(pain.level) === Number(n.getAttribute('data-face'))));
    const s = document.getElementById('painsum');
    if (!s) return;
    s.innerHTML = '';
    const lines = painLines();
    s.hidden = !lines.length;
    if (!lines.length) return;
    s.append(
      el('div', { class: 'lines' }, el('span', { class: 'ic', 'aria-hidden': 'true' }, '🤕'), el('div', {}, lines.map(l => biEl(l, 'sm')))),
      el('div', { class: 'btnrow' },
        showBtn(() => showLines(painLines(), '🤕', null, false, repliesOfCat('pain'))),
        clearBtn(() => { pain.parts = []; pain.level = null; pain.types = []; refreshPain(); })));
  }

  /* ---------- 数字・時間 ---------- */
  const num = { n: '', unit: null, rel: null };
  const clk = { day: null, h: null, m: 0, pm: false };
  const strip = { n: '', x: '' };

  // 言語を変えたとき（＝別の患者さんのとき）に、画面で選んだ内容と履歴をすべて消す
  function resetInputs() {
    pain.parts = []; pain.level = null; pain.types = [];
    num.n = ''; num.unit = null; num.rel = null;
    clk.day = null; clk.h = null; clk.m = 0; clk.pm = false;
    diet.sel = [];
    expl.proc = null; expl.i = 0;
    hist.length = 0;
    mt.text = ''; mt.out = null;
  }

  function numberView(c) {
    c.appendChild(el('div', { class: 'grid sm' }, phrasesOf('numq').map(p => card(p, 'sm'))));

    const numSec = el('section', { class: 'panel' },
      stepHead('#', line(get('ui_number'))),
      el('div', { class: 'disp', id: 'numdisp' }),
      el('div', { class: 'keys' }, ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '⌫'].map(k =>
        el('button', { class: 'key', onclick: () => numKey(k), 'aria-label': k === '⌫' ? '1文字消す' : k }, k))),
      el('div', { class: 'chips' }, phrasesOf('unit').map(p =>
        chip(p.id, () => { num.unit = num.unit === p.id ? null : p.id; refreshNum(); }, 'unit-chip', strip))),
      el('div', { class: 'chips' }, ['t_ago', 't_later'].map(id =>
        chip(id, () => { num.rel = num.rel === id ? null : id; refreshNum(); }, 'rel-chip', strip))),
      el('div', { class: 'btnrow' },
        showBtn(() => { const l = numLine(); if (l) showLines([l], '🔢'); }),
        clearBtn(() => { num.n = ''; num.unit = null; num.rel = null; refreshNum(); })));

    const clkSec = el('section', { class: 'panel' },
      stepHead('🕒', line(get('ui_clock'))),
      el('div', { class: 'disp', id: 'clkdisp' }),
      el('div', { class: 'chips center' }, ['t_yesterday', 't_today', 't_tomorrow'].map(id =>
        chip(id, () => { clk.day = clk.day === id ? null : id; refreshClock(); }, 'day-chip'))),
      el('div', { class: 'chips center' }, ['t_am', 't_pm'].map(id =>
        chip(id, () => { clk.pm = id === 't_pm'; refreshClock(); }, 'ampm-chip'))),
      el('div', { class: 'dial', id: 'dial' }),
      el('div', { class: 'subh' }, biEl(line(get('ui_minutes')), 'xs')),
      el('div', { class: 'chips center' }, [0, 15, 30, 45].map(m =>
        el('button', { class: 'chip min-chip', 'data-min': m, onclick: () => { clk.m = m; refreshClock(); } }, ':' + pad(m)))),
      el('div', { class: 'btnrow' },
        showBtn(() => { const l = clockLine(); if (l) showLines([l], '🕒'); }),
        clearBtn(() => { clk.day = null; clk.h = null; clk.m = 0; clk.pm = false; refreshClock(); })));

    c.appendChild(el('div', { class: 'numwrap' }, numSec, clkSec));
    refreshNum();
    refreshClock();
  }

  function numKey(k) {
    if (k === '⌫') num.n = num.n.slice(0, -1);
    else if (k === '.') { if (!num.n.includes('.') && num.n.length < 5) num.n = (num.n || '0') + '.'; }
    else if (num.n.length < 6) num.n = num.n === '0' ? k : num.n + k;
    refreshNum();
  }
  function numLine() {
    if (!num.n) return null;
    let p = num.n, j = num.n, ok = true, missing = false;
    if (num.unit) { const l = line(get(num.unit), { n: num.n }); p = l.p; j = l.j; ok = l.ok; missing = l.missing; }
    if (num.rel) {
      const item = get(num.rel), r = tx(item, S.lang);
      p = fill(r.t, { x: p }); j = fill(item.ja, { x: j });
      ok = ok && r.checked; missing = missing || r.missing;
    }
    return { p, j, ok, missing };
  }
  function refreshNum() {
    const d = document.getElementById('numdisp');
    if (!d) return;
    d.innerHTML = '';
    const l = numLine();
    d.appendChild(l ? biEl(l, 'big') : el('div', { class: 'placeholder' }, '—'));
    document.querySelectorAll('#content .unit-chip').forEach(n => n.classList.toggle('on', n.getAttribute('data-id') === num.unit));
    document.querySelectorAll('#content .rel-chip').forEach(n => n.classList.toggle('on', n.getAttribute('data-id') === num.rel));
  }

  function clockLine() {
    if (clk.h == null) return null;
    const h12 = clk.h;
    const h24 = clk.pm ? (h12 % 12) + 12 : h12 % 12;
    const ap = line(get(clk.pm ? 't_pm' : 't_am'));
    const tmpl = get(clk.m === 0 ? 't_clockhour' : 't_clock');
    const base = { h12, h24, m: clk.m, mm: pad(clk.m) };
    let l = line(tmpl, Object.assign({ ampm: ap.p }, base), Object.assign({ ampm: ap.j }, base));
    if (/\{ampm\}/.test(tx(tmpl, S.lang).t)) { l.ok = l.ok && ap.ok; l.missing = l.missing || ap.missing; }
    if (clk.day) {
      const d = line(get(clk.day));
      l = { p: d.p + ' ' + l.p, j: d.j + ' ' + l.j, ok: l.ok && d.ok, missing: l.missing || d.missing };
    }
    return l;
  }
  function dialSvg() {
    const s = sv('svg', { viewBox: '0 0 240 240', class: 'dialsvg', role: 'img', 'aria-label': '時計' });
    s.appendChild(sv('circle', { cx: 120, cy: 120, r: 116, class: 'dialface' }));
    if (clk.h != null) {
      const ha = ((clk.h % 12) + clk.m / 60) * 30 * Math.PI / 180;
      const ma = clk.m * 6 * Math.PI / 180;
      s.appendChild(sv('line', { x1: 120, y1: 120, x2: 120 + 48 * Math.sin(ha), y2: 120 - 48 * Math.cos(ha), class: 'hand hh' }));
      s.appendChild(sv('line', { x1: 120, y1: 120, x2: 120 + 66 * Math.sin(ma), y2: 120 - 66 * Math.cos(ma), class: 'hand mh' }));
    }
    s.appendChild(sv('circle', { cx: 120, cy: 120, r: 6, class: 'pin' }));
    for (let h = 1; h <= 12; h++) {
      const a = h * 30 * Math.PI / 180;
      const x = 120 + 92 * Math.sin(a), y = 120 - 92 * Math.cos(a);
      s.appendChild(sv('g', { class: 'hr' + (clk.h === h ? ' on' : ''), onclick: () => { clk.h = h; refreshClock(); } },
        sv('circle', { cx: x, cy: y, r: 20 }),
        sv('text', { x, y }, String(h))));
    }
    return s;
  }
  function refreshClock() {
    const d = document.getElementById('clkdisp');
    if (!d) return;
    d.innerHTML = '';
    const l = clockLine();
    d.appendChild(l ? biEl(l, 'big') : el('div', { class: 'placeholder' }, '— : —'));
    const dial = document.getElementById('dial');
    dial.innerHTML = '';
    dial.appendChild(dialSvg());
    document.querySelectorAll('#content .day-chip').forEach(n => n.classList.toggle('on', n.getAttribute('data-id') === clk.day));
    document.querySelectorAll('#content .ampm-chip').forEach(n => n.classList.toggle('on', n.getAttribute('data-id') === (clk.pm ? 't_pm' : 't_am')));
    document.querySelectorAll('#content .min-chip').forEach(n => n.classList.toggle('on', Number(n.getAttribute('data-min')) === clk.m));
  }

  /* ---------- 🍚食事（食べられないもの・食事の決まり） ---------- */
  const diet = { sel: [] };   // 選んだ内容は保存しない（画面を閉じる・言語を変えると消える）

  // 看護師からの質問：グループ（体調・入院のとき・確認）ごとに見出しをつけて並べる
  function askView(c, cat) {
    const all = phrasesOf(cat.id);
    (cat.groups || []).forEach(g => {
      const ps = all.filter(p => p.group === g.id);
      if (!ps.length) return;
      c.append(
        el('div', { class: 'subh big' }, biEl(line(get(g.label)), 'sm')),
        el('div', { class: 'grid' }, ps.map(p => card(p))));
    });
    const rest = all.filter(p => !(cat.groups || []).some(g => g.id === p.group));
    if (rest.length) c.append(el('div', { class: 'grid' }, rest.map(p => card(p))));
  }

  function foodView(c) {
    c.append(
      el('section', { class: 'panel' },
        stepHead('🍽', line(get('ui_dietTitle'))),
        el('div', { class: 'chips' }, phrasesOf('diet').map(p =>
          chip(p.id, () => { toggleIn(diet.sel, p.id); refreshDiet(); }, 'diet-chip')))),
      el('div', { class: 'subh big' }, biEl(line(get('ui_otherFood')), 'sm')),
      el('div', { class: 'grid' }, phrasesOf('food').map(p => card(p))),
      el('div', { class: 'sumbar', id: 'dietsum' }));
    refreshDiet();
  }
  function dietLines() {
    // 選んだ順ではなく、一覧の順に並べる
    return phrasesOf('diet').filter(p => diet.sel.includes(p.id)).map(p => line(p));
  }
  function refreshDiet() {
    document.querySelectorAll('#content .diet-chip').forEach(n => n.classList.toggle('on', diet.sel.includes(n.getAttribute('data-id'))));
    const s = document.getElementById('dietsum');
    if (!s) return;
    s.innerHTML = '';
    const lines = dietLines();
    s.hidden = !lines.length;
    if (!lines.length) return;
    s.append(
      el('div', { class: 'lines' }, el('span', { class: 'ic', 'aria-hidden': 'true' }, '🍽'), el('div', { class: 'stack' }, lines.map(l => biEl(l, 'sm')))),
      el('div', { class: 'btnrow' },
        showBtn(() => showLines(dietLines(), '🍽', null, false, repliesOfCat('diet'))),
        clearBtn(() => { diet.sel = []; refreshDiet(); })));
  }

  /* ---------- 📋検査・処置の説明（1枚ずつ見せる） ---------- */
  const expl = { proc: null, i: 0 };

  function explainView(c) {
    if (expl.proc && P[expl.proc]) { stepView(c); return; }
    c.append(
      el('p', { class: 'note nurse-only' }, '説明する検査・処置を選んでください。1枚ずつ、患者さんの言葉で表示して読み上げます。内容は data/phrases.js で直せます。'),
      el('div', { class: 'grid' }, phrasesOf('proc').map(p => {
        const ln = line(p);
        return el('button', { class: 'card', onclick: () => { expl.proc = p.id; expl.i = 0; renderContent(); } },
          el('span', { class: 'ic', 'aria-hidden': 'true' }, p.icon || ''),
          biEl(ln),
          el('span', { class: 'cnt' }, (p.steps || []).length + ' ▶'));
      })));
  }
  function stepView(c) {
    const p = P[expl.proc];
    const steps = (p.steps || []).map(get);
    const n = steps.length;
    if (expl.i >= n) expl.i = Math.max(0, n - 1);
    const st = steps[expl.i];
    const ln = st ? line(st) : line(p);
    const go = d => { expl.i = Math.min(n - 1, Math.max(0, expl.i + d)); renderContent(); };
    const navBtn = (id, d, disabled, cls) => el('button', { class: 'bigbtn ' + cls, disabled, onclick: () => go(d) }, biEl(line(get(id)), 'btn'));

    c.append(
      el('div', { class: 'stephead' },
        el('button', { class: 'bigbtn ghost', onclick: () => { expl.proc = null; stopSpeak(); renderContent(); } }, '◀ ', biEl(line(get('ui_toList')), 'btn')),
        el('div', { class: 'stepttl' }, el('span', { class: 'ic', 'aria-hidden': 'true' }, p.icon || ''), biEl(line(p), 'sm'))),
      el('div', { class: 'dots', 'aria-label': (expl.i + 1) + ' / ' + n },
        range(n).map(i => el('button', { class: 'dot' + (i === expl.i ? ' on' : '') + (i < expl.i ? ' done' : ''), onclick: () => { expl.i = i; renderContent(); } }, String(i + 1)))),
      // 「前へ・次へ」はスクロールしなくても押せるように、説明の上に置く
      el('div', { class: 'btnrow steprow' },
        navBtn('ui_prev', -1, expl.i === 0, 'ghost'),
        el('button', { class: 'bigbtn ghost', onclick: () => showLines([line(get('ui_understand'))], '❓') }, '❓ ', biEl(line(get('ui_understand')), 'btn')),
        navBtn('ui_next', 1, expl.i >= n - 1, '')),
      el('section', { class: 'stepcard' },
        el('div', { class: 'stepno' }, (expl.i + 1) + ' / ' + n),
        el('button', { class: 'ovspk', 'aria-label': 'もう一度読み上げる', onclick: () => speakLines([ln]) }, '🔊'),
        el('div', { class: 'ovic', 'aria-hidden': 'true' }, (st && st.icon) || ''),
        biEl(ln, 'huge')));
    speakLines([ln]);
    logHist([ln], (st && st.icon) || p.icon);
  }

  /* ---------- 🕘会話の履歴（保存しない。画面を閉じる・言語を変えると消える） ---------- */
  const hist = [];
  const HIST_MAX = 100;
  function logHist(lines, icon, kind, replies, answers) {
    if (!lines || !lines.length) return;
    const key = lines.map(l => l.p).join('\n');
    const last = hist[hist.length - 1];
    // 同じものを続けて見せたときは、時刻だけ新しくする
    if (last && last.key === key) { last.at = new Date(); return; }
    hist.push({ at: new Date(), lines, icon, kind, key, replies: replies || [], answers: answers || [] });
    if (hist.length > HIST_MAX) hist.shift();
  }
  function historyView(c) {
    c.appendChild(el('p', { class: 'note nurse-only' },
      '見せたフレーズが新しい順に並びます（最大' + HIST_MAX + '件）。タップすると、もう一度大きく見せます。' +
      'この履歴は端末に保存しません。アプリを閉じる・言語を変える・「履歴を消す」で消えます。'));
    if (!hist.length) {
      c.appendChild(el('div', { class: 'empty' }, el('div', { class: 'ic' }, '🕘'), biEl(line(get('ui_histEmpty')))));
      return;
    }
    c.appendChild(el('div', { class: 'histlist' }, hist.slice().reverse().map(h =>
      el('button', { class: 'hist' + (h.kind ? ' ' + h.kind : ''), onclick: () => showLines(h.lines, h.icon, h.kind, true, h.replies, h.answers) },
        el('span', { class: 'tm' }, pad(h.at.getHours()) + ':' + pad(h.at.getMinutes())),
        h.kind === 'reply' ? el('span', { class: 'who', title: '看護師の返事' }, '👩‍⚕️➜') : null,
        el('span', { class: 'ic', 'aria-hidden': 'true' }, h.icon || ''),
        el('div', { class: 'stack' }, h.lines.map(l => biEl(l, 'sm')))))));
    c.appendChild(el('div', { class: 'btnrow nurse-only' },
      el('button', {
        class: 'bigbtn ghost', onclick: () => {
          if (!confirm('会話の履歴をすべて消します。よろしいですか？')) return;
          hist.length = 0; renderContent(); toast('履歴を消しました');
        }
      }, '🗑 履歴を消す')));
  }

  /* ---------- はい／いいえ／わからない（いつも下に表示） ---------- */
  function bar() {
    return el('div', { id: 'bar' },
      [['yes', 'yes'], ['no', 'no'], ['dontknow', 'dk']].map(([id, k]) => {
        const p = get(id);
        return el('button', { class: 'yn ' + k, onclick: () => showLines([line(p)], p.icon, 'yn-' + k) },
          el('span', { class: 'ic', 'aria-hidden': 'true' }, p.icon),
          biEl(line(p)));
      }));
  }

  /* ---------- 大きく見せる画面 ---------- */
  // replies：患者さんの言葉のときに出す「看護師の返事」の候補（フレーズのID）
  // answers：看護師の質問のときに出す「患者さんの答え」の候補（フレーズのID）
  function showLines(lines, icon, kind, fromHistory, replies, answers) {
    const ov = document.getElementById('ov');
    if (!ov || !lines.length) return;
    replies = (replies || []).filter(id => P[id]);
    answers = (answers || []).filter(id => P[id]);
    if (!fromHistory) logHist(lines, icon, kind, replies, answers);
    ov.className = 'show' + (kind ? ' ' + kind : '') + (replies.length || answers.length ? ' hasreplies' : '');
    // 看護師の返事を見せたら帯を出す。はい／いいえの答えを見せている間も、そのまま出しておく
    // ただし、選択肢から答えてもらう返事（「食べられないものを、下から選んでください」など）では帯を出さず、選択肢を広く見せる
    if (kind === 'reply') { if (answers.length) hideBar(); else syncBar(true); }
    else if (!(kind && kind.startsWith('yn-'))) syncBar();
    ov.innerHTML = '';
    ov.appendChild(el('div', { class: 'ovbox' },
      kind === 'reply' ? el('div', { class: 'ovwho', 'aria-hidden': 'true' }, '👩‍⚕️ ➜') : null,
      icon ? el('div', { class: 'ovic', 'aria-hidden': 'true' }, icon) : null,
      lines.map(l => biEl(l, 'huge')),
      el('div', { class: 'ovbtns' },
        el('button', { class: 'ovspk', 'aria-label': 'もう一度読み上げる', onclick: e => { e.stopPropagation(); speakLines(lines); } }, '🔊'),
        el('button', { class: 'ovclose', 'aria-label': 'とじる' }, '✕')),
      answers.length ? answerBox(answers) : null,
      replies.length ? replyBox(replies) : null));
    fitOv();
    speakLines(lines);
  }
  // 患者さんが答えを選ぶところ（患者さんの言葉を大きく、日本語を小さく）。選んだ答えには、看護師が返事を選べる
  function answerBox(answers) {
    const head = line(get('ui_pickAnswer'));
    return el('div', { class: 'replies answers', onclick: e => e.stopPropagation() },
      el('div', { class: 'rph' }, '👉 ', biEl(head, 'sm')),
      el('div', { class: 'rpgrid' }, answers.map(id => {
        const a = get(id), ln = line(a);
        return el('button', { class: 'rp ans', onclick: () => { showLines([ln], a.icon, 'answer', false, repliesFor(a)); } },
          el('span', { class: 'ic', 'aria-hidden': 'true' }, a.icon || ''),
          el('span', { class: 'rpt' },
            el('span', { class: 'rj', lang: curLang().voice }, ln.p),
            ln.p !== a.ja ? el('span', { class: 'rpp', lang: 'ja' }, a.ja) : null));
      })));
  }
  // 看護師が返事を選ぶところ（日本語を大きく、患者さんの言葉を小さく）
  function replyBox(replies) {
    return el('div', { class: 'replies', onclick: e => e.stopPropagation() },
      el('div', { class: 'rph' }, '↩ 返事を選ぶ（患者さんの言葉で表示します）'),
      el('div', { class: 'rpgrid' }, replies.map(id => {
        const r = get(id), ln = line(r);
        return el('button', { class: 'rp', onclick: () => showLines([ln], r.icon, 'reply', false, [], answersFor(r)) },
          el('span', { class: 'ic', 'aria-hidden': 'true' }, r.icon || ''),
          el('span', { class: 'rpt' },
            el('span', { class: 'rj', lang: 'ja' }, r.ja),
            ln.p !== r.ja ? el('span', { class: 'rpp', lang: curLang().voice }, ln.p) : null));
      })));
  }
  // 大きく見せる画面が1画面に入らないときは、入るまで文字や選択肢を小さくする（スクロールしなくてよいように）
  function fitOv() {
    const ov = document.getElementById('ov');
    if (!ov || !ov.className) return;
    let f = 1;
    ov.style.setProperty('--f', f);
    // 上の大きな文字・絵から小さくなる（選択肢の文字は、読めるように 85% より小さくしない）。それでも入らないときだけスクロールする
    while (ov.scrollHeight > ov.clientHeight + 1 && f > 0.4) {
      f = Math.round((f - 0.05) * 100) / 100;
      ov.style.setProperty('--f', f);
    }
  }
  window.addEventListener('resize', fitOv);
  function closeOv() {
    const ov = document.getElementById('ov');
    if (ov && ov.className) { ov.className = ''; ov.innerHTML = ''; stopSpeak(); }
    syncBar();
  }
  // 「はい／いいえ／わからない」は、最初から出さない（一覧が見にくくなるので）。
  // 看護師が質問する画面（phrases.js の "yesno": true）で、質問を大きく見せている間と、
  // 看護師の返事を見せている間（「眠剤を飲みますか？」などに答えられるように）だけ出す
  function hideBar() { const yn = document.getElementById('bar'); if (yn) yn.hidden = true; }
  function syncBar(showNow) {
    const yn = document.getElementById('bar');
    if (!yn) return;
    const cat = CATS.find(x => x.id === S.cat) || CATS[0];
    const ov = document.getElementById('ov');
    const showing = !!(ov && ov.className);
    yn.hidden = !(showNow || (cat.yesno && showing));
  }

  /* ---------- ✍ 入力して訳す（看護師モードのみ） ----------
     ・パソコンの Chrome / Edge に入っている翻訳機能（Translator API）を使う。
       翻訳はパソコンの中で行い、入力した文章は外部に送らない（はじめて使う言語だけ、言語データをダウンロードする）。
     ・iPad・Android・Safari などでは使えない（そのときは案内だけを出す）。
     ・入力した文と訳は保存しない。履歴にも残さない。閉じると消える。 */
  const mt = { dir: 'toP', text: '', out: null };
  const MT_MAX = 500;
  const hasMT = typeof self !== 'undefined' && !!(self.Translator && typeof self.Translator.create === 'function');
  const langTag = l => String(l.voice || l.code).split('-')[0].toLowerCase();

  // 翻訳の準備（言語データのダウンロード）。はじめての言語は 20 秒ほどかかるので、前もって始めておく。
  // 一度ダウンロードした言語データはパソコンに残るので、2回目からはすぐ訳せる。
  // ※ ダウンロードを始めるには「タップ（クリック）の直後」である必要があるので、クリックの処理の中で呼ぶ。
  //   1回のクリックで始められるダウンロードは1つだけ。日本語→その言語 と その言語→日本語 は同じ言語データを使うので、
  //   クリックでは「日本語→その言語」だけを始め、終わってから反対向きを用意する（そのときはクリックがなくても用意できる）。
  const preps = new Map();      // 'ja>en' → { p: Promise<翻訳機>, state: 'loading'|'ready'|'error', progress: 0〜1 }
  const availCache = {};        // 'ja>en' → Translator.availability の結果（'available' ならクリックなしで用意できる）
  const prepWatch = new Set();  // 準備の進み具合を表示する関数
  const notifyPrep = () => prepWatch.forEach(f => f());
  function prepare(src, dst) {
    const key = src + '>' + dst;
    const old = preps.get(key);
    if (old && old.state !== 'error') return old.p;
    const x = { state: 'loading', progress: 0 };
    x.p = self.Translator.create({
      sourceLanguage: src, targetLanguage: dst,
      monitor(m) { m.addEventListener('downloadprogress', e => { x.progress = e.loaded || 0; notifyPrep(); }); }
    }).then(t => { x.state = 'ready'; x.progress = 1; availCache[key] = 'available'; notifyPrep(); return t; },
      e => {
        if (e && e.name === 'NotAllowedError') {
          // クリックの直後でなかったので始められなかった（まちがいではない）。次のクリックで始める
          if (preps.get(key) === x) preps.delete(key);
        } else {
          x.state = 'error'; x.error = e;
          console.warn('[入力して訳す] 翻訳の準備ができませんでした（' + key + '）', e);
        }
        notifyPrep();
        throw e;
      });
    x.p.catch(() => {});      // 前もって始めただけで待っていないときに、エラーの警告を出さない
    preps.set(key, x);
    notifyPrep();
    return x.p;
  }
  // 日本語⇔その言語を準備する。first の向き（ふつうは日本語→その言語）をこのクリックで始め、
  // 反対向きは、まだ準備していなければ「次のクリック」で始める（訳す・準備する ボタンなど）。
  function prepareLang(l, firstToJa) {
    if (!hasMT || !l) return;
    const tag = langTag(l);
    if (tag === 'ja') return;
    const a = firstToJa ? [tag, 'ja'] : ['ja', tag];
    const b = [a[1], a[0]];
    const first = dirState(a[0], a[1]);
    if (first.state !== 'ready' && first.state !== 'loading') { prepare(a[0], a[1]); return; }
    const second = dirState(b[0], b[1]);
    if (second.state !== 'ready' && second.state !== 'loading') prepare(b[0], b[1]);
  }
  // ひとつの向きの状態：ready（すぐ訳せる）／loading（準備中）／error／none（まだ）
  function dirState(src, dst) {
    const key = src + '>' + dst, x = preps.get(key);
    if (x) return { state: x.state, progress: x.progress };
    if (availCache[key] === 'available') return { state: 'ready', progress: 1 };
    if (availCache[key] === 'unavailable') return { state: 'unavailable' };
    return { state: 'none' };
  }
  function dirLabel(st) {
    return st.state === 'ready' ? '✅ すぐに訳せます'
      : st.state === 'loading' ? '⬇ 準備中… ' + Math.round((st.progress || 0) * 100) + '%'
      : st.state === 'error' ? '⚠ 準備できませんでした'
      : st.state === 'unavailable' ? '❌ この端末では訳せません'
      : '— まだ準備していません';
  }
  // この端末にもう入っているかを調べておく（入っていれば、クリックがなくても用意できる）
  function checkAvail(tag) {
    if (!hasMT || tag === 'ja') return Promise.resolve();
    return Promise.all([['ja', tag], [tag, 'ja']].map(([a, b]) =>
      self.Translator.availability({ sourceLanguage: a, targetLanguage: b })
        .then(r => { availCache[a + '>' + b] = r; }).catch(() => {})))
      .then(notifyPrep);
  }
  // 画面から消えたら、進み具合の表示をやめる
  function watchPrep(node, fn) {
    const f = () => { if (!document.body.contains(node)) { prepWatch.delete(f); return; } fn(); };
    prepWatch.add(f);
    fn();
  }

  function openTranslate() {
    const Lg = curLang();
    const tag = langTag(Lg);
    const toP = mt.dir === 'toP';
    const src = toP ? 'ja' : tag, dst = toP ? tag : 'ja';
    const head = el('div', { class: 'sheethead' }, el('h2', {}, '✍ 入力して訳す'), el('button', { class: 'hbtn dark', onclick: closeModal }, '✕ 閉じる'));
    const caution = el('ul', { class: 'guide' },
      el('li', {}, el('b', {}, '名前・ID・生年月日・病名は入力しないでください。')),
      el('li', {}, '機械翻訳はまちがえることがあります。短く、はっきりした文で入力してください。',
        el('b', {}, '「だれが」「だれの」を書く'), 'と正しく訳されやすくなります（例：「採血をします」より「あなたの血をとります」）。'),
      el('li', {}, '日本語から訳したときは、下に「訳し戻し」が出ます。意味が合っているか確かめてから見せてください。', el('b', {}, '大事な説明・同意は医療通訳へ。')),
      el('li', {}, '翻訳はこのパソコンの中で行い、入力した文は外部に送りません。保存もしません（閉じると消えます）。'));

    if (!hasMT) {
      openModal(el('div', { class: 'sheet' }, head,
        el('p', { class: 'mtwarn' }, 'この端末（ブラウザ）では使えません。'),
        el('p', {}, 'この機能は、パソコンの Chrome または Edge でだけ使えます。iPad・Android のタブレットや Safari では使えません。'),
        el('p', {}, 'タブレットでは、⚙ 設定の「自由な質問をしたいとき」を見てください。'),
        el('button', { class: 'bigbtn ghost', onclick: openSettings }, '⚙ 設定を開く')));
      return;
    }
    if (tag === 'ja') {
      openModal(el('div', { class: 'sheet' }, head,
        el('p', { class: 'mtwarn' }, Lg.jaName + 'には機械翻訳できません。'),
        el('p', {}, '短い文で、漢字を少なくして、ひらがなと分かち書き（ことばの間をあける）で伝えてください。')));
      return;
    }

    const dirBtn = (d, label) => el('button', { class: mt.dir === d ? 'on' : '', onclick: () => { if (mt.dir !== d) { mt.dir = d; mt.text = ''; mt.out = null; openTranslate(); } } }, label);
    const prepLine = el('p', { class: 'mtprep', role: 'status' });
    const status = el('p', { class: 'mtstatus', role: 'status' });
    const setStatus = s => { status.textContent = s || ''; };
    const ta = el('textarea', {
      class: 'mtin', rows: 4, maxlength: MT_MAX, lang: toP ? 'ja' : Lg.voice,
      // 入力した文が外部に送られないように、スペルチェック・自動補完を止める
      spellcheck: 'false', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off',
      placeholder: toP ? '日本語で入力してください（例：あしたの朝、採血をします）' : '患者さんに、自分の言葉で入力してもらってください',
      oninput: e => { mt.text = e.target.value; },
      onkeydown: e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); go(); } }
    });
    ta.value = mt.text;
    const goBtn = el('button', { class: 'bigbtn', onclick: () => go() }, '🔁 訳す');
    const outBox = el('div', { class: 'mtout' });

    function renderOut() {
      outBox.innerHTML = '';
      const o = mt.out;
      if (!o) return;
      // p＝患者さんの言葉、j＝日本語（ほかの画面と同じ並び）
      const ln = o.toP ? { p: o.res, j: o.text, ok: false, mt: true } : { p: o.text, j: o.res, ok: false, mt: true };
      if (o.toP) {
        outBox.append(
          el('div', { class: 'mtres' }, biEl(ln, 'big'),
            el('div', { class: 'mtback' }, '訳し戻し（確認用）：',
              o.back === false
                ? el('button', { class: 'mini', onclick: () => backTranslate(o) }, '🔁 訳し戻しを確認する')
                : el('span', { lang: 'ja' }, o.back == null ? '確認中…' : o.back))),
          el('div', { class: 'btnrow' },
            el('button', { class: 'bigbtn', onclick: () => { closeModal(); showLines([ln], '✍', null, true); } }, '📣 患者さんに大きく見せる'),
            el('button', { class: 'bigbtn ghost', onclick: () => speakLines([ln]) }, '🔊 読み上げる'),
            el('button', { class: 'bigbtn ghost', onclick: () => { mt.dir = 'toJ'; mt.text = ''; mt.out = null; openTranslate(); } }, '↩ 患者さんの返事を訳す')));
      } else {
        outBox.append(
          el('div', { class: 'mtres ja' },
            el('div', { class: 'mtlabel' }, '日本語の訳'),
            el('div', { class: 'mtjp', lang: 'ja' }, o.res),
            el('div', { class: 'mtsrc', lang: Lg.voice }, '元の文：' + o.text),
            el('span', { class: 'unv mt' }, '機械翻訳')),
          el('div', { class: 'btnrow' },
            el('button', { class: 'bigbtn ghost', onclick: () => { mt.dir = 'toP'; mt.text = ''; mt.out = null; openTranslate(); } }, '↩ 日本語で返事を書く')));
      }
    }

    // 日本語から訳したときは、訳を日本語に戻して、意味が合っているか看護師が確かめられるようにする。
    // はじめての言語では言語データのダウンロードにもう一度タップが要ることがあるので、失敗したらボタンを出す。
    async function backTranslate(out) {
      out.back = null;
      renderOut();
      try {
        const bt = await prepare(dst, src);
        out.back = await bt.translate(out.res);
      } catch (e) { out.back = false; }
      if (mt.out === out) renderOut();
    }

    async function go() {
      const text = mt.text.trim();
      if (!text) { setStatus('文を入力してください。'); ta.focus(); return; }
      goBtn.disabled = true;
      setStatus('翻訳しています…');
      try {
        let t;
        const pMain = prepare(src, dst);
        // 「訳す」のクリックで反対向きも準備を始める（使う向きがもう準備できているときだけ。1回のクリックで始められるのは1つ）
        if (dirState(src, dst).state === 'ready') prepareLang(Lg, toP);
        try { t = await pMain; } catch (e) {
          const a = await self.Translator.availability({ sourceLanguage: src, targetLanguage: dst }).catch(() => '');
          setStatus(a === 'unavailable' ? 'この言語の組み合わせは、この端末では翻訳できません。'
            : '翻訳の準備ができませんでした。（' + ((e && e.message) || e) + '）パソコンの空き容量や、インターネットへの接続（はじめての言語のときだけ必要）を確認して、もう一度「訳す」を押してください。');
          return;
        }
        const res = await t.translate(text);
        // 閉じたり、言語・向きを変えたりしていたら結果を捨てる
        if (mt.text.trim() !== text || !modal.contains(outBox)) return;
        const out = { toP, text, res, back: null };
        mt.out = out;
        setStatus('');
        renderOut();
        if (toP) backTranslate(out);
      } catch (e) {
        setStatus('翻訳できませんでした。（' + ((e && e.message) || e) + '）パソコンの空き容量や、インターネットへの接続（はじめての言語のときだけ必要）を確認してください。');
      } finally {
        goBtn.disabled = false;
      }
    }

    openModal(el('div', { class: 'sheet mtsheet' }, head,
      el('div', { class: 'seg mtdir' },
        dirBtn('toP', '日本語 → ' + Lg.jaName),
        dirBtn('toJ', Lg.jaName + ' → 日本語')),
      ta,
      el('div', { class: 'mtbar' }, goBtn, el('span', { class: 'note' }, 'Ctrl + Enter でも訳せます（' + MT_MAX + '文字まで）')),
      prepLine, status, outBox, caution));
    renderOut();
    // 開いた時点で準備（言語データのダウンロード）を始めて、入力している間に終わらせる
    prepareLang(Lg, !toP);
    checkAvail(tag);
    watchPrep(prepLine, () => {
      const main = dirState(src, dst), rev = dirState(dst, src);
      prepLine.className = 'mtprep ' + main.state;
      prepLine.innerHTML = '';
      prepLine.append(
        el('span', {}, (toP ? '日本語 → ' + Lg.jaName : Lg.jaName + ' → 日本語') + '：' + dirLabel(main)
          + (main.state === 'loading' ? '（はじめての言語だけ。入力しながら待てます）' : '')),
        el('br'),
        el('span', { class: 'sub' }, (toP ? '訳し戻し（' + Lg.jaName + ' → 日本語）' : '返事（日本語 → ' + Lg.jaName + '）') + '：' + dirLabel(rev)
          + (rev.state === 'none' ? '（「訳す」を押すと準備します）' : '')));
    });
    setTimeout(() => ta.focus(), 50);
  }

  // 設定画面：「入力して訳す」の言語データを、全部の言語ぶん前もってダウンロードする
  function mtPrepPanel() {
    const targets = LANGS.filter(l => langTag(l) !== 'ja');
    const list = el('ul', { class: 'voices mtpreplist' });
    const wrap = el('div', {},
      el('p', { class: 'note' }, '「✍ 入力して訳す」は、はじめての言語だけ準備（言語データのダウンロード）に 20〜40 秒ほどかかります。Wi-Fi のあるところで、使いそうな言語の「準備する」を前もって押しておくと、すぐに訳せます（ブラウザのきまりで、1回押すと1言語ずつ準備します）。患者さんの文章は送りません。'),
      list);
    const checked = new Set();
    const draw = () => {
      list.innerHTML = '';
      targets.forEach(l => {
        const tag = langTag(l);
        if (!checked.has(tag)) { list.appendChild(el('li', {}, l.jaName + '：確認中…')); return; }
        const a = dirState('ja', tag), b = dirState(tag, 'ja');
        const todo = [a, b].filter(x => x.state === 'none' || x.state === 'error').length;
        list.appendChild(el('li', {},
          el('b', {}, l.jaName), '　日本語→：' + dirLabel(a) + '　→日本語：' + dirLabel(b),
          todo ? el('button', { class: 'mini', onclick: () => prepareLang(l) }, '⬇ 準備する' + (todo === 2 ? '（2回押してください）' : '')) : null));
      });
    };
    watchPrep(list, draw);
    targets.forEach(l => { const tag = langTag(l); checkAvail(tag).then(() => { checked.add(tag); notifyPrep(); }); });
    return wrap;
  }

  /* ---------- 設定・未確認の一覧（看護師モードのみ。日本語だけ） ---------- */
  const modal = el('div', { id: 'modal', onclick: e => { if (e.target === modal) closeModal(); } });
  const toastEl = el('div', { id: 'toast', role: 'status' });
  const updEl = el('div', { id: 'update', role: 'alert' });
  document.body.append(modal, toastEl, updEl);

  function openModal(node, full) {
    modal.innerHTML = '';
    modal.className = 'show' + (full ? ' full' : '');
    modal.appendChild(node);
  }
  function closeModal() {
    modal.className = '';
    modal.innerHTML = '';
    // 「入力して訳す」で入力した文は、閉じたら消す（保存しない）
    mt.text = ''; mt.out = null;
  }
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toast.t);
    toast.t = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  function allItems() {
    // 画面に出る文章：カテゴリ名（左のボタン）＋ フレーズ
    const items = CATS.filter(c => c.tab).map(c => ({ item: c, kind: 'カテゴリ名', isCat: true }));
    D.phrases.forEach(p => {
      const c = CATS.find(x => x.id === p.category);
      items.push({ item: p, kind: c ? c.ja : p.category, isCat: false });
    });
    return items;
  }
  function unverifiedRows(filter) {
    const rows = [];
    allItems().forEach(({ item, kind, isCat }) => LANGS.forEach(l => {
      if (filter && filter !== 'all' && filter !== l.code) return;
      const r = item.text && item.text[l.code];
      if (!r || !r.t) rows.push({ kind, isCat, item, l, t: '', missing: true });
      else if (!r.checked) rows.push({ kind, isCat, item, l, t: r.t, missing: false });
    }));
    return rows;
  }
  // 言語ごとの「確認済み／未確認（うち訳なし）」の件数
  function langStats() {
    const items = allItems();
    return LANGS.map(l => {
      let ok = 0, unv = 0, miss = 0;
      items.forEach(({ item }) => {
        const r = item.text && item.text[l.code];
        if (!r || !r.t) { unv++; miss++; } else if (r.checked) ok++; else unv++;
      });
      return { l, ok, unv, miss, total: items.length };
    });
  }

  function openSettings() {
    const seg = (opts, cur, onPick) => el('div', { class: 'seg' }, opts.map(([v, label]) =>
      el('button', { class: v === cur ? 'on' : '', onclick: () => { onPick(v); openSettings(); } }, label)));
    const row = (title, ...kids) => el('div', { class: 'row' }, el('h3', {}, title), el('div', { class: 'rowbody' }, kids));
    const voiceList = hasTTS
      ? el('ul', { class: 'voices' }, LANGS.map(l => {
        const ok = voiceOK(l.voice);
        return el('li', {}, (ok ? '✅ ' : '❌ ') + l.jaName,
          ok ? el('button', { class: 'mini', onclick: () => speakAs(tx(get('ui_chooseLang'), l.code).t, l.voice) }, '🔊 試す')
            : el('span', { class: 'note' }, '（この端末に音声がありません。文字の表示は使えます）'));
      }))
      : el('p', { class: 'note' }, 'このブラウザは読み上げに対応していません。文字の表示は使えます。');

    openModal(el('div', { class: 'sheet' },
      el('div', { class: 'sheethead' }, el('h2', {}, '⚙ 設定（看護師用）'), el('button', { class: 'hbtn dark', onclick: closeModal }, '✕ 閉じる')),
      row('未確認の翻訳', el('button', { class: 'bigbtn', onclick: () => openUnverified() }, '📋 未確認の一覧を見る（' + unverifiedRows('all').length + '件）')),
      row('自由な質問をしたいとき', el('ul', { class: 'guide' },
        el('li', {}, el('b', {}, 'パソコンの Chrome / Edge'), ' なら、上の「✍ 入力して訳す」で、外部に送らずに翻訳できます' + (hasMT ? '（この端末で使えます）。' : '（この端末では使えません）。')),
        el('li', {}, 'タブレットでは、', el('b', {}, '病院で許可された翻訳アプリ'), 'を使ってください。'),
        el('li', {}, 'iPad の「翻訳」アプリは ', el('b', {}, 'オンデバイスモード'), '（設定 → アプリ → 翻訳）をオンに。Google 翻訳は言語データをダウンロードして、機内モードで使うと外部に送られません。'),
        el('li', {}, el('b', {}, '名前・ID・生年月日・病名は入力しない'), 'でください。使ったあとは翻訳の履歴を消してください。'),
        el('li', {}, '翻訳された文は、日本語に訳し戻して意味が合っているか確かめてください。'),
        el('li', {}, el('b', {}, '病状の説明・同意・退院指導など大事な話は、医療通訳'), 'に頼んでください。'))),
      hasMT ? row('翻訳の準備', mtPrepPanel()) : null,
      row('読み上げの速さ', seg([[0.6, 'ゆっくり'], [0.85, 'ふつう'], [1, 'はやい']], S.rate, v => { S.rate = v; store.set('rate', v); })),
      row('文字の大きさ', seg([['l', '大'], ['xl', '特大']], S.size, v => { S.size = v; store.set('size', v); applyBody(); })),
      row('言語', el('button', { class: 'bigbtn ghost', onclick: () => { closeModal(); S.picking = true; render(); } }, '🌐 言語を選びなおす')),
      row('よく使う', el('button', {
        class: 'bigbtn ghost', onclick: () => {
          if (!confirm('「よく使う」の回数をすべて消します。よろしいですか？')) return;
          S.counts = {}; store.set('counts', {}); renderContent(); toast('「よく使う」をリセットしました');
        }
      }, '「よく使う」をリセット')),
      row('この端末の音声', voiceList),
      row('版', el('div', { id: 'verinfo' }, versionText())),
      el('p', { class: 'note' }, 'この端末に保存しているのは「選んだ言語・モード・設定・フレーズごとのタップ回数」だけです。患者さんの情報は入力も保存もしません。外部への送信もしません。')));
  }

  let unvFilter = 'all';
  function openUnverified() {
    const rows = unverifiedRows(unvFilter);
    const filt = el('div', { class: 'seg noprint' }, [['all', 'すべての言語']].concat(LANGS.map(l => [l.code, l.jaName])).map(([v, lab]) =>
      el('button', { class: unvFilter === v ? 'on' : '', onclick: () => { unvFilter = v; openUnverified(); } }, lab)));
    const table = el('table', { class: 'unvt' },
      el('thead', {}, el('tr', {}, ['確認', '言語', '日本語', '翻訳', '種類', 'ID'].map(h => el('th', {}, h)))),
      el('tbody', {}, rows.map(r => el('tr', { class: r.missing ? 'miss' : '' },
        el('td', { class: 'ck' }, '□'),
        el('td', { class: 'lg' }, r.l.jaName),
        el('td', { lang: 'ja' }, r.item.ja),
        el('td', { lang: r.l.voice, class: 'tr' }, r.missing ? '（訳なし）' : r.t),
        el('td', { class: 'kd' }, r.kind),
        el('td', { class: 'id' }, r.item.id)))));
    const langLabel = unvFilter === 'all' ? 'すべての言語' : (LANGS.find(l => l.code === unvFilter) || {}).jaName;
    openModal(el('div', { class: 'sheet unvpage' },
      el('div', { class: 'sheethead noprint' },
        el('h2', {}, '📋 未確認の一覧'),
        el('div', { class: 'spacer' }),
        el('button', { class: 'hbtn dark', onclick: () => { document.body.classList.add('printing'); window.print(); } }, '🖨 印刷'),
        el('button', { class: 'hbtn dark', onclick: openSettings }, '← 設定'),
        el('button', { class: 'hbtn dark', onclick: closeModal }, '✕ 閉じる')),
      el('h2', { class: 'printonly' }, '指差し会話シート　翻訳の確認リスト（' + langLabel + '）'),
      el('p', { class: 'note' }, '通訳さんに確認してもらい、正しければ「確認」欄に印をつけてもらってください。直す必要があれば、翻訳の欄に書きこんでもらってください。'),
      el('p', { class: 'note noprint' }, '確認が終わった訳は、data/phrases.js の中で ID を探し、その言語の "checked": false を "checked": true に書きかえると、この一覧から消えます。'),
      filt,
      el('table', { class: 'stats' },
        el('thead', {}, el('tr', {}, ['言語', '確認済み', '未確認', '（うち訳なし）', '合計'].map(h => el('th', {}, h)))),
        el('tbody', {}, langStats().map(s => el('tr', { class: unvFilter === s.l.code ? 'on' : '' },
          el('td', {}, s.l.jaName),
          el('td', { class: 'n ok' }, s.ok + ' 件'),
          el('td', { class: 'n' + (s.unv ? ' ng' : '') }, s.unv + ' 件'),
          el('td', { class: 'n' }, s.miss ? s.miss + ' 件' : '—'),
          el('td', { class: 'n' }, s.total + ' 件'))))),
      el('p', { class: 'count' }, langLabel + 'の未確認：' + rows.length + ' 件（フレーズ ' +
        rows.filter(r => !r.isCat).length + ' 件／カテゴリ名 ' + rows.filter(r => r.isCat).length + ' 件）'),
      rows.length ? table : el('p', { class: 'done' }, '🎉 未確認の翻訳はありません')), true);
  }
  window.addEventListener('afterprint', () => document.body.classList.remove('printing'));

  /* ---------- オフライン対応と「新しい版があります」 ---------- */
  const swSupported = 'serviceWorker' in navigator && /^https?:$/.test(location.protocol);
  let swVersion = null, wantReload = false;
  function versionText() {
    if (!swSupported) return 'ファイルを直接開いています（オフライン機能は、GitHub Pages などで公開したときに働きます）';
    return swVersion ? '版：' + swVersion + '（オフライン対応：有効）' : '版：確認中…';
  }
  function askVersion() {
    const ctl = navigator.serviceWorker.controller;
    if (!ctl || !window.MessageChannel) return;
    const ch = new MessageChannel();
    ch.port1.onmessage = e => {
      swVersion = e.data;
      const v = document.getElementById('verinfo');
      if (v) v.textContent = versionText();
    };
    ctl.postMessage({ type: 'GET_VERSION' }, [ch.port2]);
  }
  function showUpdate(worker) {
    updEl.innerHTML = '';
    updEl.append(
      el('span', { class: 'msg' }, '🔄 新しい版があります。更新してください'),
      el('button', {
        class: 'bigbtn', onclick: () => {
          wantReload = true;
          worker.postMessage({ type: 'SKIP_WAITING' });
          setTimeout(() => location.reload(), 3000); // 念のため
        }
      }, '更新する'));
    updEl.classList.add('show');
  }
  if (swSupported) {
    // ホーム画面に追加するための設定（ファイルを直接開いたときは読み込めないので、公開時だけ）
    document.head.appendChild(el('link', { rel: 'manifest', href: 'manifest.webmanifest' }));
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').then(reg => {
        if (reg.waiting && navigator.serviceWorker.controller) showUpdate(reg.waiting);
        reg.addEventListener('updatefound', () => {
          const w = reg.installing;
          if (!w) return;
          w.addEventListener('statechange', () => {
            if (w.state === 'installed' && navigator.serviceWorker.controller) showUpdate(w);
          });
        });
        // タブレットを開いたままにしていても、新しい版を見つけられるようにする
        setInterval(() => reg.update().catch(() => {}), 30 * 60 * 1000);
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') reg.update().catch(() => {});
        });
        askVersion();
      }).catch(err => console.warn('オフライン機能を有効にできませんでした', err));
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        askVersion();
        if (wantReload) { wantReload = false; location.reload(); }
      });
    });
  }

  /* ---------- キーボード（パソコンで確認するとき用） ---------- */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeOv(); closeModal(); }
  });

  /* ---------- 開始 ---------- */
  render();
  if (hasTTS) loadVoices();
})();
