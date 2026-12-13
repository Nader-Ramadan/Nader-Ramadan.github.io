// Small, dependency-free interactions for the portfolio.
// Everything here is an enhancement: with JavaScript off, the page still reads.

(function () {
  "use strict";

  var root = document.documentElement;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Mark that JS is running so the reveal styles only apply when they can be undone.
  root.classList.add("js");

  // ---- footer year ----
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // ---- scroll progress bar ----
  var bar = document.querySelector(".progress i");
  function onScroll() {
    if (!bar) return;
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    bar.style.width = Math.min(100, Math.max(0, pct)).toFixed(2) + "%";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  // ---- pointer spotlight (skipped for touch and reduced motion) ----
  var spot = document.querySelector(".spotlight");
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (spot && fine && !reduced) {
    var queued = false;
    var mx = 0, my = 0;
    window.addEventListener("pointermove", function (e) {
      mx = e.clientX;
      my = e.clientY;
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () {
        spot.style.setProperty("--mx", mx + "px");
        spot.style.setProperty("--my", my + "px");
        spot.style.opacity = "1";
        queued = false;
      });
    }, { passive: true });
    window.addEventListener("pointerleave", function () {
      spot.style.opacity = "0";
    });
  }

  // ---- reveal on scroll ----
  var items = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (!("IntersectionObserver" in window) || reduced) {
    items.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var siblings = el.parentElement ? Array.prototype.slice.call(el.parentElement.children) : [];
        var i = Math.max(0, siblings.indexOf(el));
        el.style.transitionDelay = Math.min(i * 70, 280) + "ms";
        el.classList.add("in");
        io.unobserve(el);
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

  // ---- soft glow that follows the pointer inside each work card ----
  if (fine && !reduced) {
    Array.prototype.forEach.call(document.querySelectorAll(".card"), function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--cx", (e.clientX - r.left) + "px");
        card.style.setProperty("--cy", (e.clientY - r.top) + "px");
      }, { passive: true });
    });
  }

  // ---- keep the placeholder LinkedIn link from jumping to the top ----
  Array.prototype.forEach.call(document.querySelectorAll('a[href="#"]'), function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      a.classList.add("shake");
      setTimeout(function () { a.classList.remove("shake"); }, 500);
    });
  });
})();
