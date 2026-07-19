/* ============================================================
   Quant Path - in-page tutor chat widget (frontend)

   - Floating launcher + panel injected into the page.
   - Grounds every question on the lesson currently open (RAG-lite):
     it reads the rendered lesson title + body from the DOM.
   - Streams the answer from the Cloudflare Worker (SSE) and renders
     KaTeX math in replies.
   - Bilingual: follows the site's EN/VI toggle (QP._internal.state.lang).

   SETUP: after you deploy the Worker, put its URL below (or define
   window.QP_CHAT_ENDPOINT before this script loads).
   ============================================================ */
(function () {
  "use strict";

  // ---- endpoint -------------------------------------------------
  // Tutor endpoint on the machine that runs Team Em (subscription-backed,
  // no API credits). Replace with your tunnel hostname, e.g.
  //   https://quant.nicada.tokyo/quant/chat
  var ENDPOINT = window.QP_CHAT_ENDPOINT ||
    "https://quant.nicada.tokyo/quant/chat";
  var AUTH_URL = ENDPOINT.replace(/\/quant\/chat$/, "/quant/auth");

  // The tutor is gated by a passphrase (= QUANT_TUTOR_TOKEN on the server).
  // The learner enters it once; it is kept in localStorage on this device only.
  var TOKEN_KEY = "qpc.token";
  function getToken() { try { return localStorage.getItem(TOKEN_KEY) || ""; } catch (e) { return ""; } }
  function setToken(v) { try { localStorage.setItem(TOKEN_KEY, v); } catch (e) {} }
  function clearToken() { try { localStorage.removeItem(TOKEN_KEY); } catch (e) {} }

  // ---- i18n for the widget chrome -------------------------------
  var UI = {
    en: {
      launch: "Ask the tutor", title: "Quant tutor", sub: "SONNET · GROUNDED",
      scopeLesson: "Grounded on: ", scopeGeneral: "General course Q&A",
      intro: "Ask about anything in the course - a definition, a derivation, the intuition behind a formula. I'll stay close to the lesson you're reading.",
      s1: "Explain this lesson simply", s2: "Why does this formula work?", s3: "Give me a worked example",
      placeholder: "Ask a question…", send: "Send",
      err: "Could not reach the tutor. Is the host machine on? Check the endpoint / passphrase.",
      needSetup: "Chatbot endpoint not set. Set the tutor host URL in assets/chat.js.",
      unlockLede: "Enter the tutor passphrase to start (stored on this device only).",
      unlockPh: "Passphrase", unlockBtn: "Unlock", lock: "Forget passphrase",
      unlockChecking: "Checking…", unlockOk: "Unlocked ✓",
      unlockWrong: "Wrong passphrase - try again.", unlockNet: "Can't reach the tutor. Is the host on?",
      foot: "Educational only · not investment advice"
    },
    vi: {
      launch: "Hỏi gia sư", title: "Gia sư Quant", sub: "SONNET · BÁM BÀI",
      scopeLesson: "Bám theo bài: ", scopeGeneral: "Hỏi đáp chung về khoá học",
      intro: "Hỏi bất cứ điều gì trong khoá học - một định nghĩa, một phép chứng minh, hay trực giác đằng sau công thức. Em sẽ bám sát bài bạn đang đọc.",
      s1: "Giải thích bài này đơn giản", s2: "Vì sao công thức này đúng?", s3: "Cho một ví dụ có lời giải",
      placeholder: "Đặt câu hỏi…", send: "Gửi",
      err: "Không kết nối được gia sư. Máy chủ có đang bật không? Kiểm tra endpoint / mật khẩu.",
      needSetup: "Chưa đặt endpoint chatbot. Điền URL host gia sư vào assets/chat.js.",
      unlockLede: "Nhập mật khẩu gia sư để bắt đầu (chỉ lưu trên thiết bị này).",
      unlockPh: "Mật khẩu", unlockBtn: "Mở khoá", lock: "Quên mật khẩu",
      unlockChecking: "Đang kiểm tra…", unlockOk: "Đã mở khoá ✓",
      unlockWrong: "Sai mật khẩu - thử lại.", unlockNet: "Không kết nối được gia sư. Máy chủ có bật không?",
      foot: "Chỉ để học tập · không phải lời khuyên đầu tư"
    }
  };
  function lang() {
    try { return (window.QP && QP._internal && QP._internal.state && QP._internal.state.lang) === "vi" ? "vi" : "en"; }
    catch (e) { return "en"; }
  }
  function tt(k) { var l = lang(); return (UI[l] && UI[l][k]) || UI.en[k] || k; }

  // ---- grounding: read the currently-open lesson from the DOM ---
  function currentContext() {
    var hash = location.hash || "#/";
    // Lesson route: #/l/<mod>/<lesson>
    if (hash.indexOf("#/l/") === 0) {
      var title = document.querySelector(".lesson-h1");
      var eyebrow = document.querySelector(".lesson-article .eyebrow");
      var bodyEl = document.getElementById("lesson-body");
      var label = (title ? title.textContent.trim() : "");
      var text = "";
      if (eyebrow) text += eyebrow.textContent.trim() + "\n";
      if (title) text += "Lesson: " + label + "\n\n";
      if (bodyEl) text += (bodyEl.innerText || bodyEl.textContent || "").trim();
      return { label: label, text: text.slice(0, 8000) };
    }
    if (hash.indexOf("#/m/") === 0) {
      var mh = document.querySelector(".module-h1");
      return { label: mh ? mh.textContent.trim() : "", text: mh ? ("Module: " + mh.textContent.trim()) : "" };
    }
    if (hash.indexOf("#/lab") === 0) return { label: "Practice Lab", text: "The learner is in the interactive Practice Lab (price-path simulation, efficient frontier, option pricing)." };
    return { label: "", text: "" };
  }

  // ---- tiny, safe text -> HTML (escape, then light markdown) ----
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function format(raw) {
    var safe = esc(raw);
    // inline code
    safe = safe.replace(/`([^`]+)`/g, function (_, c) { return "<code>" + c + "</code>"; });
    // bold
    safe = safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    // split into paragraphs / bullet lists on blank lines
    var blocks = safe.split(/\n{2,}/).map(function (b) {
      var lines = b.split("\n");
      var bullets = lines.every(function (l) { return /^\s*[-*]\s+/.test(l) || l.trim() === ""; }) && /[-*]\s+/.test(b);
      if (bullets) {
        var items = lines.filter(function (l) { return l.trim(); })
          .map(function (l) { return "<li>" + l.replace(/^\s*[-*]\s+/, "") + "</li>"; }).join("");
        return "<ul>" + items + "</ul>";
      }
      return "<p>" + b.replace(/\n/g, "<br>") + "</p>";
    });
    return blocks.join("");
  }
  function renderMath(el) {
    if (window.renderMathInElement) {
      try {
        window.renderMathInElement(el, {
          delimiters: [
            { left: "\\[", right: "\\]", display: true },
            { left: "\\(", right: "\\)", display: false }
          ],
          throwOnError: false, strict: "ignore"
        });
      } catch (e) {}
    }
  }

  // ---- state ----------------------------------------------------
  // Conversation history, persisted to localStorage so it survives reload /
  // reopening the site (same device), like the learning progress does.
  var HIST_KEY = "qpc.history";
  var MAX_STORED = 40; // messages kept on disk
  function loadHistory() { try { var a = JSON.parse(localStorage.getItem(HIST_KEY)); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function saveHistory() { try { localStorage.setItem(HIST_KEY, JSON.stringify(history.slice(-MAX_STORED))); } catch (e) {} }
  function clearHistory() { history = []; try { localStorage.removeItem(HIST_KEY); } catch (e) {} }
  var history = loadHistory();   // [{role, content}]
  var busy = false;
  var els = {};

  // ---- build DOM ------------------------------------------------
  function iconChat() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.9 8.9 0 0 1-4-.9L3 21l1.9-5.5A8.9 8.9 0 0 1 4 11.5 8.38 8.38 0 0 1 12.5 3 8.38 8.38 0 0 1 21 11.5z"/></svg>'; }
  function iconSend() { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4 20-7z"/></svg>'; }

  function build() {
    var launch = document.createElement("button");
    launch.className = "qpc-launch";
    launch.type = "button";
    launch.innerHTML = iconChat() + "<span class='qpc-launch-txt'></span>";
    launch.addEventListener("click", open);

    var panel = document.createElement("div");
    panel.className = "qpc-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Quant tutor");
    panel.innerHTML =
      "<div class='qpc-head'>" +
        "<span class='qpc-mark'>" + iconChat() + "</span>" +
        "<span class='qpc-title'><strong class='qpc-h-title'></strong><small class='qpc-h-sub'></small></span>" +
        "<span class='qpc-head-actions'>" +
          "<button class='qpc-icon-btn qpc-clear' type='button' title='Reset' aria-label='Reset'>⟲</button>" +
          "<button class='qpc-icon-btn qpc-close' type='button' title='Close' aria-label='Close'>✕</button>" +
        "</span>" +
      "</div>" +
      "<div class='qpc-scope'></div>" +
      "<div class='qpc-log'></div>" +
      "<form class='qpc-form'>" +
        "<textarea class='qpc-input' rows='1'></textarea>" +
        "<button class='qpc-send' type='submit' aria-label='Send'>" + iconSend() + "</button>" +
      "</form>" +
      "<div class='qpc-foot'></div>";

    document.body.appendChild(launch);
    document.body.appendChild(panel);

    els.launch = launch; els.panel = panel;
    els.log = panel.querySelector(".qpc-log");
    els.scope = panel.querySelector(".qpc-scope");
    els.form = panel.querySelector(".qpc-form");
    els.input = panel.querySelector(".qpc-input");
    els.send = panel.querySelector(".qpc-send");

    panel.querySelector(".qpc-close").addEventListener("click", close);
    panel.querySelector(".qpc-clear").addEventListener("click", function () { clearHistory(); renderLog(); });
    els.form.addEventListener("submit", onSubmit);
    els.input.addEventListener("input", autogrow);
    els.input.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); onSubmit(e); }
    });
    // Re-label when language / route changes.
    window.addEventListener("hashchange", function () { if (panel.classList.contains("is-open")) { syncScope(); if (!history.length) renderLog(); } });

    applyLabels();
  }

  function autogrow() { els.input.style.height = "auto"; els.input.style.height = Math.min(els.input.scrollHeight, 128) + "px"; }

  function applyLabels() {
    els.launch.querySelector(".qpc-launch-txt").textContent = tt("launch");
    els.panel.querySelector(".qpc-h-title").textContent = tt("title");
    els.panel.querySelector(".qpc-h-sub").textContent = tt("sub");
    els.panel.querySelector(".qpc-foot").textContent = tt("foot");
    els.input.setAttribute("placeholder", tt("placeholder"));
  }
  function syncScope() {
    var ctx = currentContext();
    if (ctx.label) els.scope.innerHTML = tt("scopeLesson") + "<b>" + esc(ctx.label) + "</b>";
    else els.scope.textContent = tt("scopeGeneral");
  }

  function open() {
    applyLabels(); syncScope();
    renderLog();
    els.panel.classList.add("is-open");
    els.launch.classList.add("is-hidden");
    setTimeout(function () { els.input.focus(); }, 50);
  }
  function close() { els.panel.classList.remove("is-open"); els.launch.classList.remove("is-hidden"); }

  // ---- render conversation --------------------------------------
  function bubble(role, htmlOrText, isHtml) {
    var wrap = document.createElement("div");
    wrap.className = "qpc-msg " + (role === "user" ? "user" : "bot");
    var b = document.createElement("div");
    b.className = "qpc-bubble";
    if (isHtml) b.innerHTML = htmlOrText; else b.textContent = htmlOrText;
    wrap.appendChild(b);
    els.log.appendChild(wrap);
    return b;
  }
  function scrollDown() { els.log.scrollTop = els.log.scrollHeight; }

  function renderLog() {
    els.log.innerHTML = "";
    if (!getToken()) { renderUnlock(); return; }
    if (!history.length) {
      var intro = document.createElement("div");
      intro.className = "qpc-intro";
      intro.innerHTML = "<p>" + esc(tt("intro")) + "</p>";
      var chips = document.createElement("div");
      chips.className = "qpc-suggest";
      ["s1", "s2", "s3"].forEach(function (k) {
        var c = document.createElement("button");
        c.className = "qpc-chip"; c.type = "button"; c.textContent = tt(k);
        c.addEventListener("click", function () { els.input.value = tt(k); autogrow(); onSubmit(); });
        chips.appendChild(c);
      });
      intro.appendChild(chips);
      els.log.appendChild(intro);
      return;
    }
    history.forEach(function (m) {
      if (m.role === "user") bubble("user", m.content, false);
      else { var b = bubble("bot", format(m.content), true); renderMath(b); }
    });
    scrollDown();
  }

  function renderUnlock() {
    var box = document.createElement("div");
    box.className = "qpc-intro";
    box.innerHTML = "<p>" + esc(tt("unlockLede")) + "</p>";
    var row = document.createElement("div");
    row.className = "qpc-suggest qpc-unlock-row";
    var inp = document.createElement("input");
    inp.type = "password"; inp.className = "qpc-input"; inp.setAttribute("placeholder", tt("unlockPh"));
    inp.style.maxHeight = "none";
    var btn = document.createElement("button");
    btn.className = "qpc-chip"; btn.type = "button"; btn.textContent = tt("unlockBtn");
    var msg = document.createElement("div");
    msg.className = "qpc-unlock-msg"; msg.setAttribute("aria-live", "polite");

    var checking = false;
    function setState(cls, text) {
      inp.classList.remove("is-wrong", "is-ok");
      if (cls) inp.classList.add(cls);
      msg.className = "qpc-unlock-msg" + (cls === "is-wrong" ? " bad" : cls === "is-ok" ? " good" : "");
      msg.textContent = text || "";
    }
    function submit() {
      var v = inp.value.trim();
      if (!v || checking) return;
      checking = true;
      btn.disabled = true; inp.disabled = true;
      setState("", tt("unlockChecking"));
      fetch(AUTH_URL, {
        method: "POST",
        headers: { "content-type": "application/json", "Authorization": "Bearer " + v }
      }).then(function (res) {
        if (res.ok) {
          setState("is-ok", tt("unlockOk"));
          setToken(v);
          setTimeout(function () { renderLog(); setTimeout(function () { els.input.focus(); }, 30); }, 350);
        } else if (res.status === 401) {
          checking = false; btn.disabled = false; inp.disabled = false;
          setState("is-wrong", tt("unlockWrong"));
          inp.value = ""; inp.focus();
        } else {
          throw new Error("status " + res.status);
        }
      }).catch(function () {
        checking = false; btn.disabled = false; inp.disabled = false;
        setState("is-wrong", tt("unlockNet"));
        inp.focus();
      });
    }
    btn.addEventListener("click", submit);
    inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); submit(); } });
    inp.addEventListener("input", function () { if (inp.classList.contains("is-wrong")) setState("", ""); });
    row.appendChild(inp); row.appendChild(btn);
    box.appendChild(row); box.appendChild(msg);
    els.log.appendChild(box);
    setTimeout(function () { inp.focus(); }, 30);
  }

  // ---- send + stream --------------------------------------------
  function onSubmit(e) {
    if (e && e.preventDefault) e.preventDefault();
    if (busy) return;
    var text = els.input.value.trim();
    if (!text) return;

    if (ENDPOINT.indexOf("YOUR-TUTOR-HOST") !== -1) {
      renderLog();
      var warn = bubble("bot", tt("needSetup"), false);
      warn.classList.add("qpc-err");
      return;
    }
    if (!getToken()) { renderLog(); return; }

    history.push({ role: "user", content: text }); saveHistory();
    els.input.value = ""; autogrow();
    renderLog();

    // user bubble already rendered by renderLog; now add typing + stream target
    var botWrap = document.createElement("div");
    botWrap.className = "qpc-msg bot";
    var botBubble = document.createElement("div");
    botBubble.className = "qpc-bubble";
    botBubble.innerHTML = "<span class='qpc-typing'><i></i><i></i><i></i></span>";
    botWrap.appendChild(botBubble);
    els.log.appendChild(botWrap);
    scrollDown();

    busy = true; els.send.disabled = true;
    stream(botBubble);
  }

  function stream(botBubble) {
    var ctx = currentContext();
    var acc = "";
    var payload = {
      lang: lang(),
      lessonContext: ctx.text,
      messages: history.slice(-12)
    };

    fetch(ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json", "Authorization": "Bearer " + getToken() },
      body: JSON.stringify(payload)
    }).then(function (res) {
      if (res.status === 401) {  // wrong/expired passphrase -> forget + re-prompt
        clearToken(); busy = false; els.send.disabled = false;
        history.pop(); saveHistory(); renderLog();
        throw new Error("unauthorized");
      }
      if (!res.ok || !res.body) throw new Error("bad response " + res.status);
      var reader = res.body.getReader();
      var decoder = new TextDecoder();
      var buf = "", curEvent = "";

      function pump() {
        return reader.read().then(function (r) {
          if (r.done) return finish();
          buf += decoder.decode(r.value, { stream: true });
          var lines = buf.split("\n");
          buf = lines.pop(); // keep incomplete line
          lines.forEach(function (line) {
            line = line.replace(/\r$/, "");
            if (line.indexOf("event:") === 0) { curEvent = line.slice(6).trim(); return; }
            if (line.indexOf("data:") !== 0) return;
            var data = line.slice(5).trim();
            if (!data) return;
            var payloadVal;
            try { payloadVal = JSON.parse(data); } catch (e) { return; }
            if (curEvent === "text" && typeof payloadVal === "string") {
              acc += payloadVal;
              botBubble.innerHTML = format(acc);
              scrollDown();
            } else if (curEvent === "error") {
              acc = acc || "";
              botBubble.textContent = tt("err"); botBubble.classList.add("qpc-err");
            }
          });
          return pump();
        });
      }
      function finish() {
        if (!acc) { botBubble.textContent = tt("err"); botBubble.classList.add("qpc-err"); }
        else { botBubble.innerHTML = format(acc); renderMath(botBubble); history.push({ role: "assistant", content: acc }); saveHistory(); }
        busy = false; els.send.disabled = false; scrollDown();
      }
      return pump();
    }).catch(function () {
      if (busy) { botBubble.textContent = tt("err"); botBubble.classList.add("qpc-err"); }
      busy = false; els.send.disabled = false; scrollDown();
    });
  }

  // ---- boot -----------------------------------------------------
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
