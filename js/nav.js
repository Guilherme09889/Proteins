(function () {
  "use strict";

  var header = document.getElementById("site-header");
  if (!header) return;

  var toggle  = header.querySelector(".site-header__toggle");
  var nav     = document.getElementById("site-nav");
  var group   = header.querySelector(".site-nav__group");
  var trigger = header.querySelector(".site-nav__trigger");

  function setMenu(open) {
    header.classList.toggle("is-menu-open", open);
    if (toggle) toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }
  if (toggle) {
    toggle.addEventListener("click", function () {
      setMenu(!header.classList.contains("is-menu-open"));
    });
  }

  function setGroup(open) {
    if (!group) return;
    group.classList.toggle("is-open", open);
    if (trigger) trigger.setAttribute("aria-expanded", open ? "true" : "false");
  }
  if (trigger) {
    trigger.addEventListener("click", function (e) {
      e.preventDefault();
      setGroup(!group.classList.contains("is-open"));
    });
  }

  if (nav) {
    nav.addEventListener("click", function (e) {
      if (e.target.closest('a[href^="#"]')) { setMenu(false); setGroup(false); }
    });
  }

  document.addEventListener("click", function (e) {
    if (group && !group.contains(e.target)) setGroup(false);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { setMenu(false); setGroup(false); }
  });

  function onScroll() { header.classList.toggle("is-scrolled", window.scrollY > 10); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var links = nav ? Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]')) : [];
  var map = {}, sections = [];
  links.forEach(function (a) {
    var id = a.getAttribute("href").slice(1);
    var sec = document.getElementById(id);
    if (sec) { map[id] = a; sections.push(sec); }
  });

  function clearActive() {
    links.forEach(function (a) { a.classList.remove("is-active"); });
    if (trigger) trigger.classList.remove("is-active");
  }

  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting || !map[en.target.id]) return;
        clearActive();
        map[en.target.id].classList.add("is-active");

        if (trigger && en.target.id.indexOf("produto-") === 0) trigger.classList.add("is-active");
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });
  }
})();
