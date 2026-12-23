/* ============================================================
   杜音ミュージック フォーム切替設定
   ------------------------------------------------------------
   フォーム配信サービス（formsubmit.co）に障害が起きたとき、
   Googleフォームへ切り替えるための設定です。

   ▼ 切り替え手順（mode を書き換えるだけ）
     'auto'   … 通常。サイト内のフォームで送信し、失敗したら代替手段を案内
     'google' … サイト内のフォームを隠し、Googleフォームを表示する

   ▼ Googleフォームを使う前に、下の google.book / google.contact に
     フォームのURL（/viewform で終わるもの）を貼ってください。
     URLが空のままだと 'google' にしても切り替わりません。
   ============================================================ */
var FORM_CONFIG = {
  mode: 'auto',   // 2026-10-01 formsubmit.co 復旧を確認し通常運用に戻した
  google: {
    book:    'https://docs.google.com/forms/d/e/1FAIpQLSc5zZ_GbuS2y0A-jo8-aYGscfz6491AYzympStP-YdkHwWkGQ/viewform',   // 体験会のご予約フォーム
    contact: ''    // お問い合わせフォーム
  },
  mailTo: 'studio@morionviolin.com',
  tel:    '050-1125-2898'
};

(function () {
  'use strict';
  var cfg = FORM_CONFIG;

  function telHref(){ return 'tel:' + cfg.tel.replace(/-/g, ''); }

  /* 入力済みの内容をメール本文に引き継ぐ */
  function mailHref(form, subject) {
    var lines = [];
    form.querySelectorAll('input,select,textarea').forEach(function (el) {
      if (!el.name || el.name.charAt(0) === '_' || !el.value) return;
      lines.push(el.name + '：' + el.value);
    });
    var body = lines.join('\n') + '\n\n---\n（フォームが不調のため、メールでお送りしています）';
    return 'mailto:' + cfg.mailTo
      + '?subject=' + encodeURIComponent(subject)
      + '&body=' + encodeURIComponent(body);
  }

  /* 送信。formsubmit.co は返事まで10秒以上かかることがあるため、
     待っている間は案内を出し、WAIT_LIMIT 秒たっても返事がなければ打ち切る（timeout として失敗扱い） */
  var WAIT_LIMIT = 20;
  /* 案内文が語の途中で折り返さないよう、<wbr> の位置でだけ改行する */
  function keepWords(el){ el.style.wordBreak = 'keep-all'; el.style.overflowWrap = 'anywhere'; }
  window.postForm = async function (form, statusEl) {
    keepWords(statusEl);
    statusEl.innerHTML = '送信しています。<wbr>10秒ほど<wbr>かかる場合が<wbr>ありますので、<wbr>画面を閉じずに<wbr>このまま<wbr>お待ちください。';
    statusEl.className = 'form-status wait';
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, WAIT_LIMIT * 1000);
    try {
      var res = await fetch('https://formsubmit.co/ajax/' + cfg.mailTo, {
        method: 'POST', headers: { 'Accept': 'application/json' }, body: new FormData(form),
        signal: ctrl ? ctrl.signal : undefined
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      await res.json();
    } catch (err) {
      if (err && err.name === 'AbortError') { var t = new Error('timeout'); t.timeout = true; throw t; }
      throw err;
    } finally {
      clearTimeout(timer);
    }
  };

  /* 送信に失敗したときの案内。Googleフォームが設定されていれば最優先で出す。
     timeout（返事が来なかった）のときは、届いている場合もあるため文面を変える */
  window.showFallback = function (statusEl, form, subject, kind, timeout) {
    var g = cfg.google[kind];
    var btns = '';
    if (g) {
      btns += '<a class="fb-btn" href="' + g + '" target="_blank" rel="noopener">'
           +  'Googleフォームで送る</a>';
    }
    btns += '<a class="fb-btn' + (g ? ' fb-sub' : '') + '" href="' + mailHref(form, subject) + '">'
         +  '入力内容をメールで送る</a>'
         +  '<a class="fb-btn fb-tel" href="' + telHref() + '">電話する ' + cfg.tel + '</a>';

    keepWords(statusEl);
    statusEl.innerHTML = (timeout
      ? '<strong>送信の完了を<wbr>確認できませんでした。</strong><br>'
        + 'フォーム配信システムの<wbr>応答が<wbr>遅れています。<wbr>送信が<wbr>届いている<wbr>場合も<wbr>ございますが、<wbr>'
        + '念のため、<wbr>下記の<wbr>いずれかで<wbr>ご連絡ください。<wbr>入力内容は<wbr>引き継がれます。'
      : '<strong>送信できませんでした。</strong><br>'
        + 'ご利用の<wbr>フォーム配信システムに<wbr>障害が<wbr>発生しています。<wbr>'
        + 'お手数ですが、<wbr>下記の<wbr>いずれかで<wbr>ご連絡ください。<wbr>入力内容は<wbr>引き継がれます。')
      + '<span class="fb-actions">' + btns + '</span>';
  };

  /* mode:'google' のとき、サイト内フォームを隠してGoogleフォームに差し替える */
  window.applyFormMode = function (formId, wrapEl, kind, heading) {
    if (cfg.mode !== 'google') return false;
    var url = cfg.google[kind];
    if (!url) { console.warn('[forms] GoogleフォームのURLが未設定のため切り替えません'); return false; }
    var embed = url.replace(/\/viewform.*$/, '/viewform?embedded=true');
    wrapEl.innerHTML =
      '<p class="gf-note">' + (heading || 'ただいまフォームを切り替えて運用しています。') + '</p>'
      + '<iframe class="gf-frame" src="' + embed + '" loading="lazy" title="お申し込みフォーム">読み込んでいます…</iframe>'
      + '<p class="gf-note"><a href="' + url + '" target="_blank" rel="noopener">別画面で開く</a>'
      + '　／　お電話：<a href="' + telHref() + '">' + cfg.tel + '</a></p>';
    return true;
  };
})();
