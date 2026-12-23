/* ==========================================================================
   Site scripts (loaded on every page)
   Every page works without JavaScript; these only add:
   1. The mobile menu (below 768px).
   2. Highlighting the list item for the part of the page in view: the
      Selected works list on the homepage and the section list on case studies.
   3. Moving the "View case study" button smoothly with the cursor over a card image.
   4. Screen sliders on case studies (one screen at a time, with buttons,
      swipe and arrow keys). Without JavaScript all screens show, stacked.
   5. The current year in the footer copyright line. Without JavaScript the
      year written in the HTML shows.
   ========================================================================== */

(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  var mobile = window.matchMedia("(max-width: 47.9375rem)");

  /* ------------------------------------------------------------------------
     1. Mobile menu
     ------------------------------------------------------------------------ */

  function initMobileMenu() {
    var header = document.querySelector("[data-site-header]");
    if (!header) return;
    var toggle = header.querySelector("[data-menu-toggle]");
    var label = header.querySelector("[data-menu-label]");
    var overlay = header.querySelector("[data-menu-overlay]");
    var nav = document.getElementById(toggle ? toggle.getAttribute("aria-controls") : "");
    if (!toggle || !nav) return;

    function isOpen() {
      return toggle.getAttribute("aria-expanded") === "true";
    }

    function setOpen(open, returnFocus) {
      if (open === isOpen()) return;
      toggle.setAttribute("aria-expanded", String(open));
      label.textContent = open ? "Close menu" : "Open menu";
      header.classList.toggle("is-menu-open", open);
      // Stop the page behind the menu from scrolling
      document.documentElement.style.overflow = open ? "hidden" : "";
      if (open) {
        var first = nav.querySelector("a");
        if (first) first.focus();
      } else if (returnFocus) {
        toggle.focus();
      }
    }

    toggle.addEventListener("click", function () {
      setOpen(!isOpen(), true);
    });

    if (overlay) {
      overlay.addEventListener("click", function () {
        setOpen(false, true);
      });
    }

    // Choosing a link closes the menu (needed for links to the same page)
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false, false);
    });

    document.addEventListener("keydown", function (event) {
      if (!isOpen()) return;

      if (event.key === "Escape") {
        setOpen(false, true);
        return;
      }

      // Keep keyboard focus inside the header (logo, close button, links)
      if (event.key === "Tab") {
        var items = Array.prototype.slice.call(header.querySelectorAll("a[href], button"));
        var firstItem = items[0];
        var lastItem = items[items.length - 1];
        if (event.shiftKey && document.activeElement === firstItem) {
          event.preventDefault();
          lastItem.focus();
        } else if (!event.shiftKey && document.activeElement === lastItem) {
          event.preventDefault();
          firstItem.focus();
        } else if (!header.contains(document.activeElement)) {
          event.preventDefault();
          firstItem.focus();
        }
      }
    });

    // Leaving the mobile layout closes the menu
    mobile.addEventListener("change", function (event) {
      if (!event.matches) setOpen(false, false);
    });
  }

  /* ------------------------------------------------------------------------
     2. Active item in a list of in-page links
     ------------------------------------------------------------------------ */

  function initActiveLinks(linkSelector, targetSelector) {
    var links = Array.prototype.slice.call(document.querySelectorAll(linkSelector));
    var targets = Array.prototype.slice.call(document.querySelectorAll(targetSelector));
    if (!links.length || links.length !== targets.length) return;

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

    // The active target is the last one whose top has passed a line 40% down
    // the viewport. Before the first target reaches it, the first item stays active.
    function update() {
      ticking = false;
      var line = window.innerHeight * 0.4;
      var index = 0;
      targets.forEach(function (target, i) {
        if (target.getBoundingClientRect().top <= line) index = i;
      });
      setActive(index);
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }

    // Clicking a list item: the browser scrolls to the target (smoothly via CSS);
    // mark it active straight away so the highlight follows the click.
    links.forEach(function (link, i) {
      link.addEventListener("click", function () {
        setActive(i);
        // Move keyboard focus to the section without an extra jump
        if (targets[i].hasAttribute("tabindex")) {
          targets[i].focus({ preventScroll: true });
        }
      });
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  /* ------------------------------------------------------------------------
     3. "View case study" button follows the cursor over the card image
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

  /* ------------------------------------------------------------------------
     4. Screen sliders
     ------------------------------------------------------------------------ */

  function initSliders() {
    var sliders = document.querySelectorAll("[data-slider]");

    Array.prototype.forEach.call(sliders, function (slider) {
      var track = slider.querySelector("[data-slider-track]");
      var slides = slider.querySelectorAll("[data-slider-slide]");
      var prev = slider.querySelector("[data-slider-prev]");
      var next = slider.querySelector("[data-slider-next]");
      var current = slider.querySelector("[data-slider-current]");
      var status = slider.querySelector("[data-slider-status]");
      var title = document.getElementById(slider.getAttribute("aria-labelledby"));
      if (!track || !slides.length || !prev || !next) return;

      var total = slides.length;
      var index = 0;

      function pad(n) {
        return (n < 10 ? "0" : "") + n;
      }

      function go(to, announce) {
        index = Math.max(0, Math.min(total - 1, to));
        track.style.transform = "translateX(" + (-100 * index) + "%)";

        Array.prototype.forEach.call(slides, function (slide, i) {
          var hidden = i !== index;
          slide.setAttribute("aria-hidden", hidden ? "true" : "false");
          // Let the browser fetch the next screen before it slides in
          if (Math.abs(i - index) <= 1) {
            var img = slide.querySelector("img");
            if (img) img.loading = "eager";
          }
        });

        prev.disabled = index === 0;
        next.disabled = index === total - 1;
        if (current) current.textContent = pad(index + 1);
        if (announce && status) {
          status.textContent = (title ? title.textContent + ", " : "") + "screen " + (index + 1) + " of " + total;
        }
      }

      // Keep focus on a usable button when the one pressed becomes disabled
      function move(step) {
        go(index + step, true);
        if (document.activeElement && document.activeElement.disabled) {
          (step > 0 ? prev : next).focus();
        }
      }

      prev.addEventListener("click", function () { move(-1); });
      next.addEventListener("click", function () { move(1); });

      slider.addEventListener("keydown", function (event) {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          move(-1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          move(1);
        }
      });

      // Horizontal swipe on touch screens; vertical drags still scroll the page
      var startX = null;
      var startY = null;

      track.addEventListener("touchstart", function (event) {
        startX = event.touches[0].clientX;
        startY = event.touches[0].clientY;
      }, { passive: true });

      track.addEventListener("touchend", function (event) {
        if (startX === null) return;
        var dx = event.changedTouches[0].clientX - startX;
        var dy = event.changedTouches[0].clientY - startY;
        startX = null;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          go(index + (dx < 0 ? 1 : -1), true);
        }
      }, { passive: true });

      go(0, false);
    });
  }

  /* ------------------------------------------------------------------------
     5. Current year in the footer
     ------------------------------------------------------------------------ */

  function initCurrentYear() {
    var year = document.querySelector("[data-current-year]");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  initMobileMenu();
  initActiveLinks("[data-work-link]", "[data-work-card]");
  initActiveLinks("[data-section-link]", "[data-section]");
  initCardCursor();
  initSliders();
  initCurrentYear();
})();
