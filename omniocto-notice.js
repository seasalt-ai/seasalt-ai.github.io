/**
 * SeaX / SeaChat -> Omni Octo notice for seasalt.ai: opens when a visitor clicks a login / signup
 * button. Up to the end of 31 Dec 2026 (the visitor's local time) it announces the move; after that
 * it says the service has ended. The SeaX and SeaChat apps have their own notice (omniOcto folder).
 */
(function () {
  'use strict';

  var script = document.currentScript;
  if (!script || window.__omniOctoNotice) return;
  window.__omniOctoNotice = true;

  var ENDS_AT = new Date(2027, 0, 1); // local midnight right after 31 Dec 2026
  var NEW_APP = 'https://agent.omniocto.com/'; // links to it on seasalt.ai open the popup
  var NEW_SITE = 'https://omniocto.com/'; // where the popup's main button goes, + language
  var EMAIL = 'info@seasalt.ai';
  var DAY = 86400000;

  var heroUrl = new URL('omniocto-notice-hero.jpg', script.src).href;

  var COPY = {
    en: {
      eyebrow: 'The next generation of SeaX and SeaChat',
      title: 'Meet Omni Octo',
      lead: 'We rebuilt SeaX and SeaChat from the ground up as one AI agent platform. Say what you need, and it gets done.',
      points: [
        ['Say one sentence', 'and your whole list gets a call.'],
        ['Every message in one place,', 'answered by AI.'],
        ['Callers just talk.', 'No more phone menus.'],
      ],
      before: 'SeaX and SeaChat retire on December 31, 2026',
      days: function (n) { return n === 1 ? '1 day left' : n + ' days left'; },
      today: 'Last day today',
      ended: 'SeaX and SeaChat retired on December 31, 2026. Please use Omni Octo from now on.',
      help: 'Want to bring your data with you? Email us and our team will help you move.',
      go: 'Go to Omni Octo',
      mail: 'Email us for help',
      stay: function (app) { return 'Continue to ' + app + ' for now'; },
      kept: function (app) { return 'Workspace still in service? Sign in to ' + app; },
      close: 'Close',
      subject: 'Help me move to Omni Octo',
      body: 'Company name:\nAccount email:\nProduct (SeaX / SeaChat):\nWhat I would like to move:\n',
    },
    'zh-TW': {
      eyebrow: 'SeaX 與 SeaChat 全新升級',
      title: '歡迎來到 Omni Octo',
      lead: '我們把 SeaX 與 SeaChat 重新打造成一個 AI 智能體平台。用說的，就能把事情辦好。',
      points: [
        ['說一句話，', '整份名單就會接到電話。'],
        ['所有訊息都在同一個地方，', '由 AI 回覆。'],
        ['來電的人直接說需求，', '不用再按選單。'],
      ],
      before: 'SeaX 與 SeaChat 將於 2026 年 12 月 31 日停止服務',
      days: function (n) { return '還有 ' + n + ' 天'; },
      today: '今天是最後一天',
      ended: 'SeaX 與 SeaChat 已於 2026 年 12 月 31 日停止服務，請前往 Omni Octo 使用最新服務。',
      help: '想把原有的資料一起搬過來？寫信給我們，團隊會協助您完成遷移。',
      go: '前往 Omni Octo',
      mail: '寫信請我們協助',
      stay: function (app) { return '暫時繼續使用 ' + app; },
      kept: function (app) { return '工作區仍保留服務？登入 ' + app; },
      close: '關閉',
      subject: '請協助我遷移到 Omni Octo',
      body: '公司名稱：\n帳號 Email：\n使用的產品（SeaX / SeaChat）：\n想遷移的內容：\n',
    },
    'zh-CN': {
      eyebrow: 'SeaX 与 SeaChat 全新升级',
      title: '欢迎来到 Omni Octo',
      lead: '我们把 SeaX 与 SeaChat 重新打造成一个 AI 智能体平台。开口说一声，就能把事情办好。',
      points: [
        ['说一句话，', '整份名单就会接到电话。'],
        ['所有消息都在同一个地方，', '由 AI 回复。'],
        ['来电的人直接说需求，', '不用再按菜单。'],
      ],
      before: 'SeaX 与 SeaChat 将于 2026 年 12 月 31 日停止服务',
      days: function (n) { return '还有 ' + n + ' 天'; },
      today: '今天是最后一天',
      ended: 'SeaX 与 SeaChat 已于 2026 年 12 月 31 日停止服务，请前往 Omni Octo 使用最新服务。',
      help: '想把原有的数据一起搬过来？写信给我们，团队会协助您完成迁移。',
      go: '前往 Omni Octo',
      mail: '写信请我们协助',
      stay: function (app) { return '暂时继续使用 ' + app; },
      kept: function (app) { return '工作区仍保留服务？登录 ' + app; },
      close: '关闭',
      subject: '请协助我迁移到 Omni Octo',
      body: '公司名称：\n账号 Email：\n使用的产品（SeaX / SeaChat）：\n想迁移的内容：\n',
    },
  };

  var CSS =
    ':host{all:initial}*{box-sizing:border-box}' +
    'dialog{width:min(520px,calc(100vw - 32px));max-height:calc(100dvh - 32px);margin:auto;padding:0;border:0;border-radius:20px;overflow:auto;' +
    'background:#fff;color:#10302e;font:16px/1.55 system-ui,-apple-system,"PingFang TC","PingFang SC","Microsoft JhengHei","Noto Sans TC",sans-serif;box-shadow:0 24px 70px rgba(2,26,28,.4)}' +
    'dialog::backdrop{background:rgba(2,26,28,.66)}' +
    '.hero{display:block;width:100%;height:190px;object-fit:cover;object-position:50% 32%;background:#021a1c}' +
    '.x{position:absolute;top:12px;right:12px;width:40px;height:40px;border:0;border-radius:50%;background:rgba(2,26,28,.72);color:#fff;font:22px/1 system-ui;cursor:pointer}' +
    '.b{padding:22px 28px 24px}' +
    '.e{margin:0;color:#0f766e;font-size:14px;font-weight:600}' +
    'h2{margin:2px 0 8px;font-size:28px;line-height:1.25;font-weight:750;text-wrap:balance}' +
    'p{margin:0}.l{color:#3c5452}' +
    'ul{list-style:none;margin:16px 0;padding:0;display:grid;gap:8px}' +
    'li{position:relative;padding-left:24px}li::before{content:"";position:absolute;left:4px;top:.55em;width:9px;height:9px;border-radius:50%;background:#ff8a65}' +
    '.s{padding:12px 14px;border-radius:12px;background:#e6eeed;font-size:15px;font-weight:600}.s span{color:#c2410c;white-space:nowrap;margin-left:8px}' +
    '.h{margin-top:12px;font-size:15px;color:#3c5452}.h a{color:#0f766e;font-weight:600}' +
    '.a{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}' +
    '.a a{flex:1 1 190px;padding:12px 16px;border-radius:12px;text-align:center;text-decoration:none;font-weight:650}' +
    '.go{background:#0f766e;color:#fff}.go:hover{background:#0b5f58}.m{border:1px solid #c5dedb;color:#10302e}.m:hover{background:#f1f7f6}' +
    '.t{display:block;margin:14px auto 0;padding:6px 10px;border:0;background:none;color:#46615e;font:inherit;font-size:14px;text-decoration:underline;text-underline-offset:3px;cursor:pointer}' +
    ':focus-visible{outline:3px solid #ff8a65;outline-offset:2px}' +
    '@media(max-width:480px){.hero{height:104px}.b{padding:16px 20px}h2{font-size:24px}ul{margin:12px 0;gap:6px}.m{display:none}.a{position:sticky;bottom:0;margin:12px -20px 0;padding:10px 20px;background:#fff}.t{margin-top:2px}}';

  /** Today; on localhost ?notice-date=2027-01-01 previews another day. */
  function now() {
    if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
      var m = /[?&]notice-date=(\d{4})-(\d\d)-(\d\d)/.exec(location.search);
      if (m) return new Date(+m[1], m[2] - 1, +m[3], 12);
    }
    return new Date();
  }
  function hasEnded() { return now() >= ENDS_AT; }

  /** Calendar days left until 31 Dec: 1 on the 30th, 0 on the 31st. */
  function daysLeft() {
    var n = now();
    return Math.round((ENDS_AT - new Date(n.getFullYear(), n.getMonth(), n.getDate())) / DAY) - 1;
  }

  function copy() {
    var lang = document.documentElement.lang.toLowerCase().replace(/[-_]/g, '');
    if (/^zh(cn|hans|sg)/.test(lang)) return { t: COPY['zh-CN'], lang: 'zh-CN' };
    if (/^zh/.test(lang)) return { t: COPY['zh-TW'], lang: 'zh-TW' };
    return { t: COPY.en, lang: 'en' };
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }

  var current = null; // { dialog, host, overflow }

  function close() {
    if (!current) return;
    var c = current;
    current = null;
    c.dialog.close();
    c.host.remove();
    document.documentElement.style.overflow = c.overflow;
  }

  /** opts: stay {label, run} (optional way on to the old app) */
  function open(opts) {
    if (current) return;
    var c = copy();
    var t = c.t;
    var ended = hasEnded();
    var mailto = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(t.subject) + '&body=' + encodeURIComponent(t.body);

    var host = el('div');
    var root = host.attachShadow({ mode: 'open' });
    root.appendChild(el('style', '', CSS));
    var dialog = el('dialog');
    dialog.lang = c.lang;
    dialog.dir = 'ltr';
    dialog.setAttribute('aria-labelledby', 'title');

    var img = el('img', 'hero');
    img.src = heroUrl;
    img.alt = '';
    dialog.appendChild(img);

    var body = el('div', 'b');
    body.appendChild(el('p', 'e', t.eyebrow));
    var title = el('h2', '', t.title);
    title.id = 'title';
    body.appendChild(title);
    body.appendChild(el('p', 'l', t.lead));

    var list = el('ul');
    t.points.forEach(function (p) {
      var li = el('li');
      li.appendChild(el('strong', '', p[0]));
      li.appendChild(document.createTextNode((c.lang === 'en' ? ' ' : '') + p[1]));
      list.appendChild(li);
    });
    body.appendChild(list);

    var status = el('p', 's', ended ? t.ended : t.before);
    if (!ended) status.appendChild(el('span', '', daysLeft() > 0 ? t.days(daysLeft()) : t.today));
    body.appendChild(status);

    var help = el('p', 'h', t.help + ' ');
    var address = el('a', '', EMAIL);
    address.href = mailto;
    help.appendChild(address);
    body.appendChild(help);

    var actions = el('div', 'a');
    var go = el('a', 'go', t.go);
    go.href = NEW_SITE + c.lang + '/';
    var mail = el('a', 'm', t.mail);
    mail.href = mailto;
    actions.appendChild(go);
    actions.appendChild(mail);
    body.appendChild(actions);

    if (opts.stay) {
      var stay = el('button', 't', (ended ? t.kept : t.stay)(opts.stay.app));
      stay.type = 'button';
      stay.onclick = opts.stay.run;
      body.appendChild(stay);
    }
    dialog.appendChild(body);

    var x = el('button', 'x', '×');
    x.type = 'button';
    x.setAttribute('aria-label', t.close);
    x.onclick = close;
    dialog.appendChild(x);
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) close();
    });
    dialog.addEventListener('cancel', function (e) {
      e.preventDefault();
      close();
    });
    dialog.addEventListener('close', function () {
      setTimeout(function () {
        if (current && current.dialog === dialog && !dialog.open) dialog.showModal();
      }, 0);
    });

    root.appendChild(dialog);
    document.body.appendChild(host);
    current = { dialog: dialog, host: host, overflow: document.documentElement.style.overflow };
    document.documentElement.style.overflow = 'hidden';
    dialog.showModal();
    go.focus({ preventScroll: true });
  }

  // ---- seasalt.ai: login / signup buttons ----
  function openFromSite(signup) {
    var chat = /\/(seachat|seavoice)(\/|$)/.test(location.pathname);
    open({
      stay: signup ? null : {
        app: chat ? 'SeaChat' : 'SeaX',
        run: function () {
          location.href = (chat ? 'https://chat.seasalt.ai/gpt/signin' : 'https://seax.seasalt.ai/signin');
        },
      },
    });
  }

  function startSite() {
    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target instanceof Element && e.target.closest('a[href]');
      if (!a || a.origin + '/' !== NEW_APP || !/^\/(signup\/?)?$/.test(a.pathname)) return;
      e.preventDefault();
      openFromSite(a.pathname !== '/');
    }, true);
    window.addEventListener('omniocto:notice', function () { openFromSite(true); });
  }

  if (document.body) startSite();
  else document.addEventListener('DOMContentLoaded', startSite);
})();
