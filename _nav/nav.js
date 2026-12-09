/*
 * Навігатор репо. Підключення на кожній HTML-сторінці (один рядок):
 *   <script src="<root>_nav/nav.js" data-root="<root>"></script>
 * де <root> — шлях від сторінки до кореня репо: "./" у корені, "../" на глибині 1 і т.д.
 * Сторінка має містити <meta charset="utf-8"> (інакше кирилиця в меню зламається).
 * nav.js сам підвантажує <root>_nav/nav.css і <root>_nav/tree.js — окремо їх не підключати.
 * Без fetch і ES-модулів: працює і з file://, і на GitHub Pages.
 */
(function () {
  "use strict";

  var script = document.currentScript;
  var rootAttr = (script && script.getAttribute("data-root")) || "./";
  var rootURL = new URL(rootAttr, document.baseURI);

  function normalize(url) {
    var u = new URL(url, document.baseURI);
    u.hash = "";
    u.search = "";
    return u.href.replace(/\/index\.html$/, "/");
  }

  var here = normalize(location.href);

  // nav.css
  var link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = new URL("_nav/nav.css", rootURL).href;
  document.head.appendChild(link);

  function renderPages(pages) {
    var ul = document.createElement("ul");
    pages.forEach(function (page) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      var href = new URL(page.path, rootURL).href;
      a.href = href;
      a.textContent = page.title;
      if (normalize(href) === here) a.setAttribute("aria-current", "page");
      li.appendChild(a);
      if (page.children && page.children.length) li.appendChild(renderPages(page.children));
      ul.appendChild(li);
    });
    return ul;
  }

  function build() {
    var tree = window.NAV_TREE || [];
    var nav = document.createElement("nav");
    nav.className = "repo-nav repo-nav-root";
    nav.id = "repo-nav";
    nav.setAttribute("aria-label", "Навігатор сторінок репо");

    var title = document.createElement("p");
    title.className = "repo-nav__title";
    title.textContent = "Ahead · сторінки";
    nav.appendChild(title);

    var loose = [];
    function flushLoose() {
      if (loose.length) { nav.appendChild(renderPages(loose)); loose = []; }
    }
    tree.forEach(function (item) {
      if (item.branch) {
        flushLoose();
        var h = document.createElement("p");
        h.className = "repo-nav__branch";
        h.textContent = item.branch;
        nav.appendChild(h);
        nav.appendChild(renderPages(item.pages || []));
      } else {
        loose.push(item);
      }
    });
    flushLoose();

    var toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "repo-nav-toggle repo-nav-root";
    toggle.setAttribute("aria-controls", nav.id);
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "Меню";

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Закрити" : "Меню";
    }
    toggle.addEventListener("click", function () {
      var open = !nav.classList.contains("is-open");
      setOpen(open);
      if (open) {
        var first = nav.querySelector("a[aria-current]") || nav.querySelector("a");
        if (first) first.focus();
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });

    document.body.insertBefore(nav, document.body.firstChild);
    document.body.insertBefore(toggle, document.body.firstChild);
    document.body.classList.add("has-repo-nav");
  }

  function start() {
    var s = document.createElement("script");
    s.src = new URL("_nav/tree.js", rootURL).href;
    s.charset = "utf-8";
    s.onload = build;
    s.onerror = function () { console.error("[nav] не вдалося завантажити _nav/tree.js з " + s.src); };
    document.head.appendChild(s);
  }

  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
})();
