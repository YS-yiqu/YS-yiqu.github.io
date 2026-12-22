(function () {
  'use strict';

  var root = document.getElementById('journal-search');
  if (!root) return;

  var form = root.querySelector('.jsearch-form');
  var input = root.querySelector('.jsearch-input');
  var button = root.querySelector('.jsearch-button');
  var example = root.querySelector('.jsearch-example');
  var status = root.querySelector('.jsearch-status');
  var output = root.querySelector('.jsearch-output');
  var summary = root.querySelector('.jsearch-summary');
  var results = root.querySelector('.jsearch-results');

  var IGNORE_RE = /[\s《》〈〉「」『』“”‘’"'·.,，。;；:：、!！?？_()（）\[\]【】—–\-]/g;
  var RECORD_LIMIT = 20;
  var FILE_LIMIT = 12;
  var PAGES_SHOWN = 4;

  var files = [];
  var records = [];
  var pages = [];
  var ready = false;
  var timer = null;

  function normalizeText(value) {
    return String(value || '').normalize('NFKC').toLowerCase().replace(IGNORE_RE, '');
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function clearOutput() {
    summary.textContent = '';
    results.replaceChildren();
  }

  function rawSnippet(text, qRaw) {
    var lower = text.toLowerCase();
    var q = qRaw.toLowerCase();
    var pos = lower.indexOf(q);
    if (pos === -1) return '';
    return sliceSnippet(text, pos, qRaw.length);
  }

  function normalizedSnippet(text, q, pos) {
    return sliceSnippet(text, pos, q.length);
  }

  function sliceSnippet(text, pos, length) {
    var before = 42;
    var after = 48;
    var start = Math.max(0, pos - before);
    var end = Math.min(text.length, pos + length + after);
    var out = text.slice(start, end).replace(/\s+/g, ' ').trim();
    return (start > 0 ? '…' : '') + out + (end < text.length ? '…' : '');
  }

  function makeHead(file) {
    var head = el('div', 'jsearch-hit-head');
    head.appendChild(el('span', 'jsearch-badge', file.family));
    head.appendChild(el('span', 'jsearch-source', file.title));
    return head;
  }

  function makeRecord(rec) {
    var file = files[rec.file];
    var card = el('article', 'jsearch-hit');
    card.appendChild(makeHead(file));
    card.appendChild(el('p', 'jsearch-filename', '文件：' + file.filename));
    card.appendChild(el('h3', 'jsearch-title', rec.name));
    card.appendChild(el('p', 'jsearch-meta',
      '分类：' + rec.category + ' · 分类内第 ' + rec.pos + ' 位 · 总序号 ' + rec.no));
    var link = el('a', 'jsearch-open', '打开这份名录（Excel）');
    link.href = file.filename;
    link.target = '_blank';
    link.rel = 'noopener';
    link.setAttribute('aria-label', '打开' + file.title + '（Excel）');
    card.appendChild(link);
    return card;
  }

  function makePdfGroup(fileId, hits, q, qRaw) {
    var file = files[fileId];
    var card = el('article', 'jsearch-hit');
    card.appendChild(makeHead(file));
    card.appendChild(el('p', 'jsearch-filename', '文件：' + file.filename));
    card.appendChild(el('p', 'jsearch-meta',
      hits.length === 1 ? 'PDF 第 ' + hits[0].page + ' 页有命中' : 'PDF 中有 ' + hits.length + ' 页命中'));

    var first = hits[0];
    var snippet = rawSnippet(first.pageRef.text, qRaw);
    if (!snippet) snippet = normalizedSnippet(first.pageRef._n, q, first.pos);
    if (snippet) card.appendChild(el('p', 'jsearch-snippet', snippet));

    var links = el('div', 'jsearch-pages');
    links.appendChild(el('span', 'jsearch-pages-label', '打开：'));
    hits.slice(0, PAGES_SHOWN).forEach(function (hit) {
      var a = el('a', 'jsearch-page-link', '第 ' + hit.page + ' 页');
      a.href = file.filename + '#page=' + hit.page;
      a.target = '_blank';
      a.rel = 'noopener';
      a.setAttribute('aria-label', '打开' + file.title + '第 ' + hit.page + ' 页');
      links.appendChild(a);
    });
    if (hits.length > PAGES_SHOWN) {
      links.appendChild(el('span', 'jsearch-pages-label', '等 ' + hits.length + ' 页'));
    }
    card.appendChild(links);
    return card;
  }

  function runSearch(qRaw, shouldScroll) {
    if (!ready) return;
    var raw = String(qRaw || '').trim();
    var q = normalizeText(raw);
    clearOutput();

    if (!q) return;
    if (q.length < 2) {
      summary.textContent = '请至少输入 2 个字。';
      return;
    }

    var recMatches = records.filter(function (r) { return r._n.indexOf(q) !== -1; });
    recMatches.sort(function (a, b) {
      var ar = a._n === q ? 0 : (a._n.indexOf(q) === 0 ? 1 : 2);
      var br = b._n === q ? 0 : (b._n.indexOf(q) === 0 ? 1 : 2);
      return ar - br || a.no - b.no;
    });

    var groups = new Map();
    var pageHits = 0;
    pages.forEach(function (p) {
      var pos = p._n.indexOf(q);
      if (pos === -1) return;
      pageHits += 1;
      var hits = groups.get(p.file);
      if (!hits) {
        hits = [];
        groups.set(p.file, hits);
      }
      hits.push({ page: p.page, pos: pos, pageRef: p });
    });

    if (!recMatches.length && !groups.size) {
      var empty = el('div', 'jsearch-empty');
      empty.textContent = '站内 ' + files.length + ' 份目录里没有查到“' + raw + '”。未命中不等于不是核心期刊：这里只收了历年目录和2023年版北大核心名录，现行收录还要到上面的官网实时库核对。';
      results.appendChild(empty);
      if (shouldScroll && output) output.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    var bits = [];
    if (recMatches.length) bits.push('北大核心名录里命中 ' + recMatches.length + ' 条');
    if (groups.size) bits.push('PDF 附件里命中 ' + pageHits + ' 页（' + groups.size + ' 份文件）');
    summary.textContent = '“' + raw + '”：' + bits.join('；') + '。';

    recMatches.slice(0, RECORD_LIMIT).forEach(function (rec) {
      results.appendChild(makeRecord(rec));
    });

    var groupEntries = Array.from(groups.entries());
    groupEntries.slice(0, FILE_LIMIT).forEach(function (entry) {
      results.appendChild(makePdfGroup(entry[0], entry[1], q, raw));
    });

    if (recMatches.length > RECORD_LIMIT || groupEntries.length > FILE_LIMIT) {
      var note = el('div', 'jsearch-empty');
      note.textContent = '匹配较多，这里只显示了前一部分。把刊名输得更完整一些，结果会更准。';
      results.appendChild(note);
    }

    if (shouldScroll && output) {
      var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      output.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function jumpToResults(value) {
    var q = String(value || '').trim();
    if (!q) {
      input.focus();
      return;
    }
    runSearch(q, false);
    var url = new URL(window.location.href);
    url.searchParams.set('q', q);
    url.hash = 'journal-search-output';
    window.history.replaceState(null, '', url.toString());
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    output.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!ready) return;
    jumpToResults(input.value);
  });

  input.addEventListener('input', function () {
    if (!ready) return;
    window.clearTimeout(timer);
    timer = window.setTimeout(function () {
      if (input.value.trim()) runSearch(input.value, false);
      else clearOutput();
    }, 180);
  });

  if (example) {
    example.addEventListener('click', function () {
      input.value = example.getAttribute('data-q') || example.textContent.trim();
      jumpToResults(input.value);
    });
  }

  button.disabled = true;
  input.placeholder = '正在载入目录索引…';
  status.textContent = '正在载入目录索引…';

  fetch('journal-index-data.json')
    .then(function (response) {
      if (!response.ok) throw new Error('HTTP ' + response.status);
      return response.json();
    })
    .then(function (data) {
      files = data.files || [];
      records = data.records || [];
      pages = data.pages || [];
      records.forEach(function (r) { r._n = normalizeText(r.name); });
      pages.forEach(function (p) { p._n = normalizeText(p.text); });
      ready = true;
      root.dataset.searchReady = 'true';
      button.disabled = false;
      input.placeholder = '例如：核电子学与探测技术';
      var xlsxCount = files.filter(function (f) { return f.kind === 'xlsx'; }).length;
      var pdfCount = files.filter(function (f) { return f.kind === 'pdf'; }).length;
      status.textContent = '已载入 ' + files.length + ' 份目录文件：' + xlsxCount + ' 份Excel、' + pdfCount + ' 份PDF。';

      var initial = new URLSearchParams(window.location.search).get('q');
      if (initial) {
        input.value = initial;
        runSearch(initial, false);
        if (window.location.hash === '#journal-search-output') {
          window.setTimeout(function () {
            var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            output.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
          }, 120);
        }
      }
    })
    .catch(function (error) {
      button.disabled = true;
      status.textContent = '站内检索数据没有载入成功。可以直接往下翻目录文件，或者刷新页面再试。';
      if (window.console && console.error) console.error(error);
    });
})();
