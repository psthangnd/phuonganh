/* Góc viết văn – Tiếng Việt 3. Mã chạy trên điện thoại: chỉ dùng cú pháp ES2015 đơn giản. */
(function () {
  'use strict';
  var V = window.VAN;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function mk(s) { return esc(String(s).replace(/^\d+\|/, '')).replace(/\{(\w+)\|([^}]*)\}/g, '<span class="$1">$2</span>'); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function tp(id) { for (var i = 0; i < V.TOPICS.length; i++) if (V.TOPICS[i].id === id) return V.TOPICS[i]; }
  function toast(m) { var t = $('#toast'); t.textContent = m; t.style.display = 'block'; clearTimeout(toast.h); toast.h = setTimeout(function () { t.style.display = 'none'; }, 2600); }

  /* ---------- Lưu tiến độ ---------- */
  var ST = { stars: 0, ideas: {}, ord: {}, txt: {}, saved: {}, q: {}, ord2: {}, mt: {} };
  try { var raw = localStorage.getItem('van3.v2'); if (raw) { var o = JSON.parse(raw); for (var k in o) ST[k] = o[k]; } } catch (e) { }
  function save() { try { localStorage.setItem('van3.v2', JSON.stringify(ST)); } catch (e) { } $('#stars').textContent = '⭐ ' + ST.stars; }
  function star(n, key, bucket) { if (bucket && ST[bucket][key]) return; if (bucket) ST[bucket][key] = 1; ST.stars += n; save(); toast('+' + n + ' ⭐'); }

  /* ---------- Giọng đọc: file giọng thần kinh tạo sẵn; câu do bé tự viết dùng giọng của máy ---------- */
  /* Âm thanh mặc định TẮT. Bật bằng nút 🔇/🔊 ở đầu trang (nhớ lựa chọn). */
  var SND = false;
  try { SND = localStorage.getItem('van3.snd') === '1'; } catch (e) { }
  var Au = { el: new Audio(), id: 0, rate: 1, cache: {} };
  var SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  function unlock() { try { Au.el.src = SILENT; var p = Au.el.play(); if (p && p.catch) p.catch(function () { }); } catch (e) { } }
  document.addEventListener('pointerdown', unlock, { once: true, capture: true });
  document.addEventListener('touchend', unlock, { once: true, capture: true });
  var VOICE = null;
  function pickVoice() {
    if (!window.speechSynthesis) return; var vs = speechSynthesis.getVoices(); VOICE = null;
    for (var i = 0; i < vs.length; i++) if (/^vi/i.test(vs[i].lang)) { if (!VOICE || /neural|online|natural|hoai|linh/i.test(vs[i].name)) VOICE = vs[i]; }
  }
  if (window.speechSynthesis) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  function clipUrl(t) {
    var f = (window.VAN_AUDIO || {})[V.nk(t)];
    if (!f) return Promise.resolve(null);
    if (Au.cache[f]) return Promise.resolve(Au.cache[f]);
    return fetch('audio/' + f).then(function (r) { if (!r.ok) throw 0; return r.blob(); })
      .then(function (b) { return (Au.cache[f] = URL.createObjectURL(b)); }).catch(function () { return null; });
  }
  function browserSay(t, cb) {
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) { cb(); return; }
    var u = new SpeechSynthesisUtterance(V.plain(t).replace(/[“”]/g, ''));
    u.lang = 'vi-VN'; if (VOICE) u.voice = VOICE; u.rate = 0.88 * Au.rate; u.pitch = 1.08; u.onend = u.onerror = cb;
    speechSynthesis.speak(u);
  }
  function stopSay() { Au.id++; try { Au.el.pause(); } catch (e) { } if (window.speechSynthesis) speechSynthesis.cancel(); }
  function say(list, each, done) {
    if (!SND) return;
    stopSay(); var my = Au.id, i = 0;
    (function next() {
      if (my !== Au.id) return;
      if (i >= list.length) { if (each) each(-1); if (done) done(); return; }
      var t = list[i]; if (each) each(i);
      var adv = function () { if (my !== Au.id) return; i++; setTimeout(next, 160); };
      clipUrl(t).then(function (u) {
        if (my !== Au.id) return;
        if (u) {
          Au.el.onended = adv; Au.el.onerror = adv; Au.el.src = u; Au.el.playbackRate = Au.rate;
          var p = Au.el.play(); if (p && p.catch) p.catch(function () { adv(); });
          if (list[i + 1]) clipUrl(list[i + 1]);
        } else browserSay(t, adv);
      });
    })();
  }
  var SPK = [];
  function sp(t) { SPK.push(t); return SPK.length - 1; }
  function spk(t, cls) { return '<button class="spk ' + (cls || '') + '" data-sp="' + sp(t) + '" aria-label="Nghe">🔊</button>'; }
  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-sp]') : null;
    if (b) say([SPK[+b.getAttribute('data-sp')]]);
  });
  var SPEEDS = [[0.85, '🐢'], [1, '🚶'], [1.15, '🐇']], spi = 1;
  $('#spd').onclick = function () { spi = (spi + 1) % 3; Au.rate = SPEEDS[spi][0]; this.textContent = SPEEDS[spi][1]; toast('Tốc độ đọc: ' + ['chậm', 'vừa', 'nhanh'][spi]); };
  $('#stp').onclick = stopSay;
  function applySnd() { document.body.classList.toggle('snd-off', !SND); $('#snd').textContent = SND ? '🔊' : '🔇'; $('#snd').setAttribute('aria-pressed', SND ? 'true' : 'false'); }
  $('#snd').onclick = function () {
    SND = !SND; try { localStorage.setItem('van3.snd', SND ? '1' : '0'); } catch (e) { }
    if (!SND) stopSay(); applySnd(); toast(SND ? 'Đã bật âm thanh' : 'Đã tắt âm thanh');
  };
  applySnd();

  /* ---------- Khung chung ---------- */
  var TABS = [['home', '🏠', 'Hành trình'], ['senses', '👀', 'Nhìn kỹ'], ['up', '✨', 'Nâng cấp'], ['wk', '🗺️', 'Xưởng viết'], ['sample', '📖', 'Bài mẫu'], ['play', '🎯', 'Luyện tập']];
  var cur = 'home', sub = { up: 'pairs', play: 'quiz' }, curTopic = 'cap', wkStep = 1, selBr = 0, pairTheme = 0, colorOn = true, sampleBr = -1;
  var sn = { obj: 0, sel: {}, out: '' };
  function go(t, s) { stopSay(); cur = t; if (s) sub[t] = s; render(); }
  function render(keep) {
    SPK = [];
    $('#nav').innerHTML = TABS.map(function (t) { return '<button data-t="' + t[0] + '" class="' + (t[0] === cur ? 'on' : '') + '"><span>' + t[1] + '</span>' + t[2] + '</button>'; }).join('');
    $$('#nav button').forEach(function (b) { b.onclick = function () { go(b.getAttribute('data-t')); }; });
    var v = $('#view');
    ({ home: home, senses: senses, up: up, wk: wk, sample: sample, play: play })[cur](v);
    if (!keep) window.scrollTo(0, 0);
    save();
  }
  function mascot(key) {
    return '<div class="mas"><div class="owl">🦉</div><div class="bub">' + esc(V.SAY[key]) + ' ' + spk(V.SAY[key]) + '</div></div>';
  }
  function subnav(items, key) {
    return '<div class="chips sub">' + items.map(function (i) { return '<button class="chip' + (sub[key] === i[0] ? ' on' : '') + '" data-sub="' + i[0] + '">' + i[1] + '</button>'; }).join('') + '</div>';
  }
  function bindSub(key) { $$('[data-sub]').forEach(function (b) { b.onclick = function () { stopSay(); sub[key] = b.getAttribute('data-sub'); render(true); }; }); }
  function topicChips() {
    return '<div class="chips">' + V.TOPICS.map(function (t) { return '<button class="chip' + (t.id === curTopic ? ' on' : '') + '" data-tp="' + t.id + '">' + t.e + ' ' + esc(t.kind) + '</button>'; }).join('') + '</div>';
  }
  function bindTopic() { $$('[data-tp]').forEach(function (b) { b.onclick = function () { stopSay(); curTopic = b.getAttribute('data-tp'); selBr = 0; sampleBr = -1; render(true); }; }); }

  /* ---------- 🏠 Hành trình ---------- */
  function home(v) {
    var pains = [['🤔', 'Không biết bắt đầu', 'Đọc đề rồi mà chưa nghĩ ra ý.', 'wk', 1], ['🧩', 'Viết thiếu mạch lạc', 'Có ý nhưng chưa biết xếp thứ tự.', 'wk', 2], ['📚', 'Thiếu vốn từ', 'Hay lặp từ, khó diễn đạt.', 'up', 0], ['✏️', 'Hay chép văn mẫu', 'Chưa quen tự viết theo ý mình.', 'wk', 3]];
    var path = [['👀', 'Nhìn kỹ', 'senses'], ['✨', 'Gom từ hay', 'up'], ['🗺️', 'Vẽ sơ đồ', 'wk', 1], ['📋', 'Lập dàn ý', 'wk', 2], ['✍️', 'Viết bài', 'wk', 3], ['🎯', 'Đọc & sửa', 'play']];
    var saved = Object.keys(ST.saved).length;
    v.innerHTML = mascot('home')
      + '<div class="card"><h2>Con hay gặp khó ở đâu?</h2><div class="grid">' + pains.map(function (p, i) { return '<button class="tile" data-p="' + i + '"><span class="ic">' + p[0] + '</span><span><b>' + p[1] + '</b><br><span class="muted">' + p[2] + '</span></span></button>'; }).join('') + '</div></div>'
      + '<div class="card"><h2>Hành trình 6 chặng</h2><div class="path">' + path.map(function (p, i) { return '<button class="stop" data-s="' + i + '"><span class="n">' + (i + 1) + '</span><span class="ic">' + p[0] + '</span><b>' + p[1] + '</b></button>'; }).join('') + '</div>'
      + '<p class="muted">Đã lưu <b>' + saved + '</b>/' + V.TOPICS.length + ' bài văn của con. Tổng sao: <b>' + ST.stars + '</b> ⭐</p></div>'
      + '<p class="note">ℹ️ Trang lấy cảm hứng từ cách dạy “sơ đồ tư duy → dàn ý → đoạn văn” và “thay vì viết… hãy viết…”. Mọi nội dung và bài mẫu <b>do AI soạn mới</b>, không chép từ sách, các đề là dạng bài thường gặp ở Tiếng Việt lớp 3 học kỳ 2. Giọng đọc là giọng nhân tạo.</p>';
    $$('[data-p]').forEach(function (b) { b.onclick = function () { var p = pains[+b.getAttribute('data-p')]; if (p[3] === 'wk') wkStep = p[4]; go(p[3], p[3] === 'up' ? 'pairs' : null); }; });
    $$('[data-s]').forEach(function (b) { b.onclick = function () { var p = path[+b.getAttribute('data-s')]; if (p[3]) wkStep = p[3]; go(p[2]); }; });
  }

  /* ---------- 👀 Nhìn kỹ ---------- */
  function senses(v) {
    var O = V.OBJ[sn.obj], keys = ['mat', 'tai', 'mui', 'tay', 'vi'].filter(function (k) { return O[k]; });
    var h = mascot('senses') + '<div class="card"><div class="chips">' + V.OBJ.map(function (o, i) { return '<button class="chip' + (i === sn.obj ? ' on' : '') + '" data-o="' + i + '">' + o.e + ' ' + esc(o.n) + '</button>'; }).join('') + '</div><div class="big">' + O.e + '</div><p class="center muted">Hãy quan sát <b>' + esc(O.n) + '</b>. Chọn những điều con thấy, nghe, ngửi, chạm, nếm.</p></div>';
    keys.forEach(function (k) {
      var S = V.SENSE[k];
      h += '<div class="card"><h3>' + S.e + ' ' + S.n + ' ' + spk(S.ask) + '</h3><p class="muted">' + esc(S.ask) + '</p><div class="chips">' + O[k].map(function (w, i) { var on = (sn.sel[O.id + k] || []).indexOf(i) >= 0; return '<button class="chip' + (on ? ' on' : '') + '" data-k="' + k + '" data-i="' + i + '">' + esc(w) + '</button>'; }).join('') + '</div></div>';
    });
    h += '<div class="card"><button class="btn" id="mkp">✨ Ghép thành đoạn văn</button><div id="sout">' + sn.out + '</div></div>';
    v.innerHTML = h;
    $$('[data-o]').forEach(function (b) { b.onclick = function () { sn.obj = +b.getAttribute('data-o'); sn.out = ''; render(true); }; });
    $$('[data-k]').forEach(function (b) {
      b.onclick = function () {
        var key = O.id + b.getAttribute('data-k'), i = +b.getAttribute('data-i'), a = sn.sel[key] || [], p = a.indexOf(i);
        if (p >= 0) a.splice(p, 1); else a.push(i); sn.sel[key] = a; b.classList.toggle('on');
      };
    });
    $('#mkp').onclick = function () {
      var sents = [];
      keys.forEach(function (k) { var a = (sn.sel[O.id + k] || []).slice().sort(), w = a.map(function (i) { return O[k][i]; }); if (!w.length) return; var last = w.pop(); sents.push(V.SENSE[k].lead + (w.length ? w.join(', ') + ' và ' : '') + last + '.'); });
      if (sents.length < 2) { toast('Chọn ít nhất 2 giác quan nhé.'); return; }
      var text = sents.join(' ');
      sn.out = '<div class="para than"><div class="lb">Đoạn văn của con</div><p>' + esc(text) + '</p></div><button class="btn alt small aud" id="rdo">🔊 Nghe (giọng máy)</button><p class="muted">Con dùng ' + sents.length + ' giác quan. Thử thêm so sánh như “A như B” để hay hơn nữa!</p>';
      star(1, O.id, 'q'); $('#sout').innerHTML = sn.out; $('#rdo').onclick = function () { say(sents); };
    };
  }

  /* ---------- ✨ Nâng cấp ---------- */
  function up(v) {
    var h = mascot('up') + subnav([['pairs', '✨ Thay vì… hãy viết'], ['vocab', '📚 Kho từ'], ['tips', '🧩 Mẹo viết']], 'up');
    if (sub.up === 'pairs') {
      var G = V.PAIRS[pairTheme];
      h += '<div class="chips scr">' + V.PAIRS.map(function (g, i) { return '<button class="chip' + (i === pairTheme ? ' on' : '') + '" data-th="' + i + '">' + esc(g.t) + ' <small>' + g.p.length + '</small></button>'; }).join('') + '</div>'
        + '<div class="bar"><b>' + esc(G.t) + '</b> · ' + G.p.length + ' câu <button class="btn alt small" id="rva">✨ Mở tất cả</button></div>';
      G.p.forEach(function (x, i) {
        h += '<div class="card pair"><div class="was">Thay vì viết:<b> ' + esc(x[0]) + '</b></div><div class="now" id="n' + i + '" hidden><span class="tag">' + esc(x[2]) + '</span><div>Hãy viết: <span class="colr">' + mk(x[1]) + '</span></div>' + spk(x[1]) + '</div><button class="btn small" data-rv="' + i + '">✨ Nâng cấp!</button></div>';
      });
      h += '<p class="note">💡 Phần <span class="hl">tô vàng</span> là chỗ được nâng cấp. Thử tự nghĩ cách nâng cấp trước khi bấm nút nhé.</p>';
    } else if (sub.up === 'vocab') {
      h += '<div class="note">Bấm vào từ để nghe từ và câu ví dụ.</div>';
      V.VOCAB.forEach(function (g) { h += '<div class="card"><h3>' + esc(g.t) + '</h3>' + g.w.map(function (x) { return '<div class="vrow"><button class="chip" data-sp="' + sp(V.vocabText(x)) + '"><span class="aud">🔊 </span><b>' + esc(x[0]) + '</b></button><span class="ex">' + esc(x[1]) + '</span></div>'; }).join('') + '</div>'; });
    } else {
      V.TIPS.forEach(function (t, i) { h += '<div class="card tip"><h3>' + t.i + ' ' + (i + 1) + '. ' + esc(t.t) + ' ' + spk(V.tipText(t)) + '</h3><div class="bad">❌ ' + esc(t.bad) + '</div><div class="good">✅ ' + esc(t.good) + '</div><p class="muted">💡 ' + esc(t.why) + '</p></div>'; });
    }
    v.innerHTML = h; bindSub('up');
    if ($('#rva')) $('#rva').onclick = function () { $$('[data-rv]').forEach(function (b) { b.click(); }); };
    $$('[data-th]').forEach(function (b) { b.onclick = function () { stopSay(); pairTheme = +b.getAttribute('data-th'); render(true); }; });
    $$('[data-rv]').forEach(function (b) {
      b.onclick = function () { var i = +b.getAttribute('data-rv'); $('#n' + i).hidden = false; b.hidden = true; say([V.PAIRS[pairTheme].p[i][1]]); star(1, pairTheme + '.' + i, 'q'); };
    });
  }

  /* ---------- 🗺️ Xưởng viết ---------- */
  function ideas(T, i) { ST.ideas[T.id] = ST.ideas[T.id] || {}; return (ST.ideas[T.id][i] = ST.ideas[T.id][i] || []); }
  function order(T) {
    var than = []; T.br.forEach(function (b, i) { if (b.r === 'than') than.push(i); });
    var o = ST.ord[T.id]; if (o && o.length === than.length && o.slice().sort().join() === than.slice().sort().join()) return o;
    return (ST.ord[T.id] = than);
  }
  function seq(T) { var mo = [], ke = []; T.br.forEach(function (b, i) { if (b.r === 'mo') mo.push(i); if (b.r === 'ket') ke.push(i); }); return mo.concat(order(T), ke); }
  function wk(v) {
    var T = tp(curTopic), h = mascot('wk' + wkStep);
    h += '<div class="card">' + topicChips() + '<p class="center"><b>Đề:</b> ' + T.e + ' ' + esc(T.t) + ' ' + spk(T.t) + '</p><div class="steps">'
      + [[1, '🗺️ Tìm ý'], [2, '📋 Dàn ý'], [3, '✍️ Viết bài']].map(function (s) { return '<button class="stp' + (wkStep === s[0] ? ' on' : '') + '" data-st="' + s[0] + '">' + s[1] + '</button>'; }).join('') + '</div></div>';
    v.innerHTML = h + '<div id="wkb"></div>';
    bindTopic();
    $$('[data-st]').forEach(function (b) { b.onclick = function () { stopSay(); wkStep = +b.getAttribute('data-st'); render(true); }; });
    [null, step1, step2, step3][wkStep](T, $('#wkb'));
  }
  function step1(T, box) {
    var n = T.br.length, svg = '', lines = '', nodes = '';
    svg = '<ellipse cx="200" cy="200" rx="78" ry="44" fill="#ff8a3d" stroke="#c2410c" stroke-width="3"/><text x="200" y="196" text-anchor="middle" font-size="24">' + T.e + '</text><text x="200" y="217" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">' + esc(T.kind) + '</text>';
    for (var i = 0; i < n; i++) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n, x = 200 + Math.cos(a) * 140, y = 200 + Math.sin(a) * 140, c = ideas(T, i).length, on = i === selBr;
      lines += '<line x1="200" y1="200" x2="' + x + '" y2="' + y + '" stroke="#e2c79a" stroke-width="4"/>';
      nodes += '<g data-b="' + i + '"><circle cx="' + x + '" cy="' + y + '" r="46" fill="' + (on ? '#ffd54f' : c ? '#d7f5dc' : '#fff') + '" stroke="' + (on ? '#e8590c' : c ? '#4caf50' : '#f0b46c') + '" stroke-width="3"/><text x="' + x + '" y="' + (y - 4) + '" text-anchor="middle" font-size="22">' + T.br[i].e + '</text><text x="' + x + '" y="' + (y + 16) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#5c3d1e">' + esc(T.br[i].n) + '</text>' + (c ? '<circle cx="' + (x + 34) + '" cy="' + (y - 34) + '" r="12" fill="#4caf50"/><text x="' + (x + 34) + '" y="' + (y - 29) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">' + c + '</text>' : '') + '</g>';
    }
    var b = T.br[selBr], mine = ideas(T, selBr);
    box.innerHTML = '<div class="card"><svg class="mm" viewBox="0 0 400 400">' + lines + svg + nodes + '</svg><p class="muted center">Vòng tròn xanh = nhánh đã có ý.</p></div>'
      + '<div class="card"><h3>' + b.e + ' ' + esc(b.n) + ' ' + spk(V.brText(b)) + '</h3><p><b>Con tự hỏi:</b></p><ul>' + b.q.map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('') + '</ul><p><b>Chạm để chọn ý:</b></p><div class="chips">' + b.w.map(function (w) { return '<button class="chip' + (mine.indexOf(w) >= 0 ? ' on' : '') + '" data-w="' + esc(w) + '">' + esc(w) + '</button>'; }).join('') + '</div>'
      + '<form id="idf" class="row"><input id="idi" maxlength="60" placeholder="Hoặc tự viết ý của con…"><button class="btn small">Thêm</button></form>'
      + '<div id="mine">' + mine.map(function (m, i) { return '<span class="idea">' + esc(m) + ' <button data-x="' + i + '" aria-label="Xóa">✕</button></span>'; }).join('') + '</div></div>'
      + '<div class="card center"><button class="btn" id="nx2">Xong, sang bước 2: Dàn ý ▶</button></div>';
    $$('[data-b]', box).forEach(function (g) { g.onclick = function () { selBr = +g.getAttribute('data-b'); render(true); }; });
    $$('[data-w]', box).forEach(function (c) { c.onclick = function () { var w = c.getAttribute('data-w'), p = mine.indexOf(w); if (p >= 0) mine.splice(p, 1); else mine.push(w); save(); render(true); }; });
    $$('[data-x]', box).forEach(function (x) { x.onclick = function () { mine.splice(+x.getAttribute('data-x'), 1); save(); render(true); }; });
    $('#idf').onsubmit = function (e) { e.preventDefault(); var t = $('#idi').value.trim(); if (t) { mine.push(t); save(); render(true); } };
    $('#nx2').onclick = function () { wkStep = 2; render(); };
  }
  function step2(T, box) {
    var ord = order(T), h = '';
    function block(title, cls, list, movable) {
      h += '<div class="para ' + cls + '"><div class="lb">' + esc(title) + '</div>';
      list.forEach(function (bi, pos) {
        var b = T.br[bi], id = ideas(T, bi);
        h += '<div class="outl"><span>' + b.e + ' <b>' + esc(b.n) + '</b>: ' + (id.length ? esc(id.join('; ')) : '<i class="muted">chưa có ý, quay lại bước 1</i>') + '</span>'
          + (movable ? '<span class="mv"><button data-u="' + pos + '" ' + (pos === 0 ? 'disabled' : '') + ' aria-label="Lên">▲</button><button data-d="' + pos + '" ' + (pos === list.length - 1 ? 'disabled' : '') + ' aria-label="Xuống">▼</button></span>' : '') + '</div>';
      });
      h += '</div>';
    }
    var mo = [], ke = []; T.br.forEach(function (b, i) { if (b.r === 'mo') mo.push(i); if (b.r === 'ket') ke.push(i); });
    block(T.lab[0], 'mo', mo, false); block(T.lab[1] + ' (đổi thứ tự bằng ▲ ▼)', 'than', ord, true); block(T.lab[2], 'ket', ke, false);
    box.innerHTML = '<div class="card">' + h + '<p class="muted">Gợi ý: kể theo thứ tự tự nhiên (từ ngoài vào trong, từ đầu đến cuối) để bài mạch lạc.</p></div><div class="card center"><button class="btn" id="nx3">Sang bước 3: Viết bài ▶</button></div>';
    $$('[data-u]', box).forEach(function (b) { b.onclick = function () { var p = +b.getAttribute('data-u'), t = ord[p]; ord[p] = ord[p - 1]; ord[p - 1] = t; save(); render(true); }; });
    $$('[data-d]', box).forEach(function (b) { b.onclick = function () { var p = +b.getAttribute('data-d'), t = ord[p]; ord[p] = ord[p + 1]; ord[p + 1] = t; save(); render(true); }; });
    $('#nx3').onclick = function () { wkStep = 3; render(); };
  }
  function sampleFor(T, bi) {
    var o = []; ['mo', 'than', 'ket'].forEach(function (p) { T.s[p].forEach(function (s) { var m = /^(\d+)\|/.exec(s); if (m && +m[1] === bi) o.push(s); }); }); return o;
  }
  function step3(T, box) {
    ST.txt[T.id] = ST.txt[T.id] || {}; var sq = seq(T), h = '';
    sq.forEach(function (bi) {
      var b = T.br[bi], role = b.r, id = ideas(T, bi);
      h += '<div class="card"><h3>' + b.e + ' ' + esc(b.n) + ' <span class="badge ' + role + '">' + esc(T.lab[{ mo: 0, than: 1, ket: 2 }[role]]) + '</span></h3>'
        + (id.length ? '<p class="muted">Ý của con: <b>' + esc(id.join('; ')) + '</b></p>' : '<p class="muted">Chưa có ý. Quay lại bước 1 để tìm ý nhé.</p>')
        + '<div class="chips">' + V.STARTERS[role].map(function (s, i) { return '<button class="chip small" data-sb="' + bi + '" data-si="' + i + '">' + esc(s) + '</button>'; }).join('') + '</div>'
        + '<textarea id="t' + bi + '" placeholder="Viết 1–2 câu…">' + esc(ST.txt[T.id][bi] || '') + '</textarea>'
        + '<button class="btn alt small" data-sm="' + bi + '">💡 Xem câu mẫu</button><div class="samp" id="sm' + bi + '" hidden>' + sampleFor(T, bi).map(function (s) { return '<div class="sline" data-sp="' + sp(s) + '"><span class="aud">🔊 </span>' + mk(s) + '</div>'; }).join('') + '<p class="muted">Đây là cách AI viết. Con hãy viết theo ý của con.</p></div></div>';
    });
    box.innerHTML = h + '<div class="card center"><button class="btn" id="mkb">📄 Ghép thành bài văn</button></div><div id="fin"></div>';
    $$('[data-sb]', box).forEach(function (b) { b.onclick = function () { var bi = +b.getAttribute('data-sb'), ta = $('#t' + bi), s = V.STARTERS[T.br[bi].r][+b.getAttribute('data-si')].replace('…', ''); ta.value = ta.value ? ta.value + ' ' + s : s; ta.focus(); ST.txt[T.id][bi] = ta.value; save(); }; });
    $$('textarea', box).forEach(function (ta) { ta.oninput = function () { ST.txt[T.id][ta.id.slice(1)] = ta.value; save(); }; });
    $$('[data-sm]', box).forEach(function (b) { b.onclick = function () { var el = $('#sm' + b.getAttribute('data-sm')); el.hidden = !el.hidden; }; });
    $('#mkb').onclick = function () {
      var P = { mo: [], than: [], ket: [] };
      sq.forEach(function (bi) { var t = (ST.txt[T.id][bi] || '').trim(); if (t) P[T.br[bi].r].push(t); });
      var all = P.mo.concat(P.than, P.ket).join(' ');
      if (!all) { toast('Con hãy viết vài câu trước nhé.'); return; }
      var ss = all.split(/[.!?\n]+/).map(function (x) { return x.trim(); }).filter(Boolean), run = 0, mx = 0, lg = 0;
      ss.forEach(function (s) { if (/^Em\b/i.test(s)) { run++; if (run > mx) mx = run; } else run = 0; if (s.split(/\s+/).length > 28) lg++; });
      var tips = ['📝 Bài có <b>' + ss.length + '</b> câu.'];
      if (!P.mo.length || !P.than.length || !P.ket.length) tips.push('🧱 Còn thiếu một ngăn (Mở – Thân – Kết).');
      tips.push(/như |tựa |giống /i.test(all) ? '✅ Có so sánh, hay lắm!' : '💡 Thử thêm một so sánh “A như B”.');
      tips.push(/rì rào|ríu rít|thơm|tiếng|mát|ấm|mềm|kêu|lạnh|nóng/i.test(all) ? '✅ Có chi tiết âm thanh, mùi hoặc cảm giác.' : '💡 Thử thêm một chi tiết em nghe, ngửi hoặc sờ thấy.');
      if (mx >= 3) tips.push('🔁 Có ' + mx + ' câu liền bắt đầu bằng “Em”. Đổi cách bắt đầu một câu nhé.');
      if (lg) tips.push('📏 Có câu khá dài, thử cắt làm hai.');
      var html = '<div class="card"><h3>📄 Bài văn của con</h3>';
      [['mo', 0], ['than', 1], ['ket', 2]].forEach(function (p) { if (P[p[0]].length) html += '<div class="para ' + p[0] + '"><div class="lb">' + esc(T.lab[p[1]]) + '</div>' + esc(P[p[0]].join(' ')) + '</div>'; });
      html += '<div class="note">' + tips.join('<br>') + '</div><div class="bar"><button class="btn" id="sv">💾 Lưu bài</button><button class="btn alt aud" id="rdb">🔊 Nghe lại (giọng máy)</button></div></div>';
      $('#fin').innerHTML = html;
      $('#sv').onclick = function () { ST.saved[T.id] = all; if (!ST.q['w' + T.id]) star(5, 'w' + T.id, 'q'); else { save(); toast('Đã lưu.'); } };
      $('#rdb').onclick = function () { say(ss.map(function (s) { return s + '.'; })); };
      $('#fin').scrollIntoView({ behavior: 'smooth' });
    };
  }

  /* ---------- 📖 Bài mẫu ---------- */
  function sample(v) {
    var T = tp(curTopic), flat = [], tg = [], h = mascot('sample') + '<div class="card">' + topicChips()
      + '<p class="muted">🤖 Bài do AI viết, để tham khảo. Con hãy viết theo ý của mình.</p>'
      + '<div class="chips"><button class="chip' + (sampleBr < 0 ? ' on' : '') + '" data-bb="-1">Tất cả</button>' + T.br.map(function (b, i) { return '<button class="chip' + (sampleBr === i ? ' on' : '') + '" data-bb="' + i + '">' + b.e + ' ' + esc(b.n) + '</button>'; }).join('') + '</div>'
      + '<div class="bar"><button class="btn aud" id="pl">🔊 Nghe cả bài</button><button class="btn alt small aud" id="st2">⏹ Dừng</button></div>'
      + '<label class="muted"><input type="checkbox" id="cl"' + (colorOn ? ' checked' : '') + '> Tô màu phân tích</label>'
      + '<div class="lg"><span class="ss">So sánh</span><span class="nh">Nhân hóa</span><span class="gq">Giác quan</span><span class="cx">Cảm xúc</span></div></div>'
      + '<div class="card' + (colorOn ? ' col' : '') + '" id="body"><h3>' + T.e + ' ' + esc(T.t) + '</h3>';
    [['mo', 0], ['than', 1], ['ket', 2]].forEach(function (p) {
      h += '<div class="para ' + p[0] + '"><div class="lb">' + esc(T.lab[p[1]]) + '</div>';
      T.s[p[0]].forEach(function (s) { var m = /^(\d+)\|/.exec(s), b = m ? +m[1] : -1; h += '<span class="sn' + (sampleBr >= 0 ? (b === sampleBr ? ' hi' : ' dim') : '') + '" data-n="' + flat.length + '">' + mk(s) + '</span> '; flat.push(s); });
      h += '</div>';
    });
    v.innerHTML = h + '</div><div class="card"><h3>🔍 Vì sao bài này hay?</h3><ul><li>Có ba ngăn rõ ràng, mỗi ý một nhóm câu.</li><li>Có <b>so sánh</b>, <b>nhân hóa</b>, <b>giác quan</b> (tô màu ở trên).</li><li>Câu ngắn, mỗi câu một ý, không lặp từ.</li><li>Kết bài nói tình cảm của em.</li></ul></div>';
    bindTopic();
    $$('[data-bb]').forEach(function (b) { b.onclick = function () { stopSay(); sampleBr = +b.getAttribute('data-bb'); render(true); if (sampleBr >= 0) say([V.brText(T.br[sampleBr])]); }; });
    var spans = $$('.sn');
    function hl(i) { spans.forEach(function (s, k) { s.classList.toggle('cur', k === i); }); }
    function from(i) { say(flat.slice(i), function (j) { hl(j < 0 ? -1 : i + j); }); }
    $('#pl').onclick = function () { from(0); }; $('#st2').onclick = function () { stopSay(); hl(-1); };
    spans.forEach(function (s) { s.onclick = function () { from(+s.getAttribute('data-n')); }; });
    $('#cl').onchange = function () { colorOn = this.checked; $('#body').classList.toggle('col', colorOn); };
  }

  /* ---------- 🎯 Luyện tập ---------- */
  var qi = 0, qOrder = [], qDone = false, od = null, mt = null;
  function play(v) {
    var h = mascot('play') + subnav([['quiz', '🎯 Chọn câu hay'], ['order', '🧩 Sắp xếp câu'], ['match', '🔗 Ghép cặp']], 'play');
    v.innerHTML = h + '<div id="pb"></div>'; bindSub('play');
    ({ quiz: quiz, order: orderGame, match: matchGame })[sub.play]($('#pb'));
  }
  function quiz(box) {
    if (!qOrder.length) qOrder = shuffle(V.QUIZ.map(function (_, i) { return i; }));
    if (qi >= qOrder.length) { box.innerHTML = '<div class="card center"><h2>🎉 Xong ' + V.QUIZ.length + ' câu!</h2><button class="btn" id="ag">Chơi lại</button></div>'; $('#ag').onclick = function () { qi = 0; qOrder = []; render(true); }; return; }
    var q = V.QUIZ[qOrder[qi]], opts = shuffle([['a', q.a], ['b', q.b]]); qDone = false;
    box.innerHTML = '<div class="card"><h3>Câu ' + (qi + 1) + '/' + V.QUIZ.length + ': câu nào hay hơn?</h3>' + opts.map(function (o, i) { return '<button class="opt" data-k="' + o[0] + '">' + (i ? 'B' : 'A') + '. ' + esc(o[1]) + '</button>'; }).join('') + '<div id="fb"></div></div>';
    $$('.opt', box).forEach(function (b) {
      b.onclick = function () {
        if (qDone) return; qDone = true; var ok = b.getAttribute('data-k') === 'a';
        $$('.opt', box).forEach(function (o) { if (o.getAttribute('data-k') === 'a') o.classList.add('ok'); });
        if (!ok) b.classList.add('no'); else star(1, 'qz' + qOrder[qi], 'q');
        $('#fb').innerHTML = '<p>' + (ok ? '🎉 <b>Đúng rồi!</b>' : '😅 <b>Gần đúng!</b> Câu hay được tô xanh.') + '</p><p class="muted">💡 ' + esc(q.w) + '</p><div class="bar"><button class="btn alt small aud" id="hr">🔊 Nghe câu hay</button><button class="btn" id="nx">Câu tiếp ▶</button></div>';
        $('#hr').onclick = function () { say([q.a]); }; $('#nx').onclick = function () { qi++; render(true); };
        say([q.a]);
      };
    });
  }
  function newOrder() {
    var T = V.TOPICS[Math.floor(Math.random() * V.TOPICS.length)], ss = T.s.than.slice(0, 5);
    od = { T: T, ss: ss, idx: shuffle(ss.map(function (_, i) { return i; })), pick: [], res: '' };
  }
  function orderGame(box) {
    if (!od) newOrder();
    var h = '<div class="card"><h3>🧩 Sắp xếp các câu thành đoạn thân bài: ' + od.T.e + ' ' + esc(od.T.t) + '</h3><p class="muted">Chạm lần lượt theo thứ tự đúng. Chạm lại số để bỏ chọn.</p>';
    od.idx.forEach(function (i) { var p = od.pick.indexOf(i); h += '<button class="opt' + (p >= 0 ? ' picked' : '') + '" data-i="' + i + '">' + (p >= 0 ? '<b class="num">' + (p + 1) + '</b> ' : '') + mk(od.ss[i]).replace(/<\/?span[^>]*>/g, '') + '</button>'; });
    h += '<div class="bar"><button class="btn" id="ck">✔ Kiểm tra</button><button class="btn alt small" id="nw">🔄 Đề khác</button></div><div id="fb">' + od.res + '</div></div>';
    box.innerHTML = h;
    $$('[data-i]', box).forEach(function (b) { b.onclick = function () { var i = +b.getAttribute('data-i'), p = od.pick.indexOf(i); if (p >= 0) od.pick.splice(p, 1); else od.pick.push(i); od.res = ''; render(true); }; });
    $('#nw').onclick = function () { newOrder(); render(true); };
    $('#ck').onclick = function () {
      if (od.pick.length < od.ss.length) { toast('Hãy chọn hết các câu.'); return; }
      var ok = od.pick.every(function (x, p) { return x === p; });
      od.res = ok ? '<p>🎉 <b>Đúng rồi!</b> Nghe cả đoạn nhé.</p>' : '<p>😅 Chưa khớp bài mẫu (có thể bạn sắp xếp khác vẫn hợp lý). Thứ tự bài mẫu:</p><ol>' + od.ss.map(function (s) { return '<li>' + mk(s).replace(/<\/?span[^>]*>/g, '') + '</li>'; }).join('') + '</ol>';
      $('#fb').innerHTML = od.res;
      if (ok) { star(2, 'od' + od.T.id, 'q'); say(od.ss); }
    };
  }
  function newMatch() {
    var G = V.PAIRS[Math.floor(Math.random() * V.PAIRS.length)], ps = shuffle(G.p).slice(0, 4);
    mt = { G: G, ps: ps, right: shuffle([0, 1, 2, 3]), sel: -1, done: {} };
  }
  function matchGame(box) {
    if (!mt) newMatch();
    var h = '<div class="card"><h3>🔗 Ghép câu đơn giản với câu nâng cấp <small>' + esc(mt.G.t) + '</small></h3><p class="muted">Chạm một câu bên trái, rồi chạm câu nâng cấp phù hợp bên phải.</p><div class="mt2"><div>';
    mt.ps.forEach(function (p, i) { h += '<button class="opt' + (mt.done[i] ? ' ok' : '') + (mt.sel === i ? ' picked' : '') + '" data-l="' + i + '">' + esc(p[0]) + '</button>'; });
    h += '</div><div>';
    mt.right.forEach(function (i) { h += '<button class="opt' + (mt.done[i] ? ' ok' : '') + '" data-r="' + i + '">' + mk(mt.ps[i][1]).replace(/<\/?span[^>]*>/g, '') + '</button>'; });
    h += '</div></div><div id="fb"></div><button class="btn alt small" id="nm">🔄 Đề khác</button></div>';
    box.innerHTML = h;
    $$('[data-l]', box).forEach(function (b) { b.onclick = function () { var i = +b.getAttribute('data-l'); if (mt.done[i]) return; mt.sel = i; render(true); }; });
    $$('[data-r]', box).forEach(function (b) {
      b.onclick = function () {
        var i = +b.getAttribute('data-r'); if (mt.done[i] || mt.sel < 0) { if (mt.sel < 0) toast('Chạm câu bên trái trước nhé.'); return; }
        if (i === mt.sel) {
          mt.done[i] = 1; mt.sel = -1; say([mt.ps[i][1]]);
          if (Object.keys(mt.done).length === 4) { star(2, 'mt' + mt.G.t + mt.ps[0][0], 'q'); render(true); setTimeout(function () { $('#fb').innerHTML = '<p>🎉 <b>Giỏi quá!</b> Con đã ghép đúng cả 4 cặp.</p>'; }, 0); } else render(true);
        } else { toast('Chưa khớp, thử lại nhé.'); mt.sel = -1; render(true); }
      };
    });
    $('#nm').onclick = function () { newMatch(); render(true); };
  }

  render();
})();
