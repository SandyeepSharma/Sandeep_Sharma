/* Particle globe + dot-matrix "AI" renderer (canvas 2D, no libraries).
   Land mask: 240x120 equirectangular bitmap (1.5° cells), base64 bit-packed. */
(function () {
  'use strict';
  var MASK_B64 = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAX/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB//+f//3sYAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAP9/n/////gAAAaEAZYAAAeAAAAAAAAAAAAAAAAAGn98f////8AAAPwAAAAAAAAcAAAAAAAAAAAAAADgAAOgP/////AAADAAAAAAAAAMAAAAAAAAAAAAAAA9xhhAAH///+AAAAAAAAHgAAP/8AA/AAAAAAAAAAdAAAAAAB///8AAAAAAAAYAAD//oAAAAAAAAAAAAAe8x63IAB///IAAAAAAABgDA/////wAAAAAwAEAAAA/wMf/gAf//oAAAAAAAAgHT/////z/+AABAB//wPI/+sEn4Bv//wAAAA/8AAAHf////////+D8wH/////1Q3mF4AP/4AAAAB//xif7v////////////A////////+B/gf/gAAAAH/94///f///////////GH////////wP5Af4AH4AAPx+H///////////////AAf//////9Nh+AP4ADAAA/3////////////////+AD///////8COMAHwAAAAD/P////////////////4AB/7/////4APwAAgAAAAD/P//////////////wfAAA+AH////4APzAAAAAAAH/D////////////+RhgAAAFAB////8AH/gAAAAAIAOj////////////4AHgAAAQAAv////gX/gAAAAAMBmP////////////wAPgAACAAAX////+f/4AAAAAyAwf////////////AAPAAAAAAAD////+f/uAAAAB3D//////////////8AOAAAAAAAB/////f/8AAAABHn//////////////9AIAAAAAAAB//////8wAAAAAMf//////////////9AQAAAAAAAAf/////2HAAAAAB///////////////4AAAAAAAAAAf/////+AgAAAAD///////////////4AAAAAAAAAAf//////QAAAAAB///yf//////////wAAAAAAAAAAf/////yAAAAAAB/z/gP//////////jAAAAAAAAAAf/////gAAAAAA/wY/gD/////////8HAAAAAAAAAAf////+AAAAAAA/gGfnn/////////wAAAAAAAAAAAf////+AAAAAAA/AAZ//////////1gGAAAAAAAAAAP////8AAAAAAA/ACM//////////hwEAAAAAAAAAAH////4AAAAAAAMLgAX/////////4wcAAAAAAAAAAH////4AAAAAAAN/gDC/////////wz8AAAAAAAAAAB////gAAAAAAAf/gAA/////////wLgAAAAAAAAAAA////AAAAAAAA//8YB/////////4EAAAAAAAAAAAAX///AAAAAAAB///f//////////4AAAAAAAAAAAAAf/5hAAAAAAAB//////z///////4AAAAAAAAAAAAAb/gBAAAAAAAH////8/5///////wAAAAAAAAAAAAAF/gBgAAAAAAP////+/4P//////wAAAAAAAAAAAAAE/gAAAAAAAAP////+f8wH/////gAAAAAAAAAAAAAAfgAAAAAAAAf/////P/4D/////IAAAAAAAAAAAAAAPgAQAAAAAAf/////v/8D//f/wAAAAAAAAAAAAAAAPgwOAAAAAAf/////n/4A/8P+AAAAAAAAAAAAAAAAHxwAwAAAAAf/////n/wAfwP8wAAAAAAAAAAAAAAAB/gAAAAAAAf/////z/gAfgH+AMAAAAAAAAAAAAAAAT8AAAAAAAf/////z+AAfAB/AIAAAAAAAAAAAAAAAB+AAAAAAAf/////94AAOAB/gIAAAAAAAAAAAAAAAAMAAAAAAAf//////AAAOAA/gAAAAAAAAAAAAAAAAAEBQAAAAAf/////+MAAGABHgHAAAAAAAAAAAAAAAACDfgAAAAH//////8AAHAACAAAAAAAAAAAAAAAAAABP/wAAAAH//////4AAFAAgADAAAAAAAAAAAAAAAAAP/4AAAAD//////4AABgAQABAAAAAAAAAAAAAAAAAP//gAAAA+D////wAAAAGYBwAAAAAAAAAAAAAAAAAH//wAAAAAA////wAAAADYDgAAAAAAAAAAAAAAAAAP//wAAAAAAf///AAAAABoPgQAAAAAAAAAAAAAAAAf//4AAAAAA///+AAAAAA0/OAAAAAAAAAAAAAAAAA///+AAAAAA///8AAAAAAYfASgAAAAAAAAAAAAAAA////AAAAAA///4AAAAAA8fYCYAAAAAAAAAAAAAAA////8AAAAAf//4AAAAAAODEj/AAAAAAAAAAAAAAA/////AAAAAP//wAAAAAAGAAAPgAAAAAAAAAAAAAAf////gAAAAP//wAAAAAADAABPwAAAAAAAAAAAAAAf////gAAAAH//wAAAAAAAOiAPYAAAAAAAAAAAAAAP////AAAAAH//wAAAAAAAASAAOCAAAAAAAAAAAAAP///+AAAAAH//4AAAAAAAAAEAAAAAAAAAAAAAAAAH///+AAAAAH//4AAAAAAAAAHhAAAAAAAAAAAAAAAH///8AAAAAP//4IAAAAAAAAvjAAAAAAAAAAAAAAAD///8AAAAAP//4cAAAAAAAB/jgAAAAAAAAAAAAAAA///8AAAAAP//h4AAAAAAAH/7gAAAAAAAAAAAAAAAf//4AAAAAP//B4AAAAAAAH//wAAAAAAAAAAAAAAAf//4AAAAAH/+AwIAAAAAAf//4AAAAAAAAAAAAAAAf//4AAAAAH//BwAAAAAAB///8AIAAAAAAAAAAAAAf//AAAAAAD//BwAAAAAAD///+AAAAAAAAAAAAAAAf/8AAAAAAD/+BgAAAAAAD////AAAAAAAAAAAAAAAf/4AAAAAAD/8AAAAAAAAH////AAAAAAAAAAAAAAAf/8AAAAAAD/8AAAAAAAAD////AAAAAAAAAAAAAAA//4AAAAAAB/4AAAAAAAAB////AAAAAAAAAAAAAAA//wAAAAAAA/wAAAAAAAAB////AAAAAAAAAAAAAAA//gAAAAAAA/gAAAAAAAAB/h//AAAAAAAAAAAAAAA//AAAAAAAA/AAAAAAAAAB8Av+AAAAAAAAAAAAAAA/8AAAAAAAAAAAAAAAAAAAAAP8AAQAAAAAAAAAAAB/8AAAAAAAAAAAAAAAAAAAAAH8AAIAAAAAAAAAAAB/4AAAAAAAAAAAAAAAAAAAAADQAAOAAAAAAAAAAAB/gAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAB+AAAAAAAAAAAAAAAAAAAAAAA4AAIAAAAAAAAAAAB/AAAAAAAAAAAAAAAAAAAAAAAYAAwIAAAAAAAAAAB8AAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAD4AAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAD8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKAAAAAAAAAAAAPwAAA//eDn8AAAAAAAAAAAAAAAACAAAAAAAAAAAD//+B///////wAAAAAAAAAAAAAAA/AAAAAAAACADv//8f////////+AAAAAAAAAAAAAB/gAAAABQ///////8//////////8AAAAAAAAABAAAHwAAAAH///////////////////+AAAAAAAcUD////gAAAAP///////////////////wAAAAA////////+AAAAP////////////////////AAAAHB///////4AAAAP/////////////////////gAAAD///////8wIAHA//////////////////////gAAAAP///////4AA/gD////////////////////8AAAAA/////////+AAP//////////////////////AAAAP//////////H////////////////////////8A/wD/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////';
  var MW = 240, MH = 120;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var bytes = atob(MASK_B64);
  function isLand(lat, lon) {
    var r = Math.min(MH - 1, Math.max(0, Math.floor((90 - lat) / 180 * MH)));
    var c = Math.min(MW - 1, Math.max(0, Math.floor((lon + 180) / 360 * MW)));
    var i = r * MW + c;
    return (bytes.charCodeAt(i >> 3) >> (7 - (i & 7))) & 1;
  }

  // shared point cloud
  var POINTS = (function () {
    var pts = [], N = 34000, golden = Math.PI * (3 - Math.sqrt(5));
    for (var i = 0; i < N; i++) {
      var y = 1 - (i / (N - 1)) * 2, rad = Math.sqrt(1 - y * y), th = golden * i;
      var x = Math.cos(th) * rad, z = Math.sin(th) * rad;
      var lat = Math.asin(y) * 180 / Math.PI, lon = Math.atan2(z, x) * 180 / Math.PI;
      var land = isLand(lat, lon);
      if (land) pts.push([x, y, z, 1, 1]);
      else if (Math.random() < 0.09) pts.push([x, y, z, 0, 1]);
    }
    // fuzzy outer shell
    for (var k = 0; k < 2600; k++) {
      var u = Math.random() * 2 - 1, t = Math.random() * Math.PI * 2, s = Math.sqrt(1 - u * u);
      var rr = 1.04 + Math.pow(Math.random(), 2.2) * 0.22;
      pts.push([Math.cos(t) * s * rr, u * rr, Math.sin(t) * s * rr, 2, rr]);
    }
    return pts;
  })();

  var PRESETS = {
    hero:    { scale: 0.44, cy: 0.5, tilt: 0.30, speed: 0.0009, rot: 2.2 },
    big:     { scale: 0.40, cy: 0.5, tilt: 0.10, speed: 0.0011, rot: 1.0 },
    journey: { scale: 0.38, cy: 0.5, tilt: 0.40, speed: 0.0010, rot: 3.6 }
  };

  function Globe(canvas) {
    this.c = canvas; this.ctx = canvas.getContext('2d');
    this.p = PRESETS[canvas.dataset.globe] || PRESETS.big;
    this.rot = this.p.rot; this.visible = false; this.mx = 0; this.my = 0;
    this.resize = this.resize.bind(this); this.frame = this.frame.bind(this);
    window.addEventListener('resize', this.resize); this.resize();
    var self = this;
    new IntersectionObserver(function (e) {
      self.visible = e[0].isIntersecting;
      if (self.visible && !self.raf) self.raf = requestAnimationFrame(self.frame);
    }, { rootMargin: '100px' }).observe(canvas);
    canvas.parentElement.addEventListener('pointermove', function (ev) {
      var r = canvas.getBoundingClientRect();
      self.mx = ((ev.clientX - r.left) / r.width - 0.5); self.my = ((ev.clientY - r.top) / r.height - 0.5);
    });
    this.draw();
  }
  Globe.prototype.resize = function () {
    var dpr = Math.min(window.devicePixelRatio || 1, 2), r = this.c.getBoundingClientRect();
    this.c.width = Math.max(1, r.width * dpr); this.c.height = Math.max(1, r.height * dpr);
    this.dpr = dpr; this.draw();
  };
  Globe.prototype.frame = function () {
    this.raf = null;
    if (!this.visible) return;
    if (!reduce) this.rot += this.p.speed * 16;
    this.draw();
    if (!reduce) this.raf = requestAnimationFrame(this.frame);
  };
  Globe.prototype.draw = function () {
    var ctx = this.ctx, W = this.c.width, H = this.c.height, dpr = this.dpr;
    var R = Math.min(W, H) * this.p.scale * 1.0, cx = W / 2, cy = H * this.p.cy;
    ctx.clearRect(0, 0, W, H);
    // atmosphere glow
    var g = ctx.createRadialGradient(cx, cy, R * 0.6, cx, cy, R * 1.45);
    g.addColorStop(0, 'rgba(31,224,160,0.10)'); g.addColorStop(0.55, 'rgba(31,224,160,0.05)'); g.addColorStop(1, 'rgba(31,224,160,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.45, 0, Math.PI * 2); ctx.fill();

    var body = ctx.createRadialGradient(cx - R * 0.25, cy - R * 0.3, R * 0.1, cx, cy, R);
    body.addColorStop(0, 'rgba(18,90,64,0.35)'); body.addColorStop(0.7, 'rgba(8,40,30,0.35)'); body.addColorStop(1, 'rgba(31,224,160,0.18)');
    ctx.fillStyle = body; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();

    var a = this.rot + this.mx * 0.4, tl = this.p.tilt + this.my * 0.2;
    var ca = Math.cos(a), sa = Math.sin(a), ct = Math.cos(tl), st = Math.sin(tl);
    var sz = Math.max(1.3 * dpr, R / 230);
    for (var i = 0; i < POINTS.length; i++) {
      var P = POINTS[i];
      var x = P[0] * ca - P[2] * sa, z = P[0] * sa + P[2] * ca, y = P[1];
      var y2 = y * ct - z * st, z2 = y * st + z * ct;
      var type = P[3];
      if (type !== 2 && z2 < -0.05) continue;           // hide back face of sphere
      var persp = 1 + z2 * 0.12;
      var px = cx + x * R * persp, py = cy - y2 * R * persp;
      var alpha;
      if (type === 1) {
        var rim = 1 - Math.abs(z2);                        // brighter towards the limb
        alpha = 0.55 + 0.45 * Math.max(z2, 0) + rim * 0.4;
        ctx.fillStyle = 'rgba(' + (40 + rim * 80 | 0) + ',' + (225 + rim * 30 | 0) + ',' + (160 + rim * 40 | 0) + ',' + Math.min(alpha, 1) + ')';
        ctx.fillRect(px, py, sz * 1.35, sz * 1.35);
      } else if (type === 0) {
        ctx.fillStyle = 'rgba(31,224,160,' + (0.10 + 0.18 * Math.max(z2, 0)) + ')';
        ctx.fillRect(px, py, sz, sz);
      } else {
        var d = (P[4] - 1.04) / 0.22;
        alpha = (z2 > 0 ? 0.55 : 0.22) * (1 - d) + 0.04;
        ctx.fillStyle = 'rgba(120,255,200,' + alpha + ')';
        ctx.fillRect(px, py, sz * 0.9, sz * 0.9);
      }
    }
    // limb highlight
    ctx.strokeStyle = 'rgba(31,224,160,0.35)'; ctx.lineWidth = 2 * dpr;
    ctx.shadowColor = 'rgba(31,224,160,0.9)'; ctx.shadowBlur = 18 * dpr;
    ctx.beginPath(); ctx.arc(cx, cy, R * 1.002, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
    ctx.shadowBlur = 0;
  };

  /* ---------- dot-matrix "AI" ---------- */
  function DotMatrix(canvas) {
    this.c = canvas; this.ctx = canvas.getContext('2d'); this.t = 0; this.visible = false;
    this.mx = 0.5; this.my = 0.5;
    this.resize = this.resize.bind(this); this.frame = this.frame.bind(this);
    window.addEventListener('resize', this.resize); this.resize();
    var self = this;
    new IntersectionObserver(function (e) {
      self.visible = e[0].isIntersecting;
      if (self.visible && !self.raf) self.raf = requestAnimationFrame(self.frame);
    }).observe(canvas);
    canvas.parentElement.addEventListener('pointermove', function (ev) {
      var r = canvas.getBoundingClientRect();
      self.mx = (ev.clientX - r.left) / r.width; self.my = (ev.clientY - r.top) / r.height;
    });
  }
  DotMatrix.prototype.resize = function () {
    var dpr = Math.min(window.devicePixelRatio || 1, 2), r = this.c.getBoundingClientRect();
    this.c.width = Math.max(1, r.width * dpr); this.c.height = Math.max(1, r.height * dpr); this.dpr = dpr;
    var W = this.c.width, H = this.c.height, step = Math.max(6, Math.round(Math.min(W, H) / 70));
    var off = document.createElement('canvas'); off.width = W; off.height = H;
    var o = off.getContext('2d');
    // shape: a head-like circle with a big "AI" cut in
    o.fillStyle = '#fff'; o.beginPath(); o.arc(W / 2, H / 2, Math.min(W, H) * 0.42, 0, Math.PI * 2); o.fill();
    o.globalCompositeOperation = 'destination-out';
    o.font = '700 ' + (Math.min(W, H) * 0.42 | 0) + 'px "Instrument Sans", system-ui, sans-serif';
    o.textAlign = 'center'; o.textBaseline = 'middle'; o.fillText('AI', W / 2, H / 2 + Math.min(W, H) * 0.02);
    var o2 = document.createElement('canvas'); o2.width = W; o2.height = H;
    var t2 = o2.getContext('2d'); t2.font = o.font; t2.textAlign = 'center'; t2.textBaseline = 'middle'; t2.fillStyle = '#fff';
    t2.fillText('AI', W / 2, H / 2 + Math.min(W, H) * 0.02);
    var A = o.getImageData(0, 0, W, H).data, B = t2.getImageData(0, 0, W, H).data;
    this.dots = [];
    for (var y = step / 2; y < H; y += step) for (var x = step / 2; x < W; x += step) {
      var idx = ((y | 0) * W + (x | 0)) * 4;
      if (B[idx + 3] > 128) this.dots.push([x, y, 1]);
      else if (A[idx + 3] > 128) this.dots.push([x, y, 0]);
    }
    this.step = step; this.draw();
  };
  DotMatrix.prototype.frame = function () {
    this.raf = null; if (!this.visible) return;
    if (!reduce) this.t += 0.02;
    this.draw(); if (!reduce) this.raf = requestAnimationFrame(this.frame);
  };
  DotMatrix.prototype.draw = function () {
    var ctx = this.ctx, W = this.c.width, H = this.c.height, t = this.t, s = this.step;
    ctx.clearRect(0, 0, W, H);
    var mx = this.mx * W, my = this.my * H;
    for (var i = 0; i < this.dots.length; i++) {
      var d = this.dots[i], x = d[0], y = d[1];
      var wave = 0.5 + 0.5 * Math.sin(x * 0.012 + y * 0.008 - t * 2);
      var dist = Math.hypot(x - mx, y - my) / (W * 0.35);
      var near = Math.max(0, 1 - dist);
      var a, r;
      if (d[2]) { a = 0.55 + 0.45 * wave; r = s * (0.22 + 0.1 * wave + 0.1 * near); ctx.fillStyle = 'rgba(70,255,190,' + a + ')'; }
      else { a = 0.10 + 0.22 * wave + 0.25 * near; r = s * (0.16 + 0.08 * near); ctx.fillStyle = 'rgba(31,224,160,' + a + ')'; }
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    }
  };

  function init() {
    document.querySelectorAll('canvas.globe').forEach(function (c) { new Globe(c); });
    var dm = document.querySelector('canvas.dotmatrix');
    if (dm) {
      var start = function () { new DotMatrix(dm); };
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(start); else start();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
