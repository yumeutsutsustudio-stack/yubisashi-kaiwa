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
  // "answers": ["@painscale"] と書くと、答えの代わりに痛みの強さ（0〜10の数字と顔の絵）を出す
  const PAIN_SCALE = '@painscale';
  function answersFor(p) {
    return (Array.isArray(p.answers) ? p.answers : []).filter(id => {
      if (P[id] || id === PAIN_SCALE) return true;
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
    // 📌マイセット：看護師が自分で選んだ言葉のまとまり（言葉のIDだけを保存する。患者さんのことは保存しない）
    sets: store.get('sets', null),
    setIdx: store.get('setIdx', 0),
    dept: store.get('dept', null),   // 🏥科ごと：最後に選んだ科（整形外科・内科 など）
    pinning: false,   // 「言葉を選ぶ」の途中（タップすると、表示ではなくマイセットに入れる／外す）
    cat: null,
    picking: false
  };
  if (S.lang && !LANGS.some(l => l.code === S.lang)) S.lang = null;
  if (typeof S.counts !== 'object' || !S.counts) S.counts = {};
  if (!Array.isArray(S.sets) || !S.sets.length || !S.sets.every(s => s && typeof s.name === 'string' && Array.isArray(s.ids))) S.sets = [{ name: 'マイセット1', ids: [] }];
  if (!(S.setIdx >= 0 && S.setIdx < S.sets.length)) S.setIdx = 0;

  const curLang = () => LANGS.find(l => l.code === S.lang) || LANGS[0];
  const LIST_CATS = CATS.filter(c => c.tab && (c.view === 'list' || c.view === 'food' || c.view === 'ask' || c.view === 'dept')).map(c => c.id).concat(['numq']);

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
  /* ---------- 絵のアイコン（"icon": "pic:stool4" など。ふつうは絵文字） ---------- */
  // 便の形（ブリストル便形状スケールにそった7つ）と、おしっこの色（6つ）
  const URINE = { urine1: '#f3f1e4', urine2: '#f8ec9a', urine3: '#f2cf3a', urine4: '#c27f17', urine5: '#d9534f', urine6: '#e6dcae' };
  function picSvg(name) {
    const s = sv('svg', { viewBox: '0 0 100 100', class: 'pic', 'aria-hidden': 'true' });
    const brown = '#8b5a2b', dark = '#5e3a17';
    const add = (tag, at) => s.appendChild(sv(tag, Object.assign({ fill: brown, stroke: dark, 'stroke-width': 2.5 }, at)));
    if (URINE[name]) {
      // コップに入ったおしっこ
      s.appendChild(sv('path', { d: 'M24 14 L76 14 L70 90 L30 90 Z', fill: '#fff', stroke: '#51657e', 'stroke-width': 3 }));
      s.appendChild(sv('path', { d: 'M27 40 L73 40 L70 87 L30 87 Z', fill: URINE[name] }));
      if (name === 'urine6') [[40, 55], [56, 62], [47, 72], [60, 78], [38, 80]].forEach(([x, y]) => s.appendChild(sv('circle', { cx: x, cy: y, r: 3.5, fill: '#fff', opacity: .75 })));
      return s;
    }
    switch (name) {
      case 'stool1': [[22, 40], [48, 34], [74, 44], [32, 66], [60, 64]].forEach(([x, y]) => add('circle', { cx: x, cy: y, r: 10 })); break;
      case 'stool2': [18, 32, 46, 60, 74, 86].forEach((x, i) => add('circle', { cx: x, cy: 50 + (i % 2 ? -3 : 3), r: 12 })); break;
      case 'stool3':
        add('rect', { x: 8, y: 36, width: 84, height: 28, rx: 14 });
        [[28, 36, 32, 48], [48, 64, 52, 52], [66, 36, 70, 47], [40, 36, 42, 44]].forEach(([x1, y1, x2, y2]) => s.appendChild(sv('line', { x1, y1, x2, y2, stroke: dark, 'stroke-width': 2.5 })));
        break;
      case 'stool4': add('path', { d: 'M12 62 C 22 30, 50 30, 60 46 S 86 62, 90 40', fill: 'none', stroke: brown, 'stroke-width': 18, 'stroke-linecap': 'round' }); break;
      case 'stool5': [[24, 52, 15, 11], [52, 44, 14, 10], [76, 56, 13, 10]].forEach(([cx, cy, rx, ry]) => add('ellipse', { cx, cy, rx, ry })); break;
      case 'stool6': add('path', { d: 'M14 62 C 10 46, 28 40, 34 46 C 38 32, 58 30, 62 42 C 72 34, 90 44, 84 58 C 92 70, 70 76, 58 70 C 50 80, 30 78, 26 70 C 16 74, 10 68, 14 62 Z' }); break;
      case 'stool7':
        add('ellipse', { cx: 50, cy: 66, rx: 40, ry: 12, fill: '#b98a4e' });
        [[30, 34], [52, 26], [72, 38]].forEach(([x, y]) => add('path', { d: `M${x} ${y - 10} C ${x + 7} ${y}, ${x + 6} ${y + 8}, ${x} ${y + 8} C ${x - 6} ${y + 8}, ${x - 7} ${y}, ${x} ${y - 10} Z`, fill: '#b98a4e' }));
        break;
      case 'nurse': {
        // 看護師（このアプリのために描いたオリジナルの絵）：ピンクの白衣（スクラブ）とナースキャップで、医師の白衣と見分けられるようにする
        const P = (tag, at) => s.appendChild(sv(tag, at));
        const skin = '#f6d3b8', line = '#7a4a2e', pink = '#f48fb1', pinkD = '#c2185b', hair = '#3b2a20';
        P('path', { d: 'M12 100 C12 77 28 66 50 66 C72 66 88 77 88 100 Z', fill: pink, stroke: pinkD, 'stroke-width': 2.5 });
        P('path', { d: 'M40 67 L50 83 L60 67 Z', fill: skin, stroke: pinkD, 'stroke-width': 2.5, 'stroke-linejoin': 'round' });
        P('rect', { x: 62, y: 84, width: 14, height: 11, rx: 2, fill: '#fff', stroke: pinkD, 'stroke-width': 2 });
        P('line', { x1: 66, y1: 80, x2: 66, y2: 90, stroke: '#1d4f91', 'stroke-width': 2.5, 'stroke-linecap': 'round' });
        P('path', { d: 'M28 50 C24 30 34 20 50 20 C66 20 76 30 72 50 C72 60 68 64 66 64 L34 64 C32 64 28 60 28 50 Z', fill: hair });
        P('circle', { cx: 50, cy: 45, r: 18, fill: skin, stroke: line, 'stroke-width': 2 });
        P('path', { d: 'M32 42 C34 28 46 26 50 28 C56 26 66 30 68 42 C62 36 56 34 50 35 C44 34 38 36 32 42 Z', fill: hair });
        P('circle', { cx: 43, cy: 47, r: 2.4, fill: '#222' });
        P('circle', { cx: 57, cy: 47, r: 2.4, fill: '#222' });
        P('path', { d: 'M44 54 Q50 59 56 54', fill: 'none', stroke: '#222', 'stroke-width': 2.2, 'stroke-linecap': 'round' });
        P('path', { d: 'M34 27 L38 12 L62 12 L66 27 Q50 22 34 27 Z', fill: '#fff', stroke: pinkD, 'stroke-width': 2.2, 'stroke-linejoin': 'round' });
        P('path', { d: 'M50 14 V24 M45 19 H55', stroke: pinkD, 'stroke-width': 3, 'stroke-linecap': 'round' });
        return s;
      }
      default: return null;
    }
    return s;
  }
  // フレーズの "icon" を表示用に：絵文字はそのまま、"pic:〜" は絵にする
  function icon(spec) {
    if (typeof spec === 'string' && spec.startsWith('pic:')) return picSvg(spec.slice(4)) || '';
    return spec || '';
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
  const norm = s => String(s || '').replace(/_/g, '-').toLowerCase();
  // スマートフォンでは、声の言語が「vie-VNM」「tl-PH」「in-ID」のように書かれていることがあるので、同じ言語として扱う
  const LANG_ALIAS = { en: ['eng'], zh: ['cmn', 'zho', 'chi'], ko: ['kor'], vi: ['vie'], pt: ['por'], fil: ['tl', 'tgl', 'fil'], tl: ['fil', 'tgl'], id: ['ind', 'in'], ne: ['nep'], my: ['mya', 'bur'], es: ['spa'], ja: ['jpn'] };
  function findVoice(code) {
    const c = norm(code), base = c.split('-')[0];
    const bases = [base].concat(LANG_ALIAS[base] || []);
    return voices.find(v => norm(v.lang) === c) || voices.find(v => bases.includes(norm(v.lang).split('-')[0])) || null;
  }
  function voiceOK(code) {
    if (!hasTTS) return false;
    if (!voices.length) return true; // 音声の一覧がまだ読み込まれていない端末では、とりあえず試す
    return !!findVoice(code || curLang().voice);
  }
  // スマートフォン向けの注意：
  //  ・cancel() のすぐ後に speak() すると、iPhone・Android で声が出ないことがある → 読み上げ中のときだけ止めて、少し待ってから読む
  //  ・iPhone は最初の読み上げを「指で押したとき」にしないと声が出ない → 最初に画面にふれたとき、音なしの読み上げで準備しておく
  //  ・読み上げの途中で消されないように、いま読んでいるものを持っておく
  let curU = null, speakTimer = null, lastCancel = 0;
  function speakAs(text, code) {
    if (!hasTTS || !text) return;
    const v = findVoice(code);
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = code;
      if (v) u.voice = v;   // 合う声が一覧に無くても、言語だけ指定して端末にまかせる
      u.rate = S.rate;
      // 声が出たかどうかを確かめて、出ないときは理由を短く知らせる（スマートフォンで原因をさがすため）
      let started = false, checkT = null;
      u.onstart = () => { started = true; clearTimeout(checkT); };
      u.onend = () => { clearTimeout(checkT); if (curU === u) curU = null; };
      u.onerror = e => {
        clearTimeout(checkT);
        if (curU === u) curU = null;
        const why = e && e.error;
        if (why && why !== 'interrupted' && why !== 'canceled') toast('読み上げできませんでした（' + why + '）');
      };
      curU = u;
      clearTimeout(speakTimer);
      const go = () => {
        try {
          speechSynthesis.resume();
          speechSynthesis.speak(u);
          checkT = setTimeout(() => {
            if (!started && curU === u) toast('声が出ませんでした。音量と、iPhone は横の消音スイッチを確かめてください');
          }, 3000);
        } catch (e) { toast('読み上げできませんでした（' + (e && e.name || 'error') + '）'); }
      };
      if (speechSynthesis.speaking || speechSynthesis.pending || Date.now() - lastCancel < 150) {
        speechSynthesis.cancel();
        lastCancel = Date.now();
        speakTimer = setTimeout(go, 120);
      } else go();
    } catch (e) { /* 読み上げできなくても表示は使える */ }
  }
  if (hasTTS) {
    // pointerdown は Android の Chrome では「指で押した」と扱われないので、touchend と click で準備する
    const unlock = () => {
      document.removeEventListener('touchend', unlock, true);
      document.removeEventListener('click', unlock, true);
      try {
        if (speechSynthesis.speaking || speechSynthesis.pending) return;
        const u = new SpeechSynthesisUtterance(' ');
        u.volume = 0;
        speechSynthesis.speak(u);
      } catch (e) { /* なにもしない */ }
    };
    document.addEventListener('touchend', unlock, true);
    document.addEventListener('click', unlock, true);
  }
  function speakLines(lines) {
    const L = curLang();
    const sep = /^(zh|ja)/.test(L.voice) ? '。 ' : '. ';
    speakAs(lines.map(l => l.p).join(sep), L.voice);
  }
  function stopSpeak() { clearTimeout(speakTimer); if (hasTTS) try { speechSynthesis.cancel(); lastCancel = Date.now(); } catch (e) { /* なにもしない */ } }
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
      fitPicker();
      return;
    }
    app.className = '';
    // 開いたときは、マイセットに言葉があればマイセット、なければ「よく使う」か「体調」
    if (!S.cat) S.cat = curSet().ids.some(inSetOK) ? 'myset' : Object.keys(S.counts).length ? 'fav' : 'condition';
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
      el('button', { class: 'hbtn nurse-only langbtn', onclick: () => { S.picking = true; render(); } }, '🌐 ', el('span', { lang: L.voice }, L.name)),
      el('div', { class: 'langname patient-only', lang: L.voice }, '🌐 ' + L.name),
      el('div', { class: 'ttl' }, '指差し会話シート'),
      // スマートフォンでは、ボタンの文字（.hl）を隠して絵だけにする（aria-label で名前は残す）
      el('button', { class: 'hbtn urgentbtn nurse-only', 'aria-label': '急ぎ', onclick: openUrgent }, '🚨', el('span', { class: 'hl' }, ' 急ぎ')),
      el('button', { class: 'hbtn nurse-only mtbtn', 'aria-label': '入力して訳す', onclick: () => openTranslate() }, '✍', el('span', { class: 'hl' }, ' 入力して訳す')),
      el('button', { class: 'hbtn nurse-only', 'aria-label': '患者モードへ', onclick: () => setMode('patient') }, '🔒', el('span', { class: 'hl' }, ' 患者モードへ')),
      lockBtn(),
      el('button', { class: 'hbtn nurse-only', 'aria-label': '設定', onclick: openSettings }, '⚙', el('span', { class: 'hl' }, ' 設定')));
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
    if (m === 'patient' && S.pinning) { S.pinning = false; renderContent(); }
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
        el('span', { class: 'ic', 'aria-hidden': 'true' }, icon(c.icon)),
        biEl(line(c), 'tabtxt'))));
  }

  function renderContent() {
    const c = document.getElementById('content');
    if (!c) return;
    c.innerHTML = '';
    c.scrollTop = 0;
    c.style.removeProperty('--f');
    const cat = CATS.find(x => x.id === S.cat) || CATS[0];
    syncBar();
    if (S.pinning) c.appendChild(pinBar());
    if (cat.view === 'myset') mysetView(c);
    else if (cat.view === 'fav') favView(c);
    else if (cat.view === 'pain') painView(c);
    else if (cat.view === 'number') numberView(c);
    else if (cat.view === 'food') foodView(c);
    else if (cat.view === 'explain') explainView(c);
    else if (cat.view === 'history') historyView(c);
    else if (cat.view === 'dept') deptView(c, cat);
    else if (cat.view === 'ask' || (cat.view === 'list' && cat.groups)) askView(c, cat);   // "groups" があるときは見出しごとに並べる
    else c.appendChild(el('div', { class: 'grid' }, phrasesOf(cat.id).map(p => card(p))));
  }

  function card(p, extraCls, badge) {
    const ln = line(p);
    return el('button', {
      class: 'card' + (extraCls ? ' ' + extraCls : '') + pinCls(p.id),
      onclick: e => {
        if (S.pinning) { pinTap(p.id, e.currentTarget); return; }
        bump(p.id); showLines([ln], p.icon, p.yesno === false ? 'noyn' : null, false, repliesFor(p), answersFor(p), explainOf(p));
      }
    },
    el('span', { class: 'ic', 'aria-hidden': 'true' }, icon(p.icon)),
    biEl(ln),
    S.pinning ? pinMark(p.id) : el('span', { class: 'spk', 'aria-hidden': 'true' }, '🔊'),
    badge ? el('span', { class: 'cnt nurse-only' }, badge) : null);
  }
  // 検査・処置の説明のボタン（📋の一覧と、マイセットで使う）
  function procCard(p, open) {
    return el('button', { class: 'card' + pinCls(p.id), onclick: e => { if (S.pinning) { pinTap(p.id, e.currentTarget); return; } open(); } },
      el('span', { class: 'ic', 'aria-hidden': 'true' }, icon(p.icon)),
      biEl(line(p)),
      S.pinning ? pinMark(p.id) : el('span', { class: 'cnt' }, (p.steps || []).length + ' ▶'));
  }

  /* ---------- 📌マイセット（自分で選んだ言葉だけを1つのタブに集める） ---------- */
  const curSet = () => S.sets[S.setIdx] || S.sets[0];
  const isPinned = id => curSet().ids.includes(id);
  const pinCls = id => (S.pinning ? ' pinmode' + (isPinned(id) ? ' pinned' : '') : '');
  const pinMark = id => el('span', { class: 'pinmark', 'aria-hidden': 'true' }, isPinned(id) ? '📌' : '＋');
  function saveSets() { store.set('sets', S.sets); store.set('setIdx', S.setIdx); }
  function setTab(id) {
    S.cat = id;
    document.querySelectorAll('#nav .tab').forEach(t => t.classList.toggle('on', t.getAttribute('data-cat') === id));
  }
  // 選んでいる途中：タップした言葉を入れる／外す（画面を作りなおさないので、スクロールの位置はそのまま）
  function pinTap(id, node) {
    const s = curSet(), i = s.ids.indexOf(id);
    if (i >= 0) s.ids.splice(i, 1); else s.ids.push(id);
    saveSets();
    node.classList.toggle('pinned', i < 0);
    const m = node.querySelector('.pinmark');
    if (m) m.textContent = i < 0 ? '📌' : '＋';
    const t = document.getElementById('pbtx');
    if (t) t.textContent = pinBarText();
  }
  const pinBarText = () => '📌「' + curSet().name + '」に入れる言葉をタップしてください（もう一度タップで外す）　いま ' + curSet().ids.length + '個';
  function pinBar() {
    return el('div', { class: 'pinbar nurse-only' },
      el('span', { class: 'pbtx', id: 'pbtx' }, pinBarText()),
      el('button', { class: 'bigbtn', onclick: () => { S.pinning = false; setTab('myset'); renderContent(); } }, '✔ 完了'));
  }
  function askSetName(title, def) {
    const v = window.prompt(title + '\n（例：外来用・夜勤用・入院の日）\n※ 患者さんの名前は入れないでください', def);
    if (v === null) return null;
    return v.trim().slice(0, 20) || def;
  }
  function addSet() {
    const name = askSetName('新しいセットの名前', 'マイセット' + (S.sets.length + 1));
    if (name === null) return;
    S.sets.push({ name, ids: [] });
    S.setIdx = S.sets.length - 1;
    saveSets();
    renderContent();
  }
  function renameSet() {
    const name = askSetName('セットの名前を変える', curSet().name);
    if (name === null) return;
    curSet().name = name;
    saveSets();
    renderContent();
  }
  function deleteSet() {
    if (!window.confirm('「' + curSet().name + '」を消しますか？（選んだ言葉の一覧が消えます。言葉そのものは消えません）')) return;
    S.sets.splice(S.setIdx, 1);
    if (!S.sets.length) S.sets = [{ name: 'マイセット1', ids: [] }];
    S.setIdx = Math.min(S.setIdx, S.sets.length - 1);
    saveSets();
    renderContent();
    toast('セットを消しました');
  }
  // 並べかえ：選んでいる途中だけ、マイセットのタブに ◀ ▶ を出す
  function moveInSet(id, d) {
    const ids = curSet().ids, i = ids.indexOf(id), j = i + d;
    if (i < 0 || j < 0 || j >= ids.length) return;
    [ids[i], ids[j]] = [ids[j], ids[i]];
    saveSets();
    renderContent();
  }
  function mysetView(c) {
    const set = curSet();
    c.append(el('div', { class: 'settools nurse-only' },
      el('div', { class: 'chips' },
        S.sets.map((s, i) => el('button', { class: 'chip' + (i === S.setIdx ? ' on' : ''), onclick: () => { S.setIdx = i; saveSets(); renderContent(); } }, '📌 ' + s.name + '（' + s.ids.filter(inSetOK).length + '）')),
        S.sets.length < 8 ? el('button', { class: 'chip', onclick: addSet }, '＋ 新しいセット') : null),
      S.pinning ? null : el('div', { class: 'btnrow' },
        el('button', { class: 'bigbtn', onclick: () => { S.pinning = true; renderContent(); } }, '✏️ 言葉を選ぶ'),
        el('button', { class: 'bigbtn ghost', onclick: renameSet }, '✎ 名前を変える'),
        el('button', { class: 'bigbtn ghost', onclick: deleteSet }, '🗑 このセットを消す'))));
    const ids = set.ids.filter(inSetOK);
    if (!ids.length) {
      c.append(el('div', { class: 'empty' }, el('div', { class: 'ic' }, '📌'),
        el('p', { class: 'nurse-only' }, '「✏️ 言葉を選ぶ」を押してから、ほかのタブ（体調・看護師から・外来・説明 など）の言葉をタップすると、ここに集まります。最後に「✔ 完了」を押してください。'),
        // 患者モードでは「言葉を選ぶ」を出さないので、看護師モードへの戻り方を書いておく
        el('p', { class: 'patient-only' }, 'マイセットは看護師モードで作ります（右上の🔒を3秒長押しすると看護師モードに戻ります）。')));
      return;
    }
    c.append(el('div', { class: 'grid' }, ids.map((id, i) => {
      const p = P[id];
      const b = TOOLS[id] ? toolCard(id) : p.category === 'proc' ? procCard(p, () => goExplain(id)) : card(p);
      if (!S.pinning) return b;
      return el('div', { class: 'setitem' }, b,
        el('div', { class: 'setmove' },
          el('button', { class: 'mini', 'aria-label': '前へ', disabled: i === 0 ? '' : null, onclick: () => moveInSet(id, -1) }, '◀ 前へ'),
          el('button', { class: 'mini', 'aria-label': '後ろへ', disabled: i === ids.length - 1 ? '' : null, onclick: () => moveInSet(id, 1) }, '後ろへ ▶')));
    })));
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
  // 腕・手・脚・足は左右を分ける。絵の「見て左側」は、前から見た絵では患者さんの右、後ろから見た絵では患者さんの左
  const limbs = (viewLeft, viewRight) => [
    ['path', { d: 'M45 86 L26 93 L13 192 L37 195 L47 124 Z' }, 'b_arm_' + viewLeft],
    ['path', { d: 'M115 86 L134 93 L147 192 L123 195 L113 124 Z' }, 'b_arm_' + viewRight],
    ['ellipse', { cx: 25, cy: 210, rx: 14, ry: 17 }, 'b_hand_' + viewLeft],
    ['ellipse', { cx: 135, cy: 210, rx: 14, ry: 17 }, 'b_hand_' + viewRight],
    ['path', { d: 'M51 226 L79 232 L77 356 L56 356 Z' }, 'b_leg_' + viewLeft],
    ['path', { d: 'M109 226 L81 232 L83 356 L104 356 Z' }, 'b_leg_' + viewRight],
    ['ellipse', { cx: 63, cy: 372, rx: 17, ry: 12 }, 'b_foot_' + viewLeft],
    ['ellipse', { cx: 97, cy: 372, rx: 17, ry: 12 }, 'b_foot_' + viewRight]
  ];
  // 顔：頭の上に、目・口・耳を押せる場所を重ねる（顔を押しても「頭」にならないように）
  const EAR_L = ['ellipse', { cx: 54, cy: 38, rx: 6, ry: 10 }, 'b_ears'];
  const EAR_R = ['ellipse', { cx: 106, cy: 38, rx: 6, ry: 10 }, 'b_ears'];
  const EYES = ['ellipse', { cx: 80, cy: 33, rx: 18, ry: 8, class: 'part face' }, 'b_eyes'];
  const MOUTH = ['ellipse', { cx: 80, cy: 49, rx: 12, ry: 7, class: 'part face' }, 'b_mouth'];
  const BODY = {
    front: [
      ['ellipse', { cx: 80, cy: 36, rx: 25, ry: 29 }, 'b_head'],
      EAR_L, EAR_R, EYES, MOUTH,
      ['rect', { x: 69, y: 64, width: 22, height: 18 }, 'b_neck'],
      ['path', { d: 'M46 84 Q80 74 114 84 L112 140 L48 140 Z' }, 'b_chest'],
      ['rect', { x: 48, y: 140, width: 64, height: 40 }, 'b_stomach'],
      ['path', { d: 'M48 180 H112 L110 220 Q80 232 50 220 Z' }, 'b_lowerabdomen'],
      ...limbs('r', 'l')
    ],
    back: [
      ['ellipse', { cx: 80, cy: 36, rx: 25, ry: 29 }, 'b_head'],
      EAR_L, EAR_R,
      ['rect', { x: 69, y: 64, width: 22, height: 18 }, 'b_neck'],
      ['path', { d: 'M46 84 Q80 74 114 84 L112 162 L48 162 Z' }, 'b_back'],
      ['rect', { x: 48, y: 162, width: 64, height: 30 }, 'b_lowerback'],
      ['path', { d: 'M48 192 H112 L110 222 Q80 234 50 222 Z' }, 'b_hip'],
      ...limbs('l', 'r')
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
      const n = sv(tag, Object.assign({ class: 'part', 'data-part': part }, attrs), sv('title', {}, get(part).ja));   // attrs の class（'part face'）が先の 'part' に上書きされる
      n.addEventListener('click', () => { toggleIn(pain.parts, part); refreshPain(); });
      svg.appendChild(n);
    });
    DECO[side].forEach(([tag, attrs]) => svg.appendChild(sv(tag, attrs)));
    const [lt, rt] = side === 'front' ? ['右(R)', '左(L)'] : ['左(L)', '右(R)'];
    svg.appendChild(sv('text', { x: 2, y: 76, class: 'lrlabel' }, lt));
    svg.appendChild(sv('text', { x: 158, y: 76, class: 'lrlabel end' }, rt));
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
      item.icon ? el('span', { class: 'ic', 'aria-hidden': 'true' }, icon(item.icon)) : null,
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
    if (lines.length) s.append(
      el('div', { class: 'lines' }, el('span', { class: 'ic', 'aria-hidden': 'true' }, '🤕'), el('div', {}, lines.map(l => biEl(l, 'sm')))),
      el('div', { class: 'btnrow' },
        showBtn(() => showLines(painLines(), '🤕', null, false, repliesOfCat('pain'))),
        clearBtn(() => { pain.parts = []; pain.level = null; pain.types = []; refreshPain(); })));
    fitContent();   // まとめが出たり増えたりしても、スクロールしなくても全部見えるようにする
  }

  /* ---------- 数字・時間 ---------- */
  const num = { n: '', unit: null, rel: null };
  const clk = { day: null, h: null, m: 0, pm: false };
  const strip = { n: '', x: '', fun: 'ふん' };
  // 分の読み方（やさしい日本語の {fun} 用）。数字の最後の桁が 0・1・3・4・6・8 なら「ぷん」、2・5・7・9 なら「ふん」
  const funOf = n => [0, 1, 3, 4, 6, 8].includes(Number(n) % 10) ? 'ぷん' : 'ふん';

  // 言語を変えたとき（＝別の患者さんのとき）に、画面で選んだ内容と履歴をすべて消す
  function resetInputs() {
    pain.parts = []; pain.level = null; pain.types = [];
    num.n = ''; num.unit = null; num.rel = null;
    clk.day = null; clk.h = null; clk.m = 0; clk.pm = false;
    diet.sel = [];
    med.freq = null; med.time = []; med.dose = null; med.days = null; med.note = [];
    expl.proc = null; expl.i = 0; expl.seen.clear(); expl.pick = {}; expl.only = null;
    hist.length = 0;
    mt.text = ''; mt.out = null;
  }

  // 「数」と「時刻」は1つずつ出す（両方を並べると、画面に入りきらないため）。上のボタンで切り替える
  const numUI = { view: 'num' };
  // 📌マイセットに入れられる「道具」（🔢数字・時間 の中の 数／時刻／薬）。押すと、その画面を開く
  const TOOLS = {
    '@tool:num': { mark: '🔢', label: 'ui_number', view: 'num' },
    '@tool:clk': { mark: '🕒', label: 'ui_clock', view: 'clk' },
    '@tool:med': { mark: '💊', label: 'ui_med', view: 'med' }
  };
  const inSetOK = id => !!(P[id] || TOOLS[id]);
  function openTool(id) { numUI.view = TOOLS[id].view; setTab('number'); renderContent(); }
  // 看護師モードでは、いま開いている画面（数／時刻／薬）を、ボタン1つでマイセットに入れる・外す
  function toolPinBtn() {
    if (S.pinning) return null;
    const tid = '@tool:' + numUI.view, on = isPinned(tid);
    return el('div', { class: 'toolpin nurse-only' },
      el('button', { class: 'chip' + (on ? ' on' : ''), onclick: () => {
        const set = curSet(), i = set.ids.indexOf(tid);
        if (i >= 0) set.ids.splice(i, 1); else set.ids.push(tid);
        saveSets(); renderContent();
        toast(i >= 0 ? '「' + set.name + '」から外しました' : '📌「' + set.name + '」に入れました');
      } }, on ? '📌「' + curSet().name + '」に入っています（押すと外す）' : '📌 この画面を「' + curSet().name + '」に入れる'));
  }
  function toolCard(id) {
    const t = TOOLS[id];
    return el('button', { class: 'card' + pinCls(id), onclick: e => { if (S.pinning) { pinTap(id, e.currentTarget); return; } openTool(id); } },
      el('span', { class: 'ic', 'aria-hidden': 'true' }, t.mark),
      biEl(line(get(t.label))),
      S.pinning ? pinMark(id) : el('span', { class: 'cnt' }, '▶'));
  }
  function numberView(c) {
    const qs = el('div', { class: 'grid sm numqs' }, phrasesOf('numq').map(p => card(p, 'sm')));
    const segBtn = (v, mark, id) => {
      const tid = '@tool:' + v;
      return el('button', {
        class: (numUI.view === v ? 'on' : '') + pinCls(tid),
        onclick: e => {
          if (S.pinning) { pinTap(tid, e.currentTarget); return; }
          if (numUI.view !== v) { numUI.view = v; renderContent(); }
        }
      }, el('span', { class: 'ic', 'aria-hidden': 'true' }, mark), biEl(line(get(id)), 'sm'), S.pinning ? pinMark(tid) : null);
    };
    const seg = el('div', { class: 'numseg' }, segBtn('num', '🔢', 'ui_number'), segBtn('clk', '🕒', 'ui_clock'), segBtn('med', '💊', 'ui_med'));

    const numSec = el('section', { class: 'panel npcols' },
      el('div', { class: 'npl' },
        el('div', { class: 'disp', id: 'numdisp' }),
        el('div', { class: 'keys' }, ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '⌫'].map(k =>
          el('button', { class: 'key', onclick: () => numKey(k), 'aria-label': k === '⌫' ? '1文字消す' : k }, k)))),
      el('div', { class: 'npr' },
        el('div', { class: 'chips' }, phrasesOf('unit').map(p =>
          chip(p.id, () => { num.unit = num.unit === p.id ? null : p.id; refreshNum(); }, 'unit-chip', strip))),
        el('div', { class: 'chips' }, ['t_ago', 't_later'].map(id =>
          chip(id, () => { num.rel = num.rel === id ? null : id; refreshNum(); }, 'rel-chip', strip))),
        el('div', { class: 'btnrow' },
          showBtn(() => { const l = numLine(); if (l) showLines([l], '🔢'); }),
          clearBtn(() => { num.n = ''; num.unit = null; num.rel = null; refreshNum(); }))));

    const clkSec = el('section', { class: 'panel npcols' },
      el('div', { class: 'npl' },
        el('div', { class: 'dial', id: 'dial' }),
        el('div', { class: 'subh' }, biEl(line(get('ui_minutes')), 'xs')),
        // 分は1分単位：上の段で10の位（:00〜:50）、下の段で1の位（0〜9）を選ぶ（例：:30 → 7 で 37分）
        el('div', { class: 'minpick' },
          el('div', { class: 'mrow tens' }, [0, 10, 20, 30, 40, 50].map(t =>
            el('button', { class: 'chip min-chip', 'data-mt': t, onclick: () => { clk.m = t + (clk.m % 10); refreshClock(); } }, ':' + pad(t)))),
          el('div', { class: 'mrow ones' }, range(10).map(o =>
            el('button', { class: 'chip min-chip', 'data-mo': o, onclick: () => { clk.m = clk.m - (clk.m % 10) + o; refreshClock(); } }, String(o)))))),
      el('div', { class: 'npr' },
        el('div', { class: 'disp', id: 'clkdisp' }),
        el('div', { class: 'chips center' }, ['t_yesterday', 't_today', 't_tomorrow'].map(id =>
          chip(id, () => { clk.day = clk.day === id ? null : id; refreshClock(); }, 'day-chip'))),
        el('div', { class: 'chips center' }, ['t_am', 't_pm'].map(id =>
          chip(id, () => { clk.pm = id === 't_pm'; refreshClock(); }, 'ampm-chip'))),
        el('div', { class: 'btnrow' },
          showBtn(() => { const l = clockLine(); if (l) showLines([l], '🕒'); }),
          clearBtn(() => { clk.day = null; clk.h = null; clk.m = 0; clk.pm = false; refreshClock(); }))));

    c.appendChild(el('div', { class: 'numview' + (numUI.view === 'med' ? ' medview' : '') }, numUI.view === 'med' ? null : qs, seg, toolPinBtn(), numUI.view === 'num' ? numSec : numUI.view === 'clk' ? clkSec : medPanel()));
    refreshNum();
    refreshClock();
    refreshMed();
    fitContent();
  }

  /* ---------- 💊 薬の飲み方（回数・時間・量・日数・注意を選んで、まとめて見せる） ---------- */
  const med = { freq: null, prngap: null, prnmax: null, time: [], dose: null, days: null, note: [] };
  const MED_ONE = ['freq', 'prngap', 'prnmax', 'dose', 'days'];
  const isPrn = () => /^m_prn/.test(med.freq || '');   // 頓服のときだけ「◯時間あけて」「1日◯回まで」を選べる   // 1つだけ選ぶもの（ほかは、いくつでも）
  // 1画面に入るように、グループ（回数・時間・量・日数・注意）を1つずつ出す。右にまとめと「見せる」をいつも出す
  const MED_GROUPS = [['freq', 'ui_mg_freq'], ['time', 'ui_mg_time'], ['dose', 'ui_mg_dose'], ['days', 'ui_mg_days'], ['note', 'ui_mg_note']];
  const medUI = { g: 'freq' };
  function medPanel() {
    const has = g => MED_ONE.includes(g) ? !!med[g] : med[g].length > 0;
    const tabs = el('div', { class: 'medtabs' }, MED_GROUPS.map(([g, label], i) =>
      el('button', { class: (medUI.g === g ? 'on' : '') + (has(g) ? ' done' : ''), 'data-g': g, onclick: () => { medUI.g = g; renderContent(); } },
        el('span', { class: 'no' }, has(g) ? '✓' : String(i + 1)), biEl(line(get(label)), 'xs'))));
    const g = medUI.g;
    const chipsOf = gg => el('div', { class: 'chips' }, D.phrases.filter(p => p.category === 'med' && p.group === gg).map(p =>
      chip(p.id, () => {
        if (MED_ONE.includes(gg)) {
          med[gg] = med[gg] === p.id ? null : p.id;
          if (gg === 'freq' && !isPrn()) { med.prngap = null; med.prnmax = null; }
          // 1つだけ選ぶグループは、選んだら次のグループへ進む（頓服は、あける時間と回数を選べるように、そのまま）
          const i = MED_GROUPS.findIndex(x => x[0] === gg);
          if (med[gg] && i >= 0 && i < MED_GROUPS.length - 1 && !isPrn()) { medUI.g = MED_GROUPS[i + 1][0]; renderContent(); return; }
        } else toggleIn(med[gg], p.id);
        renderContent();
      }, 'med-chip')));
    const chips = el('div', {}, chipsOf(g),
      g === 'freq' && isPrn() ? [
        el('div', { class: 'subh' }, biEl(line(get('ui_mg_prngap')), 'xs')), chipsOf('prngap'),
        el('div', { class: 'subh' }, biEl(line(get('ui_mg_prnmax')), 'xs')), chipsOf('prnmax')] : null);
    return el('section', { class: 'panel npcols medpanel' },
      el('div', { class: 'npl' }, tabs, chips),
      el('div', { class: 'npr' },
        el('div', { class: 'medsum', id: 'medsum' }),
        el('div', { class: 'btnrow' },
          showBtn(() => { const ls = medLines(); if (ls.length) showLines([line(get('ui_medTitle'))].concat(ls), '💊'); }),
          clearBtn(() => { med.freq = null; med.prngap = null; med.prnmax = null; med.time = []; med.dose = null; med.days = null; med.note = []; medUI.g = 'freq'; renderContent(); }))));
  }
  // 一覧の順に並べる。「飲む時間」は1行にまとめる（例：朝・夕・食後）
  function medLines() {
    const pick = g => D.phrases.filter(p => p.category === 'med' && p.group === g && (MED_ONE.includes(g) ? med[g] === p.id : med[g].includes(p.id)));
    const out = [];
    pick('freq').forEach(p => out.push(line(p)));
    if (isPrn()) ['prngap', 'prnmax'].forEach(g => pick(g).forEach(p => out.push(line(p))));
    const t = pick('time');
    if (t.length) out.push(joinLines(t.map(p => line(p)), curLang().sep || ', ', '・'));
    ['dose', 'days', 'note'].forEach(g => pick(g).forEach(p => out.push(line(p))));
    return out;
  }
  function refreshMed() {
    const s = document.getElementById('medsum');
    if (!s) return;
    document.querySelectorAll('#content .med-chip').forEach(n => {
      const id = n.getAttribute('data-id'), g = (P[id] || {}).group;
      n.classList.toggle('on', MED_ONE.includes(g) ? med[g] === id : (med[g] || []).includes(id));
    });
    s.innerHTML = '';
    const ls = medLines();
    s.appendChild(ls.length ? el('div', { class: 'stack' }, ls.map(l => biEl(l, 'sm'))) : el('div', { class: 'placeholder' }, '—'));
    fitContent();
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
    if (num.unit) { const l = line(get(num.unit), { n: num.n, fun: funOf(num.n) }); p = l.p; j = l.j; ok = l.ok; missing = l.missing; }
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
    // h0 … h12 と同じだが、夜中の0時台だけ 12 ではなく 0（「午前0時」用。お昼の12時台は 12 のまま）
    const h0 = !clk.pm && h12 === 12 ? 0 : h12;
    const base = { h12, h0, h24, m: clk.m, mm: pad(clk.m), fun: funOf(clk.m) };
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
        sv('text', { x, y }, h === 12 && !clk.pm ? '0' : String(h))));  // 「午前」のときだけ、12 を 0 と書く（選ばれる時刻は夜中の0時のまま）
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
    document.querySelectorAll('#content .min-chip[data-mt]').forEach(n => n.classList.toggle('on', Number(n.getAttribute('data-mt')) === clk.m - (clk.m % 10)));
    document.querySelectorAll('#content .min-chip[data-mo]').forEach(n => n.classList.toggle('on', Number(n.getAttribute('data-mo')) === clk.m % 10));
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

  // 🏥科ごと：上のボタンで科を選び、その科の言葉を見出しごとに並べる（選んだ科は覚えておく）
  function deptView(c, cat) {
    const depts = cat.depts || [];
    if (!depts.some(d => d.id === S.dept)) S.dept = depts.length ? depts[0].id : null;
    const d = depts.find(x => x.id === S.dept);
    c.append(el('div', { class: 'deptbar' },
      el('div', { class: 'subh' }, biEl(line(get('ui_dept_pick')), 'xs')),
      el('div', { class: 'chips' }, depts.map(x => el('button', { class: 'chip deptchip' + (x.id === S.dept ? ' on' : ''),
        onclick: () => { S.dept = x.id; store.set('dept', x.id); renderContent(); } },
        el('span', { class: 'ic', 'aria-hidden': 'true' }, x.icon || ''), biEl(line(get(x.label)), 'sm'))))));
    if (!d) return;
    const all = phrasesOf(cat.id);
    d.groups.forEach(g => {
      const ps = all.filter(p => p.group === g.id);
      if (!ps.length) return;
      c.append(el('div', { class: 'subh big' }, biEl(line(get(g.label)), 'sm')), el('div', { class: 'grid' }, ps.map(p => card(p))));
    });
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
  // seen：見せた手順の番号（ボタンの色を変える）。only：ほかの画面から来たとき、見せる手順をしぼる（"explainSteps"）
  // intro：説明を開いたばかり（はじめに説明の名前〈「採血をします」など〉を読み上げる）
  // pick：選べる手順（"choices"。血糖を測る回数など）で選んだもの { 手順のID: 選んだID }
  const expl = { proc: null, i: 0, seen: new Set(), only: null, intro: false, pick: {}, title: null };   // title：一部の手順だけ見せるときの名前（「熱を測ります」など）
  // フレーズの "explain"（説明の ID）と "explainSteps"（その中の、見せる手順だけ）
  function explainOf(p) {
    if (!p || !p.explain || !P[p.explain]) return null;
    const all = P[p.explain].steps || [];
    const only = Array.isArray(p.explainSteps) ? p.explainSteps.filter(id => all.includes(id)) : [];
    // 一部の手順だけ見せるとき（「熱を測ります」→ 体温計だけ）は、説明の名前もその言葉にする（「熱と血圧を測ります」と出さない）
    // "explainPick"：選べる手順を最初から選んでおく（「耳で酸素を測ります」→ 耳のクリップ）
    const pick = {};
    if (p.explainPick && typeof p.explainPick === 'object') Object.keys(p.explainPick).forEach(k => { if (all.includes(k) && P[p.explainPick[k]]) pick[k] = p.explainPick[k]; });
    return { id: p.explain, only: only.length ? only : null, title: only.length ? p.id : null, pick };
  }

  function explainView(c) {
    if (expl.proc && P[expl.proc]) { stepView(c); return; }
    const openCard = p => procCard(p, () => { expl.proc = p.id; expl.i = 0; expl.seen.clear(); expl.pick = {}; expl.only = null; expl.title = null; expl.intro = true; renderContent(); });
    c.append(el('p', { class: 'note nurse-only' }, '説明する検査・処置・入院・退院を選んでください。1枚ずつ、患者さんの言葉で表示して読み上げます。内容は data/phrases.js で直せます。'));
    // "groups"（検査・処置・手術・入院退院）ごとに見出しをつけて並べる
    const cat = CATS.find(x => x.id === 'explain') || {};
    const groups = cat.groups || [];
    const all = phrasesOf('proc');
    groups.forEach(g => {
      const ps = all.filter(p => p.group === g.id);
      if (!ps.length) return;
      c.append(el('div', { class: 'subh big' }, biEl(line(get(g.label)), 'sm')), el('div', { class: 'grid' }, ps.map(openCard)));
    });
    const rest = all.filter(p => !groups.some(g => g.id === p.group));
    if (rest.length) c.append(el('div', { class: 'grid' }, rest.map(openCard)));
  }
  // ほかの画面から、説明の1枚目へそのまま移る（「心電図をとります」の返事から心電図の説明へ、など）
  function goExplain(id, only, title, pick) {
    if (!P[id]) return;
    S.cat = 'explain';
    document.querySelectorAll('#nav .tab').forEach(t => t.classList.toggle('on', t.getAttribute('data-cat') === 'explain'));
    expl.proc = id; expl.i = 0; expl.seen.clear(); expl.pick = Object.assign({}, pick || {}); expl.only = only || null; expl.title = (title && P[title]) ? title : null; expl.intro = true;
    closeOv();
    renderContent();
  }
  function stepView(c) {
    const p = P[expl.proc];
    const head = (expl.title && P[expl.title]) || p;   // 上に出す説明の名前
    // "choices" がある手順は、看護師が選んだもの（1日2回 など）に置きかえて見せる
    const shown = s => (s && expl.pick[s.id] && P[expl.pick[s.id]]) ? P[expl.pick[s.id]] : s;
    const base = (p.steps || []).filter(id => !expl.only || expl.only.includes(id)).map(get);
    const steps = base.map(shown);
    const n = steps.length;
    if (expl.i >= n) expl.i = Math.max(0, n - 1);
    const st = steps[expl.i];
    const raw = base[expl.i];
    const choices = (raw && Array.isArray(raw.choices)) ? raw.choices.filter(id => P[id]) : [];
    const ln = st ? line(st) : line(p);
    expl.seen.add(expl.i);
    const go = d => { expl.i = Math.min(n - 1, Math.max(0, expl.i + d)); renderContent(); };
    const navBtn = (id, d, disabled, cls) => el('button', { class: 'bigbtn ' + cls, disabled, onclick: () => go(d) }, biEl(line(get(id)), 'btn'));

    c.append(
      el('div', { class: 'stephead' },
        el('button', { class: 'bigbtn ghost', onclick: () => { expl.proc = null; expl.only = null; expl.title = null; stopSpeak(); renderContent(); } }, '◀ ', biEl(line(get('ui_toList')), 'btn')),
        el('div', { class: 'stepttl' }, el('span', { class: 'ic', 'aria-hidden': 'true' }, icon(head.icon)), biEl(line(head), 'sm'),
          el('button', { class: 'ttlspk', 'aria-label': '説明の名前を読み上げる', onclick: () => speakLines([line(head)]) }, '🔊'))),
      // 説明の文をいちばん上に出す（「続けて説明する」で開いたとき、スクロールしなくても読めるように）
      el('section', { class: 'stepcard' },
        el('div', { class: 'stepno' }, (expl.i + 1) + ' / ' + n),
        el('button', { class: 'ovspk', 'aria-label': 'もう一度読み上げる', onclick: () => speakLines([ln]) }, '🔊'),
        el('div', { class: 'ovic', 'aria-hidden': 'true' }, icon((st && st.icon) || '')),
        biEl(ln, 'huge')),
      // 選べる手順（血糖を測る回数など）：看護師が選ぶと、その文に変わって読み上げる
      choices.length ? el('div', { class: 'chips center choicerow' },
        el('span', { class: 'chlb', lang: 'ja' }, '選ぶ：'),
        choices.map(id => el('button', {
          class: 'chip' + (expl.pick[raw.id] === id ? ' on' : ''),
          onclick: () => { expl.pick[raw.id] = expl.pick[raw.id] === id ? null : id; renderContent(); }
        }, P[id].icon ? el('span', { class: 'ic', 'aria-hidden': 'true' }, icon(P[id].icon)) : null,
          el('span', { class: 'lb', lang: 'ja' }, P[id].short || P[id].ja)))) : '',   // 選ぶものが無いときは何も出さない（null だと画面に「null」と出てしまう）
      // 「前へ・わかりましたか・次へ」は、説明の文のすぐ下
      el('div', { class: 'btnrow steprow' },
        navBtn('ui_prev', -1, expl.i === 0, 'ghost'),
        el('button', { class: 'bigbtn ghost', onclick: () => showLines([line(get('ui_understand'))], '❓') }, '❓ ', biEl(line(get('ui_understand')), 'btn')),
        navBtn('ui_next', 1, expl.i >= n - 1, '')),
      // 手順のボタン：番号だけでなく、絵と短い名前（"short"）を出す。必要なものだけ選んで見せられる
      el('div', { class: 'dots', 'aria-label': (expl.i + 1) + ' / ' + n },
        steps.map((s, i) => el('button', {
          class: 'dot' + (i === expl.i ? ' on' : '') + (expl.seen.has(i) && i !== expl.i ? ' done' : ''),
          onclick: () => { expl.i = i; renderContent(); }
        },
        el('span', { class: 'no' }, String(i + 1)),
        s.icon ? el('span', { class: 'ic', 'aria-hidden': 'true' }, icon(s.icon)) : null,
        el('span', { class: 'lb', lang: 'ja' }, s.short || s.ja))))
    );
    fitContent();
    // 開いたばかりのときは、説明の名前（「採血をします」など）を読んでから、1枚目を読む
    if (expl.intro) {
      expl.intro = false;
      speakLines([line(head), ln]);
      logHist([line(head)], head.icon);
    } else speakLines([ln]);
    logHist([ln], (st && st.icon) || p.icon);
  }

  /* ---------- 🕘会話の履歴（保存しない。画面を閉じる・言語を変えると消える） ---------- */
  const hist = [];
  const HIST_MAX = 100;
  function logHist(lines, ic, kind, replies, answers) {
    if (!lines || !lines.length) return;
    const key = lines.map(l => l.p).join('\n');
    const last = hist[hist.length - 1];
    // 同じものを続けて見せたときは、時刻だけ新しくする
    if (last && last.key === key) { last.at = new Date(); return; }
    hist.push({ at: new Date(), lines, icon: ic, kind, key, replies: replies || [], answers: answers || [] });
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
        h.kind === 'reply' ? el('span', { class: 'who', title: '看護師の返事' }, icon('pic:nurse'), '➜') : null,
        el('span', { class: 'ic', 'aria-hidden': 'true' }, icon(h.icon)),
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
  // explain：続けて見せられる「検査・処置・入退院の説明」（explainOf の結果。例：心電図をとります → x_ecg）
  function showLines(lines, ic, kind, fromHistory, replies, answers, explain) {
    const ov = document.getElementById('ov');
    if (!ov || !lines.length) return;
    replies = (replies || []).filter(id => P[id]);
    answers = (answers || []).filter(id => P[id] || id === PAIN_SCALE);
    if (!fromHistory) logHist(lines, ic, kind, replies, answers);
    // 3行以上のときは、行の間をつめて、「未確認」の印は最後に1つだけ出す（1画面に入るように）
    const multi = lines.length >= 3;
    ov.className = 'show' + (kind ? ' ' + kind : '') + (replies.length || answers.length ? ' hasreplies' : '') + (multi ? ' multi' : '');
    // 看護師の返事を見せたら帯を出す。はい／いいえの答えを見せている間も、そのまま出しておく
    // ただし、選択肢から答えてもらう返事（「食べられないものを、下から選んでください」など）では帯を出さず、選択肢を広く見せる
    if (kind === 'reply' || kind === 'urgent') { if (answers.length) hideBar(); else syncBar(true); }
    else if (kind === 'noyn') hideBar();   // 「どれに近いですか？」など、はい／いいえ では答えない質問
    else if (!(kind && kind.startsWith('yn-'))) syncBar();
    ov.innerHTML = '';
    ov.appendChild(el('div', { class: 'ovbox' },
      kind === 'reply' ? el('div', { class: 'ovwho', 'aria-hidden': 'true' }, icon('pic:nurse'), ' ➜') : null,
      ic ? el('div', { class: 'ovic', 'aria-hidden': 'true' }, icon(ic)) : null,
      lines.map(l => biEl(l, 'huge')),
      multi && lines.some(l => !l.ok) ? el('span', { class: 'unv' }, lines.some(l => l.missing) ? '訳なしを含む' : '未確認') : null,
      explain ? el('div', { class: 'ovgo' },
        el('button', { class: 'bigbtn', onclick: e => { e.stopPropagation(); goExplain(explain.id, explain.only, explain.title, explain.pick); } },
          el('span', { class: 'ic', 'aria-hidden': 'true' }, '📋'),
          el('span', { class: 'gotx', lang: 'ja' }, '続けて説明する：' + (explain.only ? explain.only.map(id => { const x = P[(explain.pick || {})[id]] || P[id]; return x.short || x.ja; }).join('・') : P[explain.id].ja)))) : null,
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
    if (answers.includes(PAIN_SCALE)) return painScaleBox();
    const head = line(get('ui_pickAnswer'));
    return el('div', { class: 'replies answers', onclick: e => e.stopPropagation() },
      el('div', { class: 'rph' }, '👉 ', biEl(head, 'sm')),
      el('div', { class: 'rpgrid' }, answers.map(id => {
        const a = get(id), ln = line(a);
        return el('button', { class: 'rp ans', onclick: () => { showLines([ln], a.icon, 'answer', false, repliesFor(a)); } },
          el('span', { class: 'ic', 'aria-hidden': 'true' }, icon(a.icon)),
          el('span', { class: 'rpt' },
            el('span', { class: 'rj', lang: curLang().voice }, ln.p),
            ln.p !== a.ja ? el('span', { class: 'rpp', lang: 'ja' }, a.ja) : null));
      })));
  }
  // 痛みの強さを、数字（0〜10）か顔の絵を指でさして答えてもらう。選んだ強さを大きく見せて、看護師が返事を選べる
  function painScaleBox() {
    const pick = n => {
      const l = line(get('pl' + levelGroup(n)));
      showLines([{ p: n + ' / 10 — ' + l.p, j: n + ' / 10 — ' + l.j, ok: l.ok, missing: l.missing }], '🤕', 'answer', false, repliesOfCat('pain'));
    };
    return el('div', { class: 'replies answers ovscale', onclick: e => e.stopPropagation() },
      el('div', { class: 'rph' }, '👉 ', biEl(line(get('ui_pickAnswer')), 'sm')),
      el('div', { class: 'levels' }, range(11).map(n => el('button', { class: 'lv lv' + n, onclick: () => pick(n) }, String(n)))),
      el('div', { class: 'faces' }, range(6).map(i => el('button', { class: 'facebtn', onclick: () => pick(i * 2) },
        face(i), biEl(line(get('pl' + i)), 'xs center')))));
  }
  // 看護師が返事を選ぶところ（日本語を大きく、患者さんの言葉を小さく）
  function replyBox(replies) {
    return el('div', { class: 'replies', onclick: e => e.stopPropagation() },
      el('div', { class: 'rph' }, '↩ 返事を選ぶ（患者さんの言葉で表示します）'),
      el('div', { class: 'rpgrid' }, replies.map(id => {
        const r = get(id), ln = line(r);
        return el('button', { class: 'rp', onclick: () => showLines([ln], r.icon, 'reply', false, [], answersFor(r), explainOf(r)) },
          el('span', { class: 'ic', 'aria-hidden': 'true' }, icon(r.icon)),
          el('span', { class: 'rpt' },
            el('span', { class: 'rj', lang: 'ja' }, r.ja),
            ln.p !== r.ja ? el('span', { class: 'rpp', lang: curLang().voice }, ln.p) : null));
      })));
  }
  // 大きく見せる画面が1画面に入らないときは、入るまで文字や選択肢を小さくする（スクロールしなくてよいように）
  // box の中身が1画面に入るまで、--f（文字や絵の倍率）を小さくする。それでも入らないときだけスクロールする
  function fitBox(box) {
    // スマートフォン（幅600px以下）は画面が小さいので、文字を小さくしすぎない（入りきらない分はスクロールで見る）
    const min = window.innerWidth <= 600 ? 0.75 : 0.4;
    let f = 1;
    box.style.setProperty('--f', f);
    while (box.scrollHeight > box.clientHeight + 1 && f > min) {
      f = Math.round((f - 0.05) * 100) / 100;
      box.style.setProperty('--f', f);
    }
  }
  // 上の大きな文字・絵から小さくなる（選択肢の文字は、読めるように 85% より小さくしない）
  function fitOv() {
    const ov = document.getElementById('ov');
    if (!ov || !ov.className) return;
    fitBox(ov);
  }
  // 検査・処置の説明（1枚ずつの手順）と、数字・時間の画面も、スクロールしなくても全部見えるようにする
  function fitContent() {
    const c = document.getElementById('content');
    if (c && c.querySelector('.stepcard, .numview, .pain')) fitBox(c);
  }
  // 言語を選ぶ画面も（11言語あるので）スクロールしなくても全部見えるようにする
  function fitPicker() {
    const p = document.querySelector('#app > .picker');
    if (p) fitBox(p);
  }
  window.addEventListener('resize', () => { fitOv(); fitContent(); fitPicker(); });
  function closeOv() {
    const ov = document.getElementById('ov');
    if (ov && ov.className) { ov.className = ''; ov.innerHTML = ''; stopSpeak(); }
    syncBar();
  }
  // 「はい／いいえ／わからない」は、最初から出さない（一覧が見にくくなるので）。
  // 看護師が質問する画面（phrases.js の "yesno": true）で、質問を大きく見せている間と、
  // 看護師の返事を見せている間（「眠剤を飲みますか？」などに答えられるように）だけ出す。
  // 検査・処置・入退院の説明を1枚ずつ見せている間も出す（「わかりましたか？」を押さなくても答えられるように）
  function hideBar() { const yn = document.getElementById('bar'); if (yn) yn.hidden = true; }
  function syncBar(showNow) {
    const yn = document.getElementById('bar');
    if (!yn) return;
    const cat = CATS.find(x => x.id === S.cat) || CATS[0];
    const ov = document.getElementById('ov');
    const showing = !!(ov && ov.className);
    const stepping = cat.view === 'explain' && !!(expl.proc && P[expl.proc]);
    yn.hidden = !(showNow || (cat.yesno && (showing || stepping)));
    // 説明を見せている間は、説明の文が隠れないように細いバーにする（大きく見せる画面のときは、いつもの大きさ）
    yn.classList.toggle('slim', stepping && !showing && !showNow);
    fitContent();
  }

  /* ---------- 🚨 急ぎのとき（看護師モードのみ。どの画面からでもすぐ出せる） ---------- */
  function urgentItems() {
    const c = CATS.find(x => x.id === 'urgent');
    return phrasesOf('urgent').concat(((c && c.items) || []).filter(id => P[id]).map(id => P[id]));
  }
  function openUrgent() {
    const sheet = el('div', { class: 'sheet urgentsheet' },
      el('div', { class: 'sheethead' }, el('h2', {}, '🚨 急ぎのとき'), el('button', { class: 'hbtn dark', onclick: closeModal }, '✕ 閉じる')),
      el('p', { class: 'note' }, 'タップすると、患者さんの言葉で大きく表示して読み上げます。下に「はい／いいえ」も出ます。'),
      el('div', { class: 'grid urgentgrid' }, urgentItems().map(p => {
        const ln = line(p);
        return el('button', { class: 'card urgent', onclick: () => { closeModal(); showLines([ln], p.icon, 'urgent', false, [], answersFor(p), explainOf(p)); } },
          el('span', { class: 'ic', 'aria-hidden': 'true' }, icon(p.icon)),
          biEl(ln));
      })));
    openModal(sheet);
    fitBox(sheet);   // スクロールしなくても全部見えるように
  }

  /* ---------- 🖨 紙の指差しシート（タブレットが使えないときのために印刷する） ---------- */
  function openPrintSheet() {
    const L = curLang();
    const pline = p => line(p);
    const item = p => el('div', { class: 'pitem' },
      el('span', { class: 'ic', 'aria-hidden': 'true' }, icon(p.icon)),
      el('div', { class: 'pt' }, el('div', { class: 'pp', lang: L.voice }, pline(p).p), el('div', { class: 'pj', lang: 'ja' }, p.ja)));
    const sec = (title, ps) => ps.length ? el('section', { class: 'psec' },
      el('h3', {}, el('span', { lang: L.voice }, title.p), title.j !== title.p ? el('small', {}, '　' + title.j) : null),
      el('div', { class: 'pgrid' }, ps.map(item))) : null;
    const catTitle = id => line(CATS.find(c => c.id === id) || { ja: id, text: {} });
    const yn = ['yes', 'no', 'dontknow'].map(get);
    openModal(el('div', { class: 'sheet printsheet' },
      el('div', { class: 'sheethead noprint' },
        el('h2', {}, '🖨 紙の指差しシート（' + L.jaName + '）'),
        el('div', { class: 'spacer' }),
        el('button', { class: 'hbtn dark', onclick: () => { document.body.classList.add('printing'); window.print(); } }, '🖨 印刷'),
        el('button', { class: 'hbtn dark', onclick: openSettings }, '← 設定'),
        el('button', { class: 'hbtn dark', onclick: closeModal }, '✕ 閉じる')),
      el('p', { class: 'note noprint' }, 'タブレットが使えないとき（充電切れ・故障など）のための紙です。今の言語（' + L.jaName + '）で印刷します。ほかの言語は、言語を選びなおしてから印刷してください。訳はまだ確認していないものがあります。'),
      el('div', { class: 'phead' },
        el('div', { class: 'ptitle', lang: L.voice }, '🌐 ' + line(get('ui_printTitle')).p),
        el('div', { class: 'phow', lang: L.voice }, '👉 ' + line(get('ui_printHow')).p),
        el('div', { class: 'phowj' }, '指差し会話シート（' + L.jaName + '）　伝えたいことを、指でさしてもらってください')),
      el('div', { class: 'pyn' }, yn.map((p, i) => el('div', { class: 'pynb ' + ['yes', 'no', 'dk'][i] },
        el('span', { class: 'ic' }, icon(p.icon)), el('div', {}, el('div', { class: 'pp', lang: L.voice }, pline(p).p), el('div', { class: 'pj' }, p.ja))))),
      el('section', { class: 'psec' },
        el('h3', {}, el('span', { lang: L.voice }, line(get('ui_howMuch')).p), el('small', {}, '　' + get('ui_howMuch').ja)),
        el('div', { class: 'pscale' }, range(11).map(i => el('div', { class: 'pnum' }, face(Math.round(i / 2)), el('b', {}, String(i)))))),
      sec(catTitle('condition'), phrasesOf('condition')),
      sec(catTitle('request'), phrasesOf('request')),
      sec(catTitle('food'), phrasesOf('food').concat(phrasesOf('diet'))),
      sec(catTitle('ask'), phrasesOf('ask').filter(p => !p.answers || p.answers.length < 3)),
      sec(catTitle('nurse'), phrasesOf('nurse')),
      el('p', { class: 'pfoot' }, '指差し会話シート　※翻訳には、まだ確認していないものがあります。大事な説明は医療通訳を使ってください。')), true);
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
        // 音声が見つからなくても「試す」は押せる（スマートフォンでは一覧に出なくても読めることがある）
        const v = findVoice(l.voice);
        return el('li', {}, (ok ? '✅ ' : '❌ ') + l.jaName + (v ? '（' + v.name + '）' : ''),
          el('button', { class: 'mini', onclick: () => speakAs(tx(get('ui_chooseLang'), l.code).t, l.voice) }, '🔊 試す'),
          ok ? null : el('span', { class: 'note' }, '（音声が見つかりません。「試す」で声が出なければ、文字の表示だけ使えます）'));
      }).concat([el('li', { class: 'note' }, 'この端末で見つかった声の数：' + voices.length)]))
      : noTTSHelp();

    openModal(el('div', { class: 'sheet' },
      el('div', { class: 'sheethead' }, el('h2', {}, '⚙ 設定（看護師用）'), el('button', { class: 'hbtn dark', onclick: closeModal }, '✕ 閉じる')),
      row('未確認の翻訳', el('button', { class: 'bigbtn', onclick: () => openUnverified() }, '📋 未確認の一覧を見る（' + unverifiedRows('all').length + '件）')),
      row('紙の指差しシート', el('button', { class: 'bigbtn ghost', onclick: openPrintSheet }, '🖨 ' + curLang().jaName + 'のシートを見る・印刷する'),
        el('p', { class: 'note' }, 'タブレットが使えないとき（充電切れなど）のために、紙に印刷しておけます。')),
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

  /* ---------- 読み上げできないブラウザ（LINE・Gmail などアプリの中で開いたとき）→ Chrome で開くよう案内 ---------- */
  const isAndroid = /Android/i.test(navigator.userAgent);
  const inLine = /\bLine\//i.test(navigator.userAgent);
  // LINE の中で開いたときは、LINE の機能で、いつものブラウザに開きなおす
  if (!hasTTS && inLine && !/[?&]openExternalBrowser=1/.test(location.search)) {
    location.replace(location.pathname + (location.search ? location.search + '&' : '?') + 'openExternalBrowser=1' + location.hash);
    return;
  }
  // Android：Chrome でこのページを開くリンク
  function chromeUrl() {
    return 'intent://' + location.host + location.pathname + location.search + '#Intent;scheme=' + location.protocol.replace(':', '') + ';package=com.android.chrome;end';
  }
  function noTTSHelp() {
    return el('div', { class: 'nottshelp' },
      el('p', { class: 'note' }, 'このブラウザは読み上げに対応していません（LINE・Gmail などのアプリの中で開くと、こうなります）。文字の表示は使えます。'),
      isAndroid
        ? el('a', { class: 'bigbtn', href: chromeUrl() }, '🌐 Chrome で開きなおす')
        : el('p', { class: 'note' }, 'Safari で開きなおしてください（右上や下の「…」→「ブラウザで開く」）。'));
  }

  /* ---------- 開始 ---------- */
  render();
  if (hasTTS) loadVoices();
  else setTimeout(() => toast(isAndroid ? '🔇 このブラウザでは読み上げできません。⚙設定から Chrome で開きなおせます' : '🔇 このブラウザでは読み上げできません。Safari で開いてください'), 800);
})();
