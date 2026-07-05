/* ============================================================
   Quant Path - Practice Lab
   Vanilla-JS interactive simulators (compute the real math live):
   1) Monte-Carlo price paths (geometric Brownian motion)
   2) Two-asset portfolio optimizer + efficient frontier
   3) Black-Scholes option pricer with live Greeks + payoff chart
   Exposes window.QP_LAB.render(container, ctx)
   ctx = { state, t, loc, h, renderMath }
   ============================================================ */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- math helpers ---------- */
  var SQRT2PI_INV = 0.3989422804014327;
  function normPdf(x) { return SQRT2PI_INV * Math.exp(-x * x / 2); }
  // Standard normal CDF, Abramowitz & Stegun 26.2.17 (|error| < 7.5e-8)
  function normCdf(x) {
    var t = 1 / (1 + 0.2316419 * Math.abs(x));
    var d = SQRT2PI_INV * Math.exp(-x * x / 2);
    var p = d * t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
    return x >= 0 ? 1 - p : p;
  }
  // Box-Muller standard normal
  var spare = null;
  function randn() {
    if (spare !== null) { var s = spare; spare = null; return s; }
    var u = 0, v = 0;
    while (u === 0) u = Math.random();
    while (v === 0) v = Math.random();
    var mag = Math.sqrt(-2 * Math.log(u));
    spare = mag * Math.sin(2 * Math.PI * v);
    return mag * Math.cos(2 * Math.PI * v);
  }
  function fmt(x, d) { d = d == null ? 2 : d; if (!isFinite(x)) return "-"; return (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d); }
  function pct(x, d) { return fmt(x * 100, d == null ? 1 : d) + "%"; }

  /* ---------- css var lookup ---------- */
  function cssv(name, fallback) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(name);
    return (v && v.trim()) || fallback;
  }

  window.QP_LAB = {
    render: function (container, ctx) {
      var lang = ctx.state.lang;
      var h = ctx.h;
      function L(en, vi) { return lang === "vi" ? vi : en; }

      container.innerHTML = "";
      container.appendChild(h("div", { class: "wrap section lab-head" }, [
        h("p", { class: "eyebrow accent" }, L("Practice Lab", "Phòng thực hành")),
        h("h1", { class: "section-h" }, L("Put the theory to work", "Đưa lý thuyết vào thực hành")),
        h("p", { class: "section-lede" }, L(
          "Reading is not enough. Simulate thousands of price paths, trace an efficient frontier from two assets, and price an option while its Greeks update as you drag. Nothing here is a recording - every number is computed live in your browser.",
          "Chỉ đọc là chưa đủ. Mô phỏng hàng nghìn quỹ đạo giá, vẽ biên hiệu quả từ hai tài sản, và định giá quyền chọn trong khi các Greeks cập nhật theo từng thao tác. Không có gì ở đây là quay sẵn - mọi con số đều được tính trực tiếp trên trình duyệt."
        ))
      ]));

      var grid = h("div", { class: "wrap lab-grid" });
      container.appendChild(grid);
      grid.appendChild(buildGBM(h, L));
      grid.appendChild(buildPortfolio(h, L));
      grid.appendChild(buildBlackScholes(h, L));

      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    }
  };

  /* ---------- generic control builders ---------- */
  function slider(h, opts) {
    // opts: {label, min, max, step, value, fmt, onInput}
    var valEl = document.createElement("span");
    valEl.className = "ctrl-val";
    function show(v) { valEl.textContent = opts.fmt ? opts.fmt(v) : String(v); }
    show(opts.value);
    var input = h("input", {
      type: "range", min: opts.min, max: opts.max, step: opts.step, value: opts.value,
      oninput: function () { var v = parseFloat(input.value); show(v); opts.onInput(v); }
    });
    return { el: h("div", { class: "ctrl" }, [h("label", {}, opts.label), valEl, input]), input: input, set: function (v) { input.value = v; show(v); } };
  }

  /* ---------- canvas chart helper ---------- */
  function setupCanvas(canvas, aspect) {
    var rect = canvas.getBoundingClientRect();
    var w = Math.max(260, rect.width || 420);
    var hh = Math.round(w * (aspect || 0.62));
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr; canvas.height = hh * dpr;
    canvas.style.height = hh + "px";
    var c = canvas.getContext("2d");
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, w, hh);
    return { c: c, w: w, h: hh };
  }
  function axes(c, w, hh, pad, xr, yr, xlabel, ylabel) {
    var col = cssv("--text-faint", "#888"), grid = cssv("--border", "rgba(128,128,128,0.2)");
    c.strokeStyle = grid; c.lineWidth = 1; c.fillStyle = col;
    c.font = "10px ui-monospace, monospace";
    var x0 = pad.l, x1 = w - pad.r, y0 = hh - pad.b, y1 = pad.t;
    // gridlines + ticks (5 each)
    c.textAlign = "center"; c.textBaseline = "top";
    for (var i = 0; i <= 4; i++) {
      var gx = x0 + (x1 - x0) * i / 4;
      c.globalAlpha = 0.5; c.beginPath(); c.moveTo(gx, y1); c.lineTo(gx, y0); c.stroke(); c.globalAlpha = 1;
      var xv = xr[0] + (xr[1] - xr[0]) * i / 4;
      c.fillText(xr[2] ? xr[2](xv) : fmt(xv, 1), gx, y0 + 5);
    }
    c.textAlign = "right"; c.textBaseline = "middle";
    for (var j = 0; j <= 4; j++) {
      var gy = y0 + (y1 - y0) * j / 4;
      c.globalAlpha = 0.5; c.beginPath(); c.moveTo(x0, gy); c.lineTo(x1, gy); c.stroke(); c.globalAlpha = 1;
      var yv = yr[0] + (yr[1] - yr[0]) * j / 4;
      c.fillText(yr[2] ? yr[2](yv) : fmt(yv, 1), x0 - 5, gy);
    }
    return {
      x0: x0, x1: x1, y0: y0, y1: y1,
      px: function (x) { return x0 + (x - xr[0]) / (xr[1] - xr[0]) * (x1 - x0); },
      py: function (y) { return y0 + (y - yr[0]) / (yr[1] - yr[0]) * (y1 - y0); }
    };
  }

  /* ============================================================
     1) Monte-Carlo price paths (geometric Brownian motion)
        S_{t+dt} = S_t * exp((mu - sigma^2/2)dt + sigma*sqrt(dt)*Z)
     ============================================================ */
  function buildGBM(h, L) {
    var params = { S0: 100, mu: 0.08, sigma: 0.20, T: 1, N: 40 };
    var STEPS = 120;
    var canvas = h("canvas", { class: "lab-chart", "aria-label": L("Simulated price paths", "Các quỹ đạo giá mô phỏng") });
    var statEl = h("div", { class: "stat-grid" });
    var caption = h("p", { class: "chart-caption" });
    var lastPaths = null;

    function simulate() {
      var S0 = params.S0, mu = params.mu, sig = params.sigma, T = params.T, N = Math.round(params.N);
      var dt = T / STEPS, drift = (mu - sig * sig / 2) * dt, vol = sig * Math.sqrt(dt);
      var paths = [], terminals = [];
      for (var p = 0; p < N; p++) {
        var s = S0, arr = [s];
        for (var i = 0; i < STEPS; i++) { s = s * Math.exp(drift + vol * randn()); arr.push(s); }
        paths.push(arr); terminals.push(s);
      }
      lastPaths = paths;
      draw(paths);
      stats(terminals);
    }

    function draw(paths) {
      var dim = setupCanvas(canvas, 0.6); var c = dim.c;
      var lo = Infinity, hi = -Infinity;
      for (var p = 0; p < paths.length; p++) for (var i = 0; i < paths[p].length; i++) { var v = paths[p][i]; if (v < lo) lo = v; if (v > hi) hi = v; }
      lo = Math.min(lo, params.S0); hi = Math.max(hi, params.S0);
      var padv = (hi - lo) * 0.06 || 1; lo -= padv; hi += padv;
      var A = axes(c, dim.w, dim.h, { l: 44, r: 12, t: 12, b: 20 },
        [0, params.T, function (v) { return fmt(v, 2) + "y"; }], [lo, hi, function (v) { return fmt(v, 0); }]);
      // baseline at S0
      var accent = cssv("--violet", "#2DD4BF"), up = cssv("--good", "#34D399"), dn = cssv("--bad", "#F87171");
      c.strokeStyle = cssv("--text-faint", "#888"); c.globalAlpha = 0.6; c.setLineDash([4, 4]);
      c.beginPath(); c.moveTo(A.x0, A.py(params.S0)); c.lineTo(A.x1, A.py(params.S0)); c.stroke();
      c.setLineDash([]); c.globalAlpha = 1;
      // paths (green if ended up, red if down), thin + translucent
      c.lineWidth = 1;
      for (var q = 0; q < paths.length; q++) {
        var arr = paths[q];
        c.strokeStyle = arr[arr.length - 1] >= params.S0 ? up : dn;
        c.globalAlpha = Math.max(0.12, 0.7 / Math.sqrt(paths.length));
        c.beginPath();
        for (var k = 0; k < arr.length; k++) {
          var x = A.px(params.T * k / STEPS), y = A.py(arr[k]);
          if (k === 0) c.moveTo(x, y); else c.lineTo(x, y);
        }
        c.stroke();
      }
      c.globalAlpha = 1;
    }

    function stats(term) {
      var n = term.length, S0 = params.S0;
      var mean = term.reduce(function (a, b) { return a + b; }, 0) / n;
      var variance = term.reduce(function (a, b) { return a + (b - mean) * (b - mean); }, 0) / Math.max(1, n - 1);
      var sd = Math.sqrt(variance);
      var above = term.filter(function (x) { return x >= S0; }).length / n;
      var mn = Math.min.apply(null, term), mx = Math.max.apply(null, term);
      // theoretical expected value E[S_T] = S0 e^{mu T}
      var theo = S0 * Math.exp(params.mu * params.T);
      statEl.innerHTML = "";
      function cell(k, v, cls) { return h("div", { class: "stat-cell" }, [h("span", { class: "k" }, k), h("span", { class: "v" + (cls ? " " + cls : "") }, v)]); }
      statEl.appendChild(cell(L("Mean S_T", "Trung bình S_T"), fmt(mean, 1)));
      statEl.appendChild(cell(L("Theory S₀e^{μT}", "Lý thuyết S₀e^{μT}"), fmt(theo, 1)));
      statEl.appendChild(cell(L("Std dev", "Độ lệch chuẩn"), fmt(sd, 1)));
      statEl.appendChild(cell(L("% ended up", "% kết thúc tăng"), pct(above, 0), above >= 0.5 ? "pos" : "neg"));
      statEl.appendChild(cell(L("Min / Max", "Nhỏ / Lớn nhất"), fmt(mn, 0) + " / " + fmt(mx, 0)));
      caption.textContent = L(
        n + " paths · " + STEPS + " steps · horizon " + fmt(params.T, 2) + "y. Dashed line = starting price.",
        n + " quỹ đạo · " + STEPS + " bước · kỳ hạn " + fmt(params.T, 2) + " năm. Đường gạch = giá ban đầu."
      );
    }

    var controls = h("div", { class: "ctrl-grid" }, [
      slider(h, { label: L("Start price S₀", "Giá đầu S₀"), min: 10, max: 500, step: 5, value: params.S0, fmt: function (v) { return fmt(v, 0); }, onInput: function (v) { params.S0 = v; simulate(); } }).el,
      slider(h, { label: L("Drift μ (per year)", "Độ trôi μ (mỗi năm)"), min: -0.30, max: 0.40, step: 0.01, value: params.mu, fmt: function (v) { return pct(v, 0); }, onInput: function (v) { params.mu = v; simulate(); } }).el,
      slider(h, { label: L("Volatility σ (per year)", "Biến động σ (mỗi năm)"), min: 0.05, max: 0.80, step: 0.01, value: params.sigma, fmt: function (v) { return pct(v, 0); }, onInput: function (v) { params.sigma = v; simulate(); } }).el,
      slider(h, { label: L("Horizon T (years)", "Kỳ hạn T (năm)"), min: 0.25, max: 5, step: 0.25, value: params.T, fmt: function (v) { return fmt(v, 2); }, onInput: function (v) { params.T = v; simulate(); } }).el,
      slider(h, { label: L("Paths", "Số quỹ đạo"), min: 5, max: 200, step: 5, value: params.N, fmt: function (v) { return fmt(v, 0); }, onInput: function (v) { params.N = v; simulate(); } }).el
    ]);
    var reroll = h("div", { class: "lab-btns" }, [
      h("button", { class: "gate-btn primary", type: "button", onclick: simulate }, L("Re-simulate", "Mô phỏng lại"))
    ]);

    var panel = h("section", { class: "lab-panel" }, [
      h("h2", {}, L("1 · Monte-Carlo price paths", "1 · Mô phỏng giá Monte-Carlo")),
      h("p", { class: "panel-sub" }, L(
        "The workhorse model of a stock price is geometric Brownian motion: each step multiplies the price by exp((μ − σ²/2)dt + σ√dt · Z), with Z a standard normal draw. Raise the drift and paths tilt upward; raise volatility and they fan out. Notice the mean terminal price tracks the theoretical S₀·e^{μT}.",
        "Mô hình chủ lực cho giá cổ phiếu là chuyển động Brown hình học: mỗi bước nhân giá với exp((μ − σ²/2)dt + σ√dt · Z), với Z là một số ngẫu nhiên chuẩn. Tăng độ trôi thì các quỹ đạo nghiêng lên; tăng biến động thì chúng xoè rộng. Chú ý giá cuối trung bình bám sát lý thuyết S₀·e^{μT}."
      )),
      h("div", { class: "lab-two" }, [
        h("div", {}, [controls, reroll, statEl]),
        h("div", { class: "lab-chart-wrap" }, [canvas, caption])
      ])
    ]);
    setTimeout(simulate, 0);
    return panel;
  }

  /* ============================================================
     2) Two-asset portfolio optimizer + efficient frontier
     ============================================================ */
  function buildPortfolio(h, L) {
    var p = { m1: 0.06, m2: 0.12, s1: 0.10, s2: 0.22, rho: 0.20, rf: 0.02, w: 0.50 };
    var canvas = h("canvas", { class: "lab-chart", "aria-label": L("Efficient frontier", "Biên hiệu quả") });
    var statEl = h("div", { class: "stat-grid" });
    var legend = h("div", { class: "legend" });

    function portRet(w) { return w * p.m1 + (1 - w) * p.m2; }
    function portVar(w) { return w * w * p.s1 * p.s1 + (1 - w) * (1 - w) * p.s2 * p.s2 + 2 * w * (1 - w) * p.rho * p.s1 * p.s2; }
    function portVol(w) { return Math.sqrt(Math.max(0, portVar(w))); }
    // minimum-variance weight (closed form)
    function minVarW() {
      var cov = p.rho * p.s1 * p.s2;
      var denom = p.s1 * p.s1 + p.s2 * p.s2 - 2 * cov;
      if (Math.abs(denom) < 1e-9) return 0.5;
      return (p.s2 * p.s2 - cov) / denom;
    }
    // tangency (max Sharpe) weight vs risk-free rf
    function tangencyW() {
      var cov = p.rho * p.s1 * p.s2, e1 = p.m1 - p.rf, e2 = p.m2 - p.rf;
      var num = e1 * p.s2 * p.s2 - e2 * cov;
      var den = e1 * p.s2 * p.s2 + e2 * p.s1 * p.s1 - (e1 + e2) * cov;
      if (Math.abs(den) < 1e-9) return 0.5;
      return num / den;
    }

    function draw() {
      var dim = setupCanvas(canvas, 0.72); var c = dim.c;
      // sample the frontier over w in [-0.5, 1.5]
      var ws = [], vols = [], rets = [];
      for (var i = 0; i <= 120; i++) { var w = -0.5 + 2 * i / 120; ws.push(w); vols.push(portVol(w)); rets.push(portRet(w)); }
      var vmax = Math.max.apply(null, vols) * 1.1 + 0.001;
      var rmin = Math.min(p.rf, Math.min.apply(null, rets)) - 0.01;
      var rmax = Math.max.apply(null, rets) + 0.01;
      var A = axes(c, dim.w, dim.h, { l: 46, r: 14, t: 12, b: 22 },
        [0, vmax, function (v) { return pct(v, 0); }], [rmin, rmax, function (v) { return pct(v, 0); }]);
      var accent = cssv("--violet", "#2DD4BF"), gold = cssv("--gold-bright", "#F5A623"), sky = cssv("--sky", "#38BDF8"), soft = cssv("--text-soft", "#888");

      // frontier curve
      c.strokeStyle = accent; c.lineWidth = 2; c.beginPath();
      for (var k = 0; k < ws.length; k++) { var x = A.px(vols[k]), y = A.py(rets[k]); if (k === 0) c.moveTo(x, y); else c.lineTo(x, y); }
      c.stroke();

      // two individual assets
      c.fillStyle = soft;
      point(c, A.px(p.s1), A.py(p.m1), soft, "A");
      point(c, A.px(p.s2), A.py(p.m2), soft, "B");

      // min-variance portfolio
      var mw = minVarW();
      point(c, A.px(portVol(mw)), A.py(portRet(mw)), gold, "");
      // tangency portfolio + capital market line
      var tw = tangencyW(), tvol = portVol(tw), tret = portRet(tw);
      c.strokeStyle = sky; c.lineWidth = 1.4; c.setLineDash([5, 4]);
      c.beginPath(); c.moveTo(A.px(0), A.py(p.rf));
      var ext = tvol > 0 ? (vmax / tvol) : 1;
      c.lineTo(A.px(vmax), A.py(p.rf + (tret - p.rf) * ext)); c.stroke(); c.setLineDash([]);
      point(c, A.px(tvol), A.py(tret), sky, "");
      // risk-free point
      point(c, A.px(0), A.py(p.rf), soft, "rf");

      // current weight point
      point(c, A.px(portVol(p.w)), A.py(portRet(p.w)), cssv("--bad", "#F87171"), "");

      legend.innerHTML = "";
      function lg(color, text) { var s = h("span", {}, [h("span", { class: "sw", style: "background:" + color }), text]); legend.appendChild(s); }
      lg(accent, L("Frontier", "Biên"));
      lg(gold, L("Min-variance", "Phương sai nhỏ nhất"));
      lg(sky, L("Tangency + CML", "Tiếp tuyến + CML"));
      lg(cssv("--bad", "#F87171"), L("Your mix", "Danh mục của bạn"));
    }

    function point(c, x, y, color, label) {
      c.fillStyle = color; c.beginPath(); c.arc(x, y, 4.5, 0, 6.2832); c.fill();
      if (label) { c.fillStyle = cssv("--text-soft", "#888"); c.font = "10px ui-monospace, monospace"; c.textAlign = "left"; c.textBaseline = "bottom"; c.fillText(label, x + 6, y - 3); }
    }

    function update() {
      draw();
      var w = p.w, ret = portRet(w), vol = portVol(w);
      var sharpe = vol > 0 ? (ret - p.rf) / vol : 0;
      var mw = minVarW(), tw = tangencyW();
      var tsharpe = portVol(tw) > 0 ? (portRet(tw) - p.rf) / portVol(tw) : 0;
      statEl.innerHTML = "";
      function cell(k, v, cls) { return h("div", { class: "stat-cell" }, [h("span", { class: "k" }, k), h("span", { class: "v" + (cls ? " " + cls : "") }, v)]); }
      statEl.appendChild(cell(L("Weights A / B", "Tỷ trọng A / B"), pct(w, 0) + " / " + pct(1 - w, 0)));
      statEl.appendChild(cell(L("Exp. return", "Lợi suất kỳ vọng"), pct(ret, 1), ret >= 0 ? "pos" : "neg"));
      statEl.appendChild(cell(L("Volatility", "Biến động"), pct(vol, 1)));
      statEl.appendChild(cell(L("Sharpe", "Sharpe"), fmt(sharpe, 2), sharpe >= 0 ? "pos" : "neg"));
      statEl.appendChild(cell(L("Min-var w", "w phương sai nhỏ nhất"), pct(mw, 0)));
      statEl.appendChild(cell(L("Best Sharpe (tangency)", "Sharpe tốt nhất"), fmt(tsharpe, 2), "pos"));
    }

    var wSlider = slider(h, { label: L("Weight in asset A", "Tỷ trọng tài sản A"), min: -0.5, max: 1.5, step: 0.02, value: p.w, fmt: function (v) { return pct(v, 0); }, onInput: function (v) { p.w = v; update(); } });
    var controls = h("div", { class: "ctrl-grid" }, [
      slider(h, { label: L("Return A μ₁", "Lợi suất A μ₁"), min: -0.05, max: 0.25, step: 0.005, value: p.m1, fmt: function (v) { return pct(v, 1); }, onInput: function (v) { p.m1 = v; update(); } }).el,
      slider(h, { label: L("Return B μ₂", "Lợi suất B μ₂"), min: -0.05, max: 0.25, step: 0.005, value: p.m2, fmt: function (v) { return pct(v, 1); }, onInput: function (v) { p.m2 = v; update(); } }).el,
      slider(h, { label: L("Vol A σ₁", "Biến động A σ₁"), min: 0.02, max: 0.50, step: 0.01, value: p.s1, fmt: function (v) { return pct(v, 0); }, onInput: function (v) { p.s1 = v; update(); } }).el,
      slider(h, { label: L("Vol B σ₂", "Biến động B σ₂"), min: 0.02, max: 0.50, step: 0.01, value: p.s2, fmt: function (v) { return pct(v, 0); }, onInput: function (v) { p.s2 = v; update(); } }).el,
      slider(h, { label: L("Correlation ρ", "Tương quan ρ"), min: -0.95, max: 0.95, step: 0.05, value: p.rho, fmt: function (v) { return fmt(v, 2); }, onInput: function (v) { p.rho = v; update(); } }).el,
      slider(h, { label: L("Risk-free rate", "Lãi suất phi rủi ro"), min: 0, max: 0.08, step: 0.005, value: p.rf, fmt: function (v) { return pct(v, 1); }, onInput: function (v) { p.rf = v; update(); } }).el,
      wSlider.el
    ]);

    var panel = h("section", { class: "lab-panel" }, [
      h("h2", {}, L("2 · Portfolio frontier", "2 · Biên danh mục")),
      h("p", { class: "panel-sub" }, L(
        "Two risky assets, A and B. Every mix traces a point in risk–return space; sweeping the weight draws the frontier. Diversification bends it leftward - and the lower the correlation ρ, the more it bows. The gold dot is the minimum-variance mix; the blue dot is the tangency portfolio that, combined with the risk-free asset, gives the steepest possible Sharpe ratio (the Capital Market Line).",
        "Hai tài sản rủi ro, A và B. Mỗi cách pha trộn cho một điểm trong không gian rủi ro–lợi suất; quét tỷ trọng sẽ vẽ ra biên. Đa dạng hoá bẻ cong biên sang trái - tương quan ρ càng thấp, biên càng cong. Chấm vàng là danh mục phương sai nhỏ nhất; chấm xanh là danh mục tiếp tuyến, khi kết hợp với tài sản phi rủi ro cho tỷ số Sharpe dốc nhất (Đường Thị trường Vốn - CML)."
      )),
      h("div", { class: "lab-two" }, [
        h("div", {}, [controls, statEl]),
        h("div", { class: "lab-chart-wrap" }, [canvas, legend])
      ])
    ]);
    setTimeout(update, 0);
    return panel;
  }

  /* ============================================================
     3) Black-Scholes option pricer + Greeks + payoff chart
     ============================================================ */
  function buildBlackScholes(h, L) {
    var p = { S: 100, K: 100, r: 0.03, sig: 0.20, T: 1 };
    var canvas = h("canvas", { class: "lab-chart", "aria-label": L("Option payoff and value", "Lãi/lỗ và giá trị quyền chọn") });
    var priceEl = h("div", { class: "price-row" });
    var greeksEl = h("div", { class: "greeks-grid" });
    var note = h("p", { class: "note-line" });
    var legend = h("div", { class: "legend" });

    function bs() {
      var S = p.S, K = p.K, r = p.r, sig = p.sig, T = p.T;
      var sqrtT = Math.sqrt(T);
      var d1 = (Math.log(S / K) + (r + sig * sig / 2) * T) / (sig * sqrtT);
      var d2 = d1 - sig * sqrtT;
      var Nd1 = normCdf(d1), Nd2 = normCdf(d2), nd1 = normPdf(d1);
      var disc = Math.exp(-r * T);
      var call = S * Nd1 - K * disc * Nd2;
      var put = K * disc * normCdf(-d2) - S * normCdf(-d1);
      return {
        d1: d1, d2: d2, call: call, put: put,
        deltaC: Nd1, deltaP: Nd1 - 1,
        gamma: nd1 / (S * sig * sqrtT),
        vega: S * nd1 * sqrtT,                       // per 1.00 change in vol
        thetaC: (-(S * nd1 * sig) / (2 * sqrtT) - r * K * disc * Nd2),   // per year
        thetaP: (-(S * nd1 * sig) / (2 * sqrtT) + r * K * disc * normCdf(-d2)),
        rhoC: K * T * disc * Nd2,
        rhoP: -K * T * disc * normCdf(-d2)
      };
    }

    function draw(g) {
      var dim = setupCanvas(canvas, 0.6); var c = dim.c;
      var K = p.K;
      var lo = Math.max(1, K * 0.4), hi = K * 1.6;
      // value curve range
      var vals = [], pays = [];
      for (var i = 0; i <= 100; i++) {
        var S = lo + (hi - lo) * i / 100;
        var sqrtT = Math.sqrt(p.T);
        var d1 = (Math.log(S / K) + (p.r + p.sig * p.sig / 2) * p.T) / (p.sig * sqrtT);
        var d2 = d1 - p.sig * sqrtT;
        vals.push(S * normCdf(d1) - K * Math.exp(-p.r * p.T) * normCdf(d2));
        pays.push(Math.max(0, S - K));
      }
      var ymax = Math.max(Math.max.apply(null, vals), Math.max.apply(null, pays)) * 1.1 + 1;
      var A = axes(c, dim.w, dim.h, { l: 40, r: 12, t: 12, b: 20 },
        [lo, hi, function (v) { return fmt(v, 0); }], [0, ymax, function (v) { return fmt(v, 0); }]);
      var accent = cssv("--violet", "#2DD4BF"), soft = cssv("--text-faint", "#888"), gold = cssv("--gold-bright", "#F5A623");
      // strike line
      c.strokeStyle = soft; c.globalAlpha = 0.5; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(A.px(K), A.y0); c.lineTo(A.px(K), A.y1); c.stroke(); c.setLineDash([]); c.globalAlpha = 1;
      // payoff at expiry (dashed)
      c.strokeStyle = soft; c.lineWidth = 1.5; c.setLineDash([6, 4]); c.beginPath();
      for (var k = 0; k < pays.length; k++) { var x = A.px(lo + (hi - lo) * k / 100), y = A.py(pays[k]); if (k === 0) c.moveTo(x, y); else c.lineTo(x, y); } c.stroke(); c.setLineDash([]);
      // value today (solid)
      c.strokeStyle = accent; c.lineWidth = 2.2; c.beginPath();
      for (var j = 0; j < vals.length; j++) { var x2 = A.px(lo + (hi - lo) * j / 100), y2 = A.py(vals[j]); if (j === 0) c.moveTo(x2, y2); else c.lineTo(x2, y2); } c.stroke();
      // current spot marker
      if (p.S >= lo && p.S <= hi) {
        c.fillStyle = gold; c.beginPath(); c.arc(A.px(p.S), A.py(Math.max(0, g.call)), 4.5, 0, 6.2832); c.fill();
      }
      legend.innerHTML = "";
      function lg(color, dash, text) { legend.appendChild(h("span", {}, [h("span", { class: "sw", style: "background:" + color + (dash ? ";opacity:.6" : "") }), text])); }
      lg(accent, false, L("Value today (call)", "Giá trị hôm nay (call)"));
      lg(soft, true, L("Payoff at expiry", "Lãi/lỗ khi đáo hạn"));
      lg(gold, false, L("Current spot", "Giá hiện tại"));
    }

    function update() {
      var g = bs();
      draw(g);
      priceEl.innerHTML = "";
      function pill(k, v) { return h("div", { class: "price-pill" }, [h("div", { class: "pk" }, k), h("div", { class: "pv" }, v)]); }
      priceEl.appendChild(pill(L("Call price", "Giá Call"), fmt(g.call, 2)));
      priceEl.appendChild(pill(L("Put price", "Giá Put"), fmt(g.put, 2)));
      greeksEl.innerHTML = "";
      function gk(name, v) { return h("div", { class: "greek-cell" }, [h("span", { class: "gk" }, name), h("span", { class: "gv" }, v)]); }
      greeksEl.appendChild(gk("Δ call", fmt(g.deltaC, 3)));
      greeksEl.appendChild(gk("Δ put", fmt(g.deltaP, 3)));
      greeksEl.appendChild(gk("Γ gamma", fmt(g.gamma, 4)));
      greeksEl.appendChild(gk("ν vega/1%", fmt(g.vega / 100, 3)));
      greeksEl.appendChild(gk("Θ call/day", fmt(g.thetaC / 365, 3)));
      greeksEl.appendChild(gk("ρ call/1%", fmt(g.rhoC / 100, 3)));
      note.textContent = L(
        "Put-call parity check: C − P = " + fmt(g.call - g.put, 2) + "  vs  S − K·e^{−rT} = " + fmt(p.S - p.K * Math.exp(-p.r * p.T), 2) + " (they match).",
        "Kiểm tra chẵn lẻ call-put: C − P = " + fmt(g.call - g.put, 2) + "  so với  S − K·e^{−rT} = " + fmt(p.S - p.K * Math.exp(-p.r * p.T), 2) + " (khớp nhau)."
      );
    }

    var controls = h("div", { class: "ctrl-grid" }, [
      slider(h, { label: L("Spot S", "Giá hiện tại S"), min: 20, max: 200, step: 1, value: p.S, fmt: function (v) { return fmt(v, 0); }, onInput: function (v) { p.S = v; update(); } }).el,
      slider(h, { label: L("Strike K", "Giá thực hiện K"), min: 20, max: 200, step: 1, value: p.K, fmt: function (v) { return fmt(v, 0); }, onInput: function (v) { p.K = v; update(); } }).el,
      slider(h, { label: L("Rate r", "Lãi suất r"), min: 0, max: 0.12, step: 0.005, value: p.r, fmt: function (v) { return pct(v, 1); }, onInput: function (v) { p.r = v; update(); } }).el,
      slider(h, { label: L("Volatility σ", "Biến động σ"), min: 0.05, max: 0.80, step: 0.01, value: p.sig, fmt: function (v) { return pct(v, 0); }, onInput: function (v) { p.sig = v; update(); } }).el,
      slider(h, { label: L("Maturity T (years)", "Kỳ hạn T (năm)"), min: 0.05, max: 3, step: 0.05, value: p.T, fmt: function (v) { return fmt(v, 2); }, onInput: function (v) { p.T = v; update(); } }).el
    ]);

    var panel = h("section", { class: "lab-panel" }, [
      h("h2", {}, L("3 · Black-Scholes option pricer", "3 · Định giá quyền chọn Black-Scholes")),
      h("p", { class: "panel-sub" }, L(
        "Price a European call and put with the Black-Scholes-Merton formula, and watch the Greeks - the sensitivities that a trader hedges - move as you drag. The solid curve is the option's value today; the dashed kink is its payoff at expiry. The gap between them is time value, largest near the strike and melting away as maturity shortens.",
        "Định giá một quyền chọn mua (call) và bán (put) kiểu châu Âu bằng công thức Black-Scholes-Merton, và quan sát các Greeks - độ nhạy mà nhà giao dịch dùng để phòng hộ - dịch chuyển theo thao tác. Đường liền là giá trị quyền chọn hôm nay; đường gấp khúc gạch đứt là lãi/lỗ khi đáo hạn. Khoảng cách giữa chúng là giá trị thời gian, lớn nhất quanh giá thực hiện và tan dần khi kỳ hạn ngắn lại."
      )),
      h("div", { class: "lab-two" }, [
        h("div", {}, [controls, priceEl, greeksEl, note]),
        h("div", { class: "lab-chart-wrap" }, [canvas, legend])
      ])
    ]);
    setTimeout(update, 0);
    return panel;
  }
})();
