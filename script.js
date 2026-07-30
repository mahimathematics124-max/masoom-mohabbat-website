/* ============================================================
   MASOOM MOHABBAT — script.js
   Small, dependency-free enhancements:
   1. Sticky top bar fades in after scrolling past the hero
   2. Scroll-reveal fade/slide-in for each section
   3. Auto-updates footer copyright year
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ---- 1. Sticky top bar ---- */
  var topBar = document.getElementById('topBar');
  var hero = document.getElementById('hero');

  if (topBar && hero) {
    var toggleTopBar = function () {
      var heroBottom = hero.getBoundingClientRect().bottom;
      if (heroBottom < 0) {
        topBar.classList.add('is-visible');
      } else {
        topBar.classList.remove('is-visible');
      }
    };
    window.addEventListener('scroll', toggleTopBar, { passive: true });
    toggleTopBar();
  }

  /* ---- 2. Scroll-reveal ---- */
  var revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    /* Fallback: no IntersectionObserver support — just show everything */
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ---- 3. Auto-update footer year ---- */
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

});
