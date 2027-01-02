/*
 * Reusable image rotator.
 *
 * Markup:
 *   <div class="image-rotator" data-rotator data-interval="4000">
 *     <div class="rotator-frame">
 *       <img class="rotator-slide is-active" src="..." alt="...">
 *       <img class="rotator-slide" src="..." alt="...">
 *       <button type="button" class="rotator-btn rotator-prev" aria-label="Previous image">&#10094;</button>
 *       <button type="button" class="rotator-btn rotator-next" aria-label="Next image">&#10095;</button>
 *     </div>
 *     <div class="rotator-caption" aria-live="polite"></div>
 *   </div>
 *
 * The caption element shows the active image's alt text. If it is omitted
 * from the markup, it is created automatically.
 *
 * Options (data attributes):
 *   data-interval="4000"  - time in ms between automatic slides (default 4000)
 *   data-autoplay="false" - disable automatic rotation
 */
(function () {
  'use strict';

  function initRotator(root) {
    var slides = Array.prototype.slice.call(root.querySelectorAll('.rotator-slide'));
    if (slides.length < 2) return;

    var prevBtn = root.querySelector('.rotator-prev');
    var nextBtn = root.querySelector('.rotator-next');
    var caption = root.querySelector('.rotator-caption');
    if (!caption) {
      caption = document.createElement('div');
      caption.className = 'rotator-caption';
      caption.setAttribute('aria-live', 'polite');
      root.appendChild(caption);
    }
    var interval = parseInt(root.getAttribute('data-interval'), 10) || 4000;
    var autoPlay = root.getAttribute('data-autoplay') !== 'false';
    var current = 0;
    var timer = null;
    var paused = false;

    for (var i = 0; i < slides.length; i++) {
      if (slides[i].classList.contains('is-active')) {
        current = i;
        break;
      }
    }

    function show(index) {
      slides[current].classList.remove('is-active');
      current = (index + slides.length) % slides.length;
      slides[current].classList.add('is-active');
      caption.textContent = slides[current].getAttribute('alt') || '';
    }

    function next() {
      show(current + 1);
    }

    function prev() {
      show(current - 1);
    }

    function stopAuto() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function startAuto() {
      stopAuto();
      if (!autoPlay || slides.length < 2) return;
      timer = setInterval(function () {
        if (!paused && !document.hidden) next();
      }, interval);
    }

    function manual(action) {
      action();
      startAuto();
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        manual(prev);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        manual(next);
      });
    }

    root.addEventListener('mouseenter', function () {
      paused = true;
    });

    root.addEventListener('mouseleave', function () {
      paused = false;
    });

    root.addEventListener('focusin', function () {
      paused = true;
    });

    root.addEventListener('focusout', function () {
      paused = false;
    });

    root.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        manual(prev);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        manual(next);
      }
    });

    show(current);
    startAuto();
  }

  function initAll() {
    var roots = document.querySelectorAll('[data-rotator], .image-rotator');
    Array.prototype.forEach.call(roots, initRotator);
  }

  window.ImageRotator = {
    init: initAll,
    initRotator: initRotator
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
