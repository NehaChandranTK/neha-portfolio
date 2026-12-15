/* ==========================================================================
   Homepage enhancements
   The page works without JavaScript; these only add:
   1. Highlighting the Selected works list item for the card in view.
   2. Moving the "View case study" button smoothly with the cursor over a card image.
   ========================================================================== */

(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  /* ------------------------------------------------------------------------
     1. Active item in the Selected works list
     ------------------------------------------------------------------------ */

  function initActiveWork() {
    var links = Array.prototype.slice.call(document.querySelectorAll("[data-work-link]"));
    var cards = Array.prototype.slice.call(document.querySelectorAll("[data-work-card]"));
    if (!links.length || links.length !== cards.length) return;

    var activeIndex = -1;
    var ticking = false;

    function setActive(index) {
      if (index === activeIndex) return;
      activeIndex = index;
      links.forEach(function (link, i) {
        if (i === index) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    // The active card is the last one whose top has passed a line 40% down
    // the viewport. Before the first card reaches it, the first item stays active.
    function update() {
      ticking = false;
      var line = window.innerHeight * 0.4;
      var index = 0;
      cards.forEach(function (card, i) {
        if (card.getBoundingClientRect().top <= line) index = i;
      });
      setActive(index);
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }

    // Clicking a list item: the browser scrolls to the card (smoothly via CSS);
    // mark it active straight away so the highlight follows the click.
    links.forEach(function (link, i) {
      link.addEventListener("click", function () {
        setActive(i);
      });
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  /* ------------------------------------------------------------------------
     2. "View case study" button follows the cursor over the card image
     ------------------------------------------------------------------------ */

  function initCardCursor() {
    var cards = document.querySelectorAll("[data-work-card]");
    var EASE = 0.18; // share of the remaining distance covered each frame

    Array.prototype.forEach.call(cards, function (card) {
      var media = card.querySelector(".work-card__media");
      var cta = card.querySelector(".work-card__cta");
      if (!media || !cta) return;

      var current = null; // { x, y } where the button is drawn
      var target = null;  // { x, y } where the button is heading
      var frame = null;

      function centre() {
        return { x: media.offsetWidth / 2, y: media.offsetHeight / 2 };
      }

      function draw() {
        media.style.setProperty("--cta-x", current.x + "px");
        media.style.setProperty("--cta-y", current.y + "px");
      }

      // Glide the button towards the cursor instead of jumping to it
      function step() {
        current.x += (target.x - current.x) * EASE;
        current.y += (target.y - current.y) * EASE;
        draw();
        if (Math.abs(target.x - current.x) > 0.5 || Math.abs(target.y - current.y) > 0.5) {
          frame = window.requestAnimationFrame(step);
        } else {
          current = { x: target.x, y: target.y };
          draw();
          frame = null;
        }
      }

      function moveTo(point, snap) {
        target = point;
        if (snap || !current) {
          current = { x: point.x, y: point.y };
          draw();
          return;
        }
        if (!frame) frame = window.requestAnimationFrame(step);
      }

      function pointFrom(event) {
        var rect = media.getBoundingClientRect();
        var x = event.clientX - rect.left;
        var y = event.clientY - rect.top;
        if (x < 0 || y < 0 || x > rect.width || y > rect.height) return centre();

        // Keep the whole button inside the image
        var halfW = cta.offsetWidth / 2 + 8;
        var halfH = cta.offsetHeight / 2 + 8;
        return {
          x: Math.min(Math.max(x, halfW), rect.width - halfW),
          y: Math.min(Math.max(y, halfH), rect.height - halfH)
        };
      }

      function enabled() {
        return finePointer.matches && !reducedMotion.matches;
      }

      // Start where the cursor enters, so the button fades in under it
      card.addEventListener("pointerenter", function (event) {
        if (enabled()) moveTo(pointFrom(event), true);
      });

      card.addEventListener("pointermove", function (event) {
        if (enabled()) moveTo(pointFrom(event), false);
      });

      // Leave the button where it is while it fades out, then reset
      card.addEventListener("pointerleave", function () {
        if (frame) window.cancelAnimationFrame(frame);
        frame = null;
        current = null;
        window.setTimeout(function () {
          if (!card.matches(":hover")) {
            media.style.removeProperty("--cta-x");
            media.style.removeProperty("--cta-y");
          }
        }, 450);
      });
    });
  }

  initActiveWork();
  initCardCursor();
})();
