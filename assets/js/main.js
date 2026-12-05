(function () {
  "use strict";
  var SITE = window.SITE, I18N = window.I18N;
  var LANGS = ["en", "fr"];
  var state = { lang: "en", filter: "all" };

  function get(obj, path) {
    return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, obj);
  }
  function t(path) { return get(I18N[state.lang], path); }
  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else if (k === "class") n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function clear(node) { while (node.firstChild) node.removeChild(node.firstChild); }
  function safe(fn) { try { return fn(); } catch (e) { return null; } }

  /* ---------- language detection ---------- */
  function initialLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (LANGS.indexOf(q) > -1) return q;
    var saved = safe(function () { return localStorage.getItem("lang"); });
    if (LANGS.indexOf(saved) > -1) return saved;
    return (navigator.language || "en").toLowerCase().indexOf("fr") === 0 ? "fr" : "en";
  }

  /* ---------- static text ---------- */
  function applyStatic() {
    document.querySelectorAll("[data-i18n]").forEach(function (n) {
      var v = t(n.getAttribute("data-i18n"));
      if (typeof v === "string") n.textContent = v;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (n) {
      var parts = n.getAttribute("data-i18n-attr").split(":");
      var v = t(parts[1]);
      if (typeof v === "string") n.setAttribute(parts[0], v);
    });
    document.documentElement.lang = state.lang;
    document.title = t("meta.title");
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute("content", t("meta.description"));
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === state.lang));
    });
    var cv = document.getElementById("heroCv");
    cv.setAttribute("href", SITE.cv[state.lang]);
  }

  /* ---------- hero board ---------- */
  function renderBoard() {
    var ul = document.getElementById("boardRows");
    clear(ul);
    t("board.rows").forEach(function (r, i) {
      var li = el("li", { class: "board-row", style: "--i:" + i }, [
        el("span", { class: "c-site" }, [el("span", { class: "dot", "aria-hidden": "true" }), el("span", { text: r.site })]),
        el("span", { class: "c-client", text: r.client }),
        el("span", { class: "c-system", text: r.system }),
        el("span", { class: "sr-only", text: t("board.status") })
      ]);
      ul.appendChild(li);
    });
    // one orchestrated moment: rows switch from amber to green in sequence
    ul.classList.remove("live");
    void ul.offsetWidth;
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) ul.classList.add("live", "instant");
    else setTimeout(function () { ul.classList.add("live"); }, 150);
  }

  /* ---------- about ---------- */
  function renderAbout() {
    var dl = document.getElementById("facts");
    clear(dl);
    t("about.facts").forEach(function (f) {
      dl.appendChild(el("div", {}, [el("dt", { text: f[0] }), el("dd", { text: f[1] })]));
    });
    document.getElementById("portraitImg").alt = t("about.photoAlt");
  }
  function initPortrait() {
    var img = document.getElementById("portraitImg");
    var fig = document.getElementById("portrait");
    img.addEventListener("error", function () { fig.classList.add("no-photo"); });
    img.src = SITE.photo;
    if (img.complete && img.naturalWidth === 0) fig.classList.add("no-photo");
  }

  /* ---------- strengths, ai, diagram ---------- */
  function renderRows(id, items) {
    var dl = document.getElementById(id);
    clear(dl);
    items.forEach(function (g) {
      dl.appendChild(el("div", {}, [el("dt", { text: g[0] }), el("dd", {}, [el("p", { text: g[1] })])]));
    });
  }
  function renderAi() {
    renderRows("strengthList", t("strengths.items"));
    renderRows("aiList", t("ai.items"));
    var ol = document.getElementById("aiSteps");
    clear(ol);
    t("ai.steps").forEach(function (s) {
      ol.appendChild(el("li", {}, [el("strong", { text: s[0] }), el("span", { text: s[1] })]));
    });
  }
  function renderFlow() {
    var d = t("diagram"), f = document.getElementById("flow");
    clear(f);
    function box(k, cls) {
      return el("div", { class: "node " + (cls || ""), style: "grid-area:" + k }, [el("strong", { text: d[k][0] }), el("span", { text: d[k][1] })]);
    }
    function link(area, label, h, v) {
      return el("div", { class: "link", style: "grid-area:" + area, "data-h": h, "data-v": v, "aria-hidden": "true" }, [el("span", { text: label })]);
    }
    var grid = el("div", { class: "flow-grid" }, [
      box("floor"), link("l1", "", "\u2192", "\u2193"),
      box("mes", "core"), link("l2", d.api, "\u2192", "\u2193"), box("erp"),
      link("l3", d.sync, "\u2195", "\u2195"),
      box("portal"), link("l4", "", "\u2194", "\u2195"), box("lims", "core"), link("l5", "", "\u2192", "\u2193"), box("out")
    ]);
    f.appendChild(el("figcaption", { id: "flowTitle" }, [el("strong", { text: d.title }), el("span", { text: d.caption })]));
    f.appendChild(grid);
  }

  /* ---------- results ---------- */
  function renderResults() {
    var ul = document.getElementById("results-list");
    clear(ul);
    t("results.items").forEach(function (it) {
      ul.appendChild(el("li", {}, [el("strong", { text: it[0] }), el("span", { text: it[1] })]));
    });
  }

  /* ---------- projects ---------- */
  function renderFilters() {
    var box = document.getElementById("filters");
    clear(box);
    box.setAttribute("aria-label", t("work.title"));
    var labels = t("work.filters");
    Object.keys(labels).forEach(function (key) {
      var b = el("button", { type: "button", class: "chip", "data-filter": key, "aria-pressed": String(state.filter === key), text: labels[key] });
      b.addEventListener("click", function () { state.filter = key; renderFilters(); renderProjects(); });
      box.appendChild(b);
    });
  }
  function renderProjects() {
    var box = document.getElementById("projects");
    var open = {};
    box.querySelectorAll("details[open]").forEach(function (d) { open[d.getAttribute("data-id")] = true; });
    clear(box);
    t("work.projects").forEach(function (p) {
      if (state.filter !== "all" && p.tags.indexOf(state.filter) === -1) return;
      var meta = [p.client, p.period].filter(Boolean).join(", ");
      var ul = el("ul", {}, p.points.map(function (x) { return el("li", { text: x }); }));
      var tags = el("p", { class: "tags" }, p.tags.map(function (k) { return el("span", { text: t("work.filters." + k) }); }));
      var d = el("details", { class: "project", "data-id": p.id }, [
        el("summary", {}, [
          el("span", { class: "p-main" }, [
            el("span", { class: "p-title", text: p.title }),
            el("span", { class: "p-sum", text: p.summary })
          ]),
          el("span", { class: "p-meta", text: meta }),
          el("span", { class: "p-toggle", "aria-hidden": "true" })
        ]),
        el("div", { class: "p-body" }, [ul, tags])
      ]);
      if (open[p.id]) d.setAttribute("open", "");
      box.appendChild(d);
    });
  }

  /* ---------- experience ---------- */
  function renderExperience() {
    var ol = document.getElementById("timeline");
    clear(ol);
    t("experience.roles").forEach(function (r) {
      ol.appendChild(el("li", {}, [
        el("p", { class: "t-period", text: r.period }),
        el("h3", { text: r.title }),
        el("p", { class: "t-co", text: r.company }),
        el("ul", {}, r.points.map(function (x) { return el("li", { text: x }); }))
      ]));
    });
  }

  /* ---------- skills ---------- */
  function renderSkills() {
    var dl = document.getElementById("skillList");
    clear(dl);
    t("skills.groups").forEach(function (g) {
      var items = g[1].split(/,\s*/).map(function (s) { return el("li", { text: s }); });
      dl.appendChild(el("div", {}, [el("dt", { text: g[0] }), el("dd", {}, [el("ul", {}, items)])]));
    });
  }

  /* ---------- education etc ---------- */
  function renderMore() {
    var box = document.getElementById("moreList");
    clear(box);
    ["education", "certs", "community"].forEach(function (k) {
      var blk = t("more." + k);
      box.appendChild(el("div", {}, [
        el("h3", { text: blk.title }),
        el("ul", {}, blk.items.map(function (i) {
          return el("li", {}, [el("strong", { text: i[0] }), el("span", { text: i[1] })]);
        }))
      ]));
    });
  }

  /* ---------- personal ---------- */
  function renderPersonal() {
    var ul = document.getElementById("personalList");
    clear(ul);
    t("personal.items").forEach(function (i) {
      var card = el("li", { class: "pcard", tabindex: "0", "aria-expanded": "false" }, [
        el("strong", { text: i[0] }),
        el("span", { class: "pcard-sign", "aria-hidden": "true" }),
        el("span", { class: "pcard-desc", text: i[1] })
      ]);
      function toggle() {
        var o = card.classList.toggle("open");
        card.setAttribute("aria-expanded", String(o));
      }
      card.addEventListener("click", toggle);
      card.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
      ul.appendChild(card);
    });
  }

  /* ---------- contact ---------- */
  var SVG = "http://www.w3.org/2000/svg";
  var ICONS = {
    mail: '<rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m3.5 7 8.5 6 8.5-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    whatsapp: '<path fill="currentColor" d="M12.04 2a9.93 9.93 0 0 0-8.5 15.1L2 22l5.05-1.5A9.93 9.93 0 1 0 12.04 2zm0 1.8a8.13 8.13 0 1 1-4.3 15.04l-.3-.19-3 .88.9-2.92-.2-.31A8.13 8.13 0 0 1 12.04 3.8zM8.94 7.7c-.2 0-.5.07-.76.35-.26.28-1 1-.1 2.5.93 1.6 2.5 3.1 4.3 3.9 1.9.8 2.3.65 2.7.6.4-.05 1.3-.55 1.5-1.07.2-.52.2-.97.15-1.07-.07-.1-.25-.17-.52-.3l-1.5-.7c-.2-.1-.4-.1-.55.1l-.7.9c-.1.15-.27.17-.5.06-.25-.12-1-.37-1.9-1.17-.7-.62-1.17-1.4-1.3-1.62-.14-.24 0-.37.1-.5l.4-.46c.1-.12.13-.2.2-.34.07-.14.04-.26-.02-.37l-.7-1.7c-.17-.4-.34-.35-.5-.36z"/>',
    linkedin: '<path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM10 9.5h3.8v1.6h.06c.53-1 1.84-2.06 3.8-2.06 4.06 0 4.8 2.67 4.8 6.14V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4z"/>',
    github: '<path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/>'
  };
  function icon(name) {
    var svg = document.createElementNS(SVG, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "22"); svg.setAttribute("height", "22");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = ICONS[name];
    return svg;
  }
  function renderContact() {
    document.getElementById("cvBtn").setAttribute("href", SITE.cv[state.lang]);
    var ul = document.getElementById("contactLinks");
    clear(ul);
    function row(kind, label, value, href) {
      var a = el("a", { href: href, class: "cb-row" });
      if (/^https?:/.test(href)) { a.setAttribute("target", "_blank"); a.setAttribute("rel", "noopener"); }
      var ic = el("span", { class: "cb-icon cb-" + kind }, []);
      ic.appendChild(icon(kind));
      a.appendChild(ic);
      a.appendChild(el("span", { class: "cb-text" }, [el("span", { class: "cb-label", text: label }), el("span", { class: "cb-value", text: value })]));
      ul.appendChild(el("li", {}, [a]));
    }
    var subj = encodeURIComponent(t("contact.mailSubject"));
    row("mail", t("contact.email"), SITE.email, "mailto:" + SITE.email + "?subject=" + subj);
    if (SITE.whatsapp) row("whatsapp", t("contact.whatsapp"), SITE.showNumbers ? "+" + SITE.whatsapp.replace(/^(\d{3})(\d{2})(\d{3})(\d{3})$/, "$1 $2 $3 $4") : "Chat", "https://wa.me/" + SITE.whatsapp);
    if (SITE.linkedin) row("linkedin", t("contact.linkedin"), t("contact.linkedinValue"), SITE.linkedin);
    if (SITE.phone && SITE.showNumbers) row("phone", t("contact.phone"), "+" + SITE.phone.replace(/^(\d{3})(\d{2})(\d{3})(\d{3})$/, "$1 $2 $3 $4"), "tel:+" + SITE.phone);
    if (SITE.github) row("github", t("contact.github"), SITE.github.replace(/^https?:\/\//, ""), SITE.github);
  }

  /* ---------- master render ---------- */
  function render() {
    applyStatic();
    renderBoard();
    renderAbout();
    renderResults();
    renderAi();
    renderFlow();
    renderFilters();
    renderProjects();
    renderExperience();
    renderSkills();
    renderPersonal();
    renderMore();
    renderContact();
  }
  function setLang(l) {
    if (LANGS.indexOf(l) === -1) return;
    state.lang = l;
    safe(function () { localStorage.setItem("lang", l); });
    var url = new URL(location.href);
    url.searchParams.set("lang", l);
    safe(function () { history.replaceState(null, "", url); });
    render();
  }

  /* ---------- wire up ---------- */
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });
  var menuBtn = document.getElementById("menuBtn"), nav = document.getElementById("nav");
  menuBtn.addEventListener("click", function () {
    var o = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!o));
    nav.classList.toggle("open", !o);
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
  });

  state.lang = initialLang();
  document.getElementById("year").textContent = new Date().getFullYear();
  initPortrait();
  render();
})();
