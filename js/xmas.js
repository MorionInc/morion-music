/* ============================================================
   クリスマスの装飾（杜音ミュージック／体験会予約ページ／杜音サロン 共通）
   ------------------------------------------------------------
   ・日本時間の 12月24日・25日 だけ自動で表示されます。26日には自動で消えます。
     毎年同じ日に出ます。出したくない年は、各ページの
     <script src="/js/xmas.js"> の行を外してください。
   ・確認用：URLの末尾に ?xmas=1 を付けると、日付に関係なく表示されます。
   ・飾りの内容
     - ヘッダーのすぐ下の細い帯（ガーランド、ツリー・サンタ、「Merry Christmas」）
     - 各見出し（サロンはカードの見出しも）の横に、ツリー・リース・サンタ・プレゼント・ベルを順番に添える
     - 広い画面では、左右の余白にツリーとサンタ（ゆらゆら揺れる）
     - 画面に舞う雪
     飾りはすべてクリックを素通りするので、操作の邪魔になりません。
     端末で「動きを減らす」を設定している方には、雪と揺れは出しません。
   ============================================================ */
(function () {
  'use strict';

  var forced = /[?&]xmas=1\b/.test(location.search);
  var md = '';
  try {
    md = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tokyo', month: '2-digit', day: '2-digit' }).format(new Date());
  } catch (e) {
    var d = new Date(Date.now() + 9 * 3600 * 1000);
    md = ('0' + (d.getUTCMonth() + 1)).slice(-2) + '-' + ('0' + d.getUTCDate()).slice(-2);
  }
  if (!forced && md !== '12-24' && md !== '12-25') return;

  /* ---------- ガーランド ---------- */
  var swag =
    "<svg xmlns='http://www.w3.org/2000/svg' width='120' height='30' viewBox='0 0 120 30'>" +
    "<path d='M0 3 Q30 17 60 3 Q90 17 120 3' fill='none' stroke='%231f3a28' stroke-width='6' stroke-linecap='round'/>" +
    "<path d='M0 3 Q30 17 60 3 Q90 17 120 3' fill='none' stroke='%235c8a66' stroke-width='2.2' stroke-dasharray='1.5 3.5' stroke-linecap='round'/>" +
    "<line x1='30' y1='10' x2='30' y2='17' stroke='%23b08d57' stroke-width='1'/>" +
    "<circle cx='30' cy='21' r='4.2' fill='%23b3322a'/><circle cx='28.6' cy='19.6' r='1.2' fill='%23fff' fill-opacity='.55'/>" +
    "<line x1='90' y1='10' x2='90' y2='15' stroke='%23b08d57' stroke-width='1'/>" +
    "<circle cx='90' cy='19' r='3.8' fill='%23c9a45c'/><circle cx='88.8' cy='17.8' r='1.1' fill='%23fff' fill-opacity='.6'/>" +
    "<path d='M60 0.5 l1.3 2.6 2.9 .4 -2.1 2 .5 2.9 -2.6 -1.4 -2.6 1.4 .5 -2.9 -2.1 -2 2.9 -.4z' fill='%23c9a45c'/>" +
    "</svg>";

  /* ---------- イラスト（ツリー・リース・サンタ・プレゼント・ベル） ---------- */
  function svg(body){ return 'url("data:image/svg+xml;utf8,' +
    encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'>" + body + "</svg>") + '")'; }
  var ART = {
    tree: svg(
      "<rect x='17' y='34' width='6' height='5' rx='1' fill='#7a5230'/>" +
      "<path d='M20 4 L29 15 H25 L32 25 H27 L35 35 H5 L13 25 H8 L15 15 H11 Z' fill='#2e6b3f'/>" +
      "<path d='M12 21 Q20 25 28 20 M9 31 Q20 35 31 30' fill='none' stroke='#d4af37' stroke-width='1.2'/>" +
      "<circle cx='16' cy='17' r='1.8' fill='#c0392b'/><circle cx='24' cy='23' r='1.8' fill='#d4af37'/>" +
      "<circle cx='14' cy='28' r='1.8' fill='#d4af37'/><circle cx='26' cy='31' r='1.8' fill='#c0392b'/>" +
      "<circle cx='20' cy='27' r='1.5' fill='#fff'/>" +
      "<path d='M20 0.6 l1.7 3.4 3.7.5 -2.7 2.6 .6 3.7 -3.3 -1.8 -3.3 1.8 .6 -3.7 -2.7 -2.6 3.7 -.5z' fill='#e0b93e'/>"),
    wreath: svg(
      "<circle cx='20' cy='21' r='12' fill='none' stroke='#2e6b3f' stroke-width='7'/>" +
      "<circle cx='20' cy='21' r='12' fill='none' stroke='#5c9a68' stroke-width='2.4' stroke-dasharray='2 3.2'/>" +
      "<circle cx='10' cy='16' r='1.9' fill='#c0392b'/><circle cx='30' cy='16' r='1.9' fill='#c0392b'/>" +
      "<circle cx='9.5' cy='27' r='1.9' fill='#c0392b'/><circle cx='30.5' cy='27' r='1.9' fill='#c0392b'/><circle cx='20' cy='33' r='1.9' fill='#d4af37'/>" +
      "<path d='M20 9 L12.5 4.5 L12.5 13 Z M20 9 L27.5 4.5 L27.5 13 Z' fill='#c0392b'/>" +
      "<path d='M19 10 L15.5 18 M21 10 L24.5 18' stroke='#c0392b' stroke-width='2.2' stroke-linecap='round'/>" +
      "<circle cx='20' cy='9' r='2.3' fill='#a02c22'/>"),
    santa: svg(
      "<path d='M8 18 C9 8 17 3 25 4.5 C31 5.5 34.5 10 35 16 L31 17 C30 12.5 28 10.5 25 10.5 L29 18 Z' fill='#c0392b'/>" +
      "<circle cx='34' cy='17.5' r='3.2' fill='#fff' stroke='#e6e6e6' stroke-width='.6'/>" +
      "<circle cx='19' cy='25' r='7.6' fill='#f6d2b8'/>" +
      "<path d='M10.5 25 Q10 38 19 39 Q28 38 27.5 25 Q24 30.5 19 29.5 Q14 30.5 10.5 25Z' fill='#fff' stroke='#e2e2e2' stroke-width='.6'/>" +
      "<rect x='6.5' y='16' width='25' height='5.4' rx='2.7' fill='#fff' stroke='#e6e6e6' stroke-width='.6'/>" +
      "<circle cx='16' cy='24' r='.95' fill='#333'/><circle cx='22' cy='24' r='.95' fill='#333'/>" +
      "<circle cx='13.8' cy='26.4' r='1.5' fill='#f09a9a' fill-opacity='.6'/><circle cx='24.2' cy='26.4' r='1.5' fill='#f09a9a' fill-opacity='.6'/>" +
      "<circle cx='19' cy='26.6' r='1.4' fill='#e8a48a'/>" +
      "<path d='M14 28.8 Q16.5 27.3 19 28.8 Q21.5 27.3 24 28.8 Q21.5 30.8 19 29.6 Q16.5 30.8 14 28.8Z' fill='#fff' stroke='#d9d9d9' stroke-width='.5'/>"),
    gift: svg(
      "<rect x='7' y='17' width='26' height='19' rx='1.5' fill='#c0392b'/>" +
      "<rect x='5' y='12.5' width='30' height='6' rx='1.5' fill='#d9473a'/>" +
      "<rect x='18' y='12.5' width='4' height='23.5' fill='#d4af37'/>" +
      "<path d='M20 12.5 C14 3.5 8 9 13.5 12.5 Z M20 12.5 C26 3.5 32 9 26.5 12.5 Z' fill='#e0b93e'/>"),
    bell: svg(
      "<path d='M20 8 C13.5 8 11.5 13.5 11.5 20 C11.5 25 9.5 27.5 7 29.5 H33 C30.5 27.5 28.5 25 28.5 20 C28.5 13.5 26.5 8 20 8Z' fill='#d4af37'/>" +
      "<path d='M13.5 16 Q14.5 11 18 10.2' fill='none' stroke='#fff' stroke-opacity='.55' stroke-width='1.6' stroke-linecap='round'/>" +
      "<circle cx='20' cy='31.6' r='2.7' fill='#b8902c'/>" +
      "<path d='M20 7.5 L13 3.5 L13 10.5 Z M20 7.5 L27 3.5 L27 10.5 Z' fill='#c0392b'/><circle cx='20' cy='7.5' r='2' fill='#a02c22'/>" +
      "<path d='M6 31 q-2 2 0 4 M34 31 q2 2 0 4' fill='none' stroke='#2e6b3f' stroke-width='2' stroke-linecap='round'/>")
  };
  var ORDER = ['tree', 'wreath', 'santa', 'gift', 'bell'];

  var css =
    /* ヘッダーのすぐ下に入る細い帯。上の縁にガーランド、下に「Merry Christmas」。ページの内容には重ならない */
    '.xm-garland{position:relative;height:50px;pointer-events:none;border-bottom:1px solid #e8dcc4;' +
      'background:#fffdf8 url("data:image/svg+xml;utf8,' + swag + '") repeat-x 0 0/120px 30px}' +
    '.xm-garland span{position:absolute;left:50%;bottom:6px;transform:translateX(-50%);white-space:nowrap;' +
      'font:italic 600 15px/1 Georgia,"Times New Roman",serif;letter-spacing:.08em;color:#8a6a3a}' +
    '.xm-garland span:before,.xm-garland span:after{content:"\\2733";font-style:normal;color:#b3322a;font-size:11px;margin:0 8px;vertical-align:2px}' +
    '.xm-garland i{position:absolute;bottom:2px;width:30px;height:30px;background:center/contain no-repeat}' +
    '.xm-garland .l1{left:calc(50% - 136px)}.xm-garland .r1{right:calc(50% - 136px)}' +
    '.xm-garland .l2{left:calc(50% - 200px)}.xm-garland .r2{right:calc(50% - 200px)}' +
    '.xm-garland .l3{left:calc(50% - 330px)}.xm-garland .r3{right:calc(50% - 330px)}' +
    '@media(max-width:480px){.xm-garland .l2,.xm-garland .r2{display:none}}' +
    '@media(max-width:720px){.xm-garland .l3,.xm-garland .r3{display:none}}' +
    /* 見出しの横に添える小さなイラスト */
    '.xm-ic{display:inline-block;width:1.35em;height:1.35em;vertical-align:-.24em;background:center/contain no-repeat;pointer-events:none}' +
    '.xm-ic.b{margin-right:.4em}.xm-ic.a{margin-left:.4em}' +
    /* スマホでは中央ぞろえの見出しの後ろ側を省き、見出しの折り返し位置を変えない */
    '@media(max-width:600px){.xm-ic.c{display:none}}' +
    '.xm-off .xm-ic{display:none}' +
    /* 広い画面の左右の余白に置く大きなイラスト */
    '.xm-side{position:fixed;bottom:110px;width:92px;height:92px;pointer-events:none;z-index:85;display:none;' +
      'background:center bottom/contain no-repeat;transform-origin:50% 100%}' +
    '.xm-side.l{left:22px}.xm-side.r{right:22px}' +
    '@media(min-width:1180px){.xm-side{display:block}}' +
    '@media(prefers-reduced-motion:no-preference){.xm-side{animation:xm-sway 3.6s ease-in-out infinite alternate}.xm-side.r{animation-delay:-1.8s}}' +
    '@keyframes xm-sway{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}' +
    '.xm-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:90}' +
    '@media print{.xm-garland,.xm-snow,.xm-side,.xm-ic{display:none}}';

  function start() {
    var st = document.createElement('style');
    st.textContent = css;
    document.head.appendChild(st);

    var header = document.querySelector('header');
    if (header) {
      var g = document.createElement('div');
      g.className = 'xm-garland';
      g.setAttribute('aria-hidden', 'true');
      g.innerHTML = '<i class="l1"></i><i class="r1"></i><i class="l2"></i><i class="r2"></i><i class="l3"></i><i class="r3"></i><span>Merry Christmas</span>';
      var band = { l1: 'tree', r1: 'santa', l2: 'gift', r2: 'wreath', l3: 'bell', r3: 'tree' };
      Object.keys(band).forEach(function (k) { g.querySelector('.' + k).style.backgroundImage = ART[band[k]]; });
      header.insertAdjacentElement('afterend', g);
    }

    /* 見出しの横にイラストを添える。中央ぞろえの見出しは左右に、左ぞろえの見出しは後ろに1つ */
    var n = 0;
    var icon = function (cls) {
      var e = document.createElement('span');
      e.className = 'xm-ic ' + cls;
      e.setAttribute('aria-hidden', 'true');
      e.style.backgroundImage = ART[ORDER[n++ % ORDER.length]];
      return e;
    };
    /* h2 … 各ページの見出し／.hico + h3 … サロンのカードの見出し／.zone … サロンの区切り（あなたのレッスン・サロンから） */
    Array.prototype.forEach.call(document.querySelectorAll('h2, .hico + h3, .zone'), function (h) {
      if (h.closest('#auth,.modal,.modal-overlay,.nbody,.acc-body,form') || !h.textContent.trim()) return;
      var before = h.offsetHeight;
      /* 横並び（flex）の見出しは文字を分けると間が空くので、末尾にそのまま足す */
      if (/flex/.test(getComputedStyle(h).display)) { var e = icon(''); e.style.marginLeft = '-4px'; h.appendChild(e); }
      else if (getComputedStyle(h).textAlign === 'center') { glue(h, icon('b'), false); glue(h, icon('a c'), true); }
      else glue(h, icon('a'), true);
      /* イラストを足したせいで見出しの行数が増えるときは、その見出しにはイラストを出さない（狭い画面向け） */
      if (before && h.offsetHeight > before + 2) h.classList.add('xm-off');
    });

    /* イラストを見出しの最初（最後）の2文字とくっつけて、イラストだけが次の行に送られないようにする */
    function glue(h, ic, atEnd) {
      var w = document.createTreeWalker(h, NodeFilter.SHOW_TEXT, null), list = [], t;
      while ((t = w.nextNode())) if (t.nodeValue.trim()) list.push(t);
      if (!list.length) { if (atEnd) h.appendChild(ic); else h.insertBefore(ic, h.firstChild); return; }
      t = atEnd ? list[list.length - 1] : list[0];
      var box = document.createElement('span');
      box.style.whiteSpace = 'nowrap';
      box.setAttribute('data-no-tidy', '');
      if (atEnd) {
        var v = t.nodeValue.replace(/\s+$/, '');
        t.nodeValue = v.slice(0, -2);
        box.appendChild(document.createTextNode(v.slice(-2)));
        box.appendChild(ic);
        t.parentNode.insertBefore(box, t.nextSibling);
      } else {
        var u = t.nodeValue.replace(/^\s+/, '');
        t.nodeValue = u.slice(2);
        box.appendChild(ic);
        box.appendChild(document.createTextNode(u.slice(0, 2)));
        t.parentNode.insertBefore(box, t);
      }
    }

    /* 広い画面の左右の余白に、ツリーとサンタ */
    [['l', 'tree'], ['r', 'santa']].forEach(function (x) {
      var e = document.createElement('div');
      e.className = 'xm-side ' + x[0];
      e.setAttribute('aria-hidden', 'true');
      e.style.backgroundImage = ART[x[1]];
      document.body.appendChild(e);
    });

    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    snow();
  }

  /* ---------- 雪 ---------- */
  function snow() {
    var cv = document.createElement('canvas');
    cv.className = 'xm-snow';
    cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
    var ctx = cv.getContext('2d');
    if (!ctx) return;
    var W = 0, H = 0, dpr = 1, flakes = [], running = true, last = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.max(18, Math.min(46, Math.round(W / 22)));
      while (flakes.length < n) flakes.push(make(true));
      flakes.length = n;
    }
    function make(anywhere) {
      return {
        x: Math.random() * W,
        y: anywhere ? Math.random() * H : -10,
        r: 1.4 + Math.random() * 2.4,
        vy: 18 + Math.random() * 26,          /* 1秒あたりの落ちる速さ（px） */
        sway: 6 + Math.random() * 14,
        ph: Math.random() * Math.PI * 2,
        gold: Math.random() < .35
      };
    }
    function frame(t) {
      if (!running) return;
      var dt = last ? Math.min((t - last) / 1000, .05) : 0;
      last = t;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.vy * dt;
        f.ph += dt * .9;
        if (f.y > H + 10) { flakes[i] = f = make(false); }
        var x = f.x + Math.sin(f.ph) * f.sway;
        ctx.beginPath();
        ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
        if (f.gold) {
          ctx.fillStyle = 'rgba(201,164,92,.55)';
          ctx.fill();
        } else {
          ctx.fillStyle = 'rgba(255,255,255,.92)';
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = 'rgba(176,141,87,.35)';
          ctx.stroke();
        }
      }
      requestAnimationFrame(frame);
    }
    document.addEventListener('visibilitychange', function () {
      running = !document.hidden;
      last = 0;
      if (running) requestAnimationFrame(frame);
    });
    window.addEventListener('resize', resize);
    resize();
    requestAnimationFrame(frame);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
