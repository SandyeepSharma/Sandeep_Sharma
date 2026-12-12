(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function onVisible(el, cb, opts) {
    if (!el) return;
    if (reduce || !('IntersectionObserver' in window)) { cb(); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); cb(); } });
    }, opts || { threshold: 0.3 });
    io.observe(el);
  }

  /* ---------- scroll reveal ---------- */
  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (reduce || !('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var sib = e.target.parentElement ? Array.prototype.indexOf.call(e.target.parentElement.children, e.target) : 0;
        e.target.style.transitionDelay = Math.min(sib, 6) * 70 + 'ms';
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- active link in pill nav ---------- */
  function initNav() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.pillnav a'));
    var map = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
    function update() {
      var y = window.scrollY + window.innerHeight * 0.35, idx = -1;
      map.forEach(function (s, i) { if (s && s.offsetTop <= y) idx = i; });
      links.forEach(function (a, i) { a.classList.toggle('is-active', i === idx); });
    }
    window.addEventListener('scroll', update, { passive: true }); update();
  }

  /* ---------- counters ---------- */
  function initCounters() {
    document.querySelectorAll('[data-count]').forEach(function (el) {
      var target = +el.dataset.count;
      onVisible(el, function () {
        if (reduce) { el.textContent = target; return; }
        var t0 = performance.now(), dur = 1600;
        (function tick(now) {
          var p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * e);
          if (p < 1) requestAnimationFrame(tick);
        })(t0);
      }, { threshold: 0.6 });
    });
  }

  /* ---------- hero agent log ---------- */
  function initConsole() {
    var log = document.getElementById('console-log');
    if (!log) return;
    var lines = [
      ['›', 'Parsing OpenAPI spec: 14 endpoints found', ''],
      ['›', 'Generating MCP server (Python)', ''],
      ['›', 'Launching server and calling every tool', ''],
      ['!', 'get_invoice: 422, missing auth header', 'warn'],
      ['›', 'Repair loop: patching request builder', ''],
      ['✓', 'All 14 tools verified. Ready to deploy', 'ok']
    ];
    lines.forEach(function (l) {
      var li = document.createElement('li');
      li.innerHTML = '<span class="' + l[2] + '">' + l[0] + '</span> ' + l[1];
      log.appendChild(li);
    });
    var items = log.querySelectorAll('li');
    onVisible(log, function () {
      items.forEach(function (li, i) { setTimeout(function () { li.classList.add('in'); }, reduce ? 0 : 500 + i * 650); });
    });
  }

  /* ---------- scripted chat ---------- */
  function initChat() {
    var box = document.getElementById('chat');
    if (!box) return;
    var script = [
      ['user', 'What do you build?'],
      ['ai', 'AI agents and GenAI systems that run in production: RAG over enterprise documents, MCP servers that give LLMs safe tools, and the MLOps around them.'],
      ['user', 'How do you make agents reliable?'],
      ['ai', 'I let them verify their own work. They run the code they write, test every tool, and repair failures in a loop before anything ships.'],
      ['user', 'And outside work?'],
      ['ai', 'Cricket and table tennis, plus reading about whatever new agent framework came out this week. 🏏🏓']
    ];
    onVisible(box, function () {
      var i = 0;
      function next() {
        if (i >= script.length) return;
        var m = script[i++], el = document.createElement('div');
        el.className = 'msg msg--' + m[0];
        box.appendChild(el);
        requestAnimationFrame(function () { el.classList.add('in'); });
        if (m[0] === 'user' || reduce) { el.textContent = m[1]; setTimeout(next, reduce ? 0 : 700); return; }
        var j = 0, cur = document.createElement('span'); cur.className = 'cursor';
        (function type() {
          el.textContent = m[1].slice(0, j); el.appendChild(cur);
          if (j++ < m[1].length) setTimeout(type, 14);
          else { cur.remove(); setTimeout(next, 900); }
        })();
      }
      next();
    }, { threshold: 0.4 });
  }

  /* ---------- journey stepper fill ---------- */
  function initStepper() {
    var list = document.querySelector('.timeline'), bar = document.querySelector('.timeline__spine');
    if (!list || !bar) return;
    function update() {
      var r = list.getBoundingClientRect(), vh = window.innerHeight;
      var p = (vh * 0.65 - r.top) / r.height;
      bar.style.setProperty('--fill', Math.max(4, Math.min(100, p * 100)) + '%');
    }
    if (reduce) { bar.style.setProperty('--fill', '100%'); return; }
    window.addEventListener('scroll', update, { passive: true }); update();
  }

  /* ---------- skill group toggles ---------- */
  function initSwitches() {
    document.querySelectorAll('.group .switch').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var on = btn.getAttribute('aria-pressed') !== 'true';
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.closest('.group').classList.toggle('is-on', on);
      });
    });
  }

  function init() {
    var y = document.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
    initReveal(); initNav(); initCounters(); initConsole(); initChat(); initStepper(); initSwitches();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
