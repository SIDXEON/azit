/**
 * AZIT MANIKPURI — Editorial Motion, Lazy-Load & Interaction Controller
 * Handles scroll progress, masked H1 reveals, staggered fade-ups, lazy-load
 * shimmer plates, parallax depth, magnetic buttons, shutter-open reveal,
 * zero-flash page transitions, animated hamburger pulse, and story frame pill.
 */
(function (global) {
  'use strict';

  var prefersReduced = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealObserver = null;
  var imgObserver = null;
  var statObserver = null;
  var isRefreshing = false;

  function initScrollProgress() {
    if (prefersReduced || document.getElementById('azit-scroll-progress')) return;
    var bar = document.createElement('div');
    bar.id = 'azit-scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    var ticking = false;
    function updateBar() {
      var doc = document.documentElement;
      var scrollTop = global.scrollY || doc.scrollTop || 0;
      var maxScroll = (doc.scrollHeight - doc.clientHeight) || 1;
      bar.style.transform = 'scaleX(' + Math.max(0, Math.min(1, scrollTop / maxScroll)).toFixed(4) + ')';
      ticking = false;
    }

    global.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        global.requestAnimationFrame(updateBar);
      }
    }, { passive: true });
    updateBar();
  }

  function splitDisplayHeading(h1) {
    if (!h1 || h1.getAttribute('data-azit-split') === '1') return;
    if (h1.id === 'swipe-title' || h1.closest('[role="dialog"]')) return;

    h1.setAttribute('data-azit-split', '1');
    if (prefersReduced) {
      h1.classList.add('azit-revealed');
      return;
    }

    var childNodes = Array.prototype.slice.call(h1.childNodes);
    var frag = document.createDocumentFragment();
    var wordIndex = 0;

    childNodes.forEach(function (node) {
      if (node.nodeType === 3) {
        node.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            var wrap = document.createElement('span');
            wrap.className = 'azit-word-wrap';
            var inner = document.createElement('span');
            inner.className = 'azit-word-inner';
            inner.style.setProperty('--azit-word-delay', Math.min(wordIndex * 65, 390) + 'ms');
            inner.textContent = part;
            wrap.appendChild(inner);
            frag.appendChild(wrap);
            wordIndex++;
          }
        });
      } else if (node.nodeType === 1) {
        var wrapEl = document.createElement('span');
        wrapEl.className = 'azit-word-wrap';
        var innerEl = document.createElement('span');
        innerEl.className = 'azit-word-inner';
        innerEl.style.setProperty('--azit-word-delay', Math.min(wordIndex * 65, 390) + 'ms');
        innerEl.appendChild(node.cloneNode(true));
        wrapEl.appendChild(innerEl);
        frag.appendChild(wrapEl);
        wordIndex++;
      }
    });

    h1.innerHTML = '';
    h1.appendChild(frag);
    h1.setAttribute('data-azit-reveal-target', '1');
  }

  function ensureRevealObserver() {
    if (revealObserver || prefersReduced || !('IntersectionObserver' in global)) return;
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('azit-revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });
  }

  function markReveal(el, delayMs) {
    if (!el || el.getAttribute('data-azit-reveal-init') === '1') return;
    el.setAttribute('data-azit-reveal-init', '1');
    if (prefersReduced || !('IntersectionObserver' in global)) {
      el.classList.add('azit-revealed');
      return;
    }
    if (!el.getAttribute('data-azit-split')) {
      el.classList.add('azit-reveal');
    }
    if (typeof delayMs === 'number' && delayMs > 0) {
      el.style.setProperty('--azit-delay', delayMs + 'ms');
    }
    ensureRevealObserver();
    revealObserver.observe(el);
  }

  function setupTextAndSectionReveals() {
    var main = document.querySelector('main');
    if (!main) return;

    main.querySelectorAll('h1').forEach(function (h1) {
      splitDisplayHeading(h1);
      markReveal(h1, 0);
    });

    main.querySelectorAll('header').forEach(function (hdr) {
      if (hdr.closest('article')) return;
      var eyebrowRow = hdr.querySelector('div:first-child');
      var subtitle = hdr.querySelector('p');
      var ctaRow = hdr.querySelector('div:last-child');
      if (eyebrowRow && eyebrowRow !== ctaRow) markReveal(eyebrowRow, 40);
      if (subtitle) markReveal(subtitle, 140);
      if (ctaRow && ctaRow.querySelector('a, button')) markReveal(ctaRow, 220);
      if (hdr.classList.contains('border-b')) {
        hdr.classList.add('azit-rule-reveal');
        markReveal(hdr, 0);
      }
    });

    main.querySelectorAll('section h2').forEach(function (h2) {
      markReveal(h2, 40);
    });

    var homeHero = document.getElementById('home-hero-img');
    if (homeHero) {
      var heroLink = homeHero.closest('a');
      if (heroLink) markReveal(heroLink, 120);
    }

    var staggerGroups = [
      'section[aria-label="Studio highlights"] > a',
      '#stories-archive-grid > article',
      '#about-comm-grid > a',
      '#home-recent-stories > a',
      '#home-calendar-list > a',
      '#enquire-calendar-list > div',
      '#about-faq-list > div',
      '#story-notes-row > div',
      '#enquiry-form > div',
      '#enquiry-form > label'
    ];

    staggerGroups.forEach(function (selector) {
      main.querySelectorAll(selector).forEach(function (item, idx) {
        markReveal(item, Math.min(idx * 70, 280));
      });
    });

    main.querySelectorAll('figure.collage-plate, #about-bio-p1, #about-bio-p2, #story-essay').forEach(function (el, idx) {
      markReveal(el, Math.min((idx % 3) * 60, 180));
    });

    var featSec = document.getElementById('featured-story-section');
    if (featSec && featSec.children.length) {
      Array.prototype.slice.call(featSec.children).forEach(function (col, idx) {
        markReveal(col, idx * 90);
      });
    }

    document.querySelectorAll('aside nav a, footer a:not(.azit-social-btn), main a.underline, main a[class*="hover:underline"]').forEach(function (a) {
      a.classList.add('azit-link-sweep');
    });
  }

  function revealImage(img) {
    if (!img) return;
    img.classList.add('azit-img-ready');
    var frame = img.parentElement;
    if (frame && frame.classList.contains('azit-img-frame')) {
      frame.classList.add('azit-img-loaded');
    }
  }

  function ensureImgObserver() {
    if (imgObserver || prefersReduced || !('IntersectionObserver' in global)) return;
    imgObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var img = entry.target;
        img.setAttribute('data-azit-in-view', '1');
        if (img.complete && img.naturalWidth > 0) revealImage(img);
        imgObserver.unobserve(img);
      });
    }, { threshold: 0.02, rootMargin: '120px 200px' });
  }

  function setupLazyImages() {
    document.querySelectorAll('main img').forEach(function (img, idx) {
      if (img.getAttribute('data-azit-img-init') === '1') return;
      img.setAttribute('data-azit-img-init', '1');

      if (!img.hasAttribute('decoding')) img.setAttribute('decoding', 'async');
      var isHero = img.id === 'home-hero-img' || img.id === 'home-hero-img-next' || idx === 0;
      if (isHero) {
        img.setAttribute('fetchpriority', 'high');
        if (!img.hasAttribute('loading')) img.setAttribute('loading', 'eager');
      } else if (!img.hasAttribute('loading')) {
        img.setAttribute('loading', 'lazy');
      }

      // Skip lazy curtain on secondary hero slideshow buffer image
      if (img.id === 'home-hero-img-next') return;

      if (prefersReduced) {
        revealImage(img);
        return;
      }

      img.classList.add('azit-lazy-img');
      if (img.parentElement) img.parentElement.classList.add('azit-img-frame');

      var onReady = function () {
        if (img.getAttribute('data-azit-in-view') === '1' || !('IntersectionObserver' in global)) {
          revealImage(img);
        }
      };

      if (img.complete && img.naturalWidth > 0) {
        onReady();
      } else {
        img.addEventListener('load', onReady, { once: true });
        img.addEventListener('error', function () { revealImage(img); }, { once: true });
      }

      ensureImgObserver();
      if (imgObserver) {
        imgObserver.observe(img);
      } else {
        img.setAttribute('data-azit-in-view', '1');
        if (img.complete) revealImage(img);
      }
    });
  }

  function animateCounter(el) {
    if (!el || el.getAttribute('data-azit-counted') === '1') return;
    el.setAttribute('data-azit-counted', '1');
    var raw = (el.textContent || '').trim();
    var match = raw.match(/^(\d+)(.*)$/);
    if (!match || prefersReduced) return;

    var target = parseInt(match[1], 10);
    var suffix = match[2] || '';
    var duration = 900;
    var start = null;

    function step(ts) {
      if (!start) start = ts;
      var t = Math.min(1, (ts - start) / duration);
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (t < 1) global.requestAnimationFrame(step);
      else el.textContent = raw;
    }

    el.textContent = '0' + suffix;
    global.requestAnimationFrame(step);
  }

  function setupStatCounters() {
    var statsGrid = document.getElementById('about-stats-grid');
    if (!statsGrid) return;
    var nums = statsGrid.querySelectorAll('span.font-display');
    if (!nums.length) return;

    if (prefersReduced || !('IntersectionObserver' in global)) {
      nums.forEach(animateCounter);
      return;
    }

    if (!statObserver) {
      statObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            statObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.25 });
    }

    nums.forEach(function (n) {
      if (n.getAttribute('data-azit-counted') !== '1') statObserver.observe(n);
    });
  }

  function setupMobileBurger() {
    var toggle = document.getElementById('mobile-menu-toggle');
    if (!toggle || toggle.getAttribute('data-azit-burger') === '1') return;
    toggle.setAttribute('data-azit-burger', '1');

    var oldIcon = document.getElementById('mobile-menu-icon');
    if (oldIcon) oldIcon.setAttribute('hidden', '');

    var burger = document.createElement('span');
    burger.className = 'azit-burger';
    burger.setAttribute('aria-hidden', 'true');
    burger.innerHTML =
      '<span class="azit-burger-line"></span>' +
      '<span class="azit-burger-line"></span>' +
      '<span class="azit-burger-line"></span>';
    toggle.appendChild(burger);

    var tapTimer = null;
    toggle.addEventListener('click', function () {
      toggle.classList.remove('is-tapped');
      void toggle.offsetWidth;
      toggle.classList.add('is-tapped');
      if (tapTimer) clearTimeout(tapTimer);
      tapTimer = setTimeout(function () { toggle.classList.remove('is-tapped'); }, 320);
    });
  }

  function playShutterOpenIfNeeded() {
    if (prefersReduced) return;
    try {
      if (global.sessionStorage.getItem('azit_shutter_open') !== '1') return;
      global.sessionStorage.removeItem('azit_shutter_open');
    } catch (e) {
      return;
    }

    var wrap = document.createElement('div');
    wrap.id = 'azit-shutter-reveal';
    wrap.setAttribute('aria-hidden', 'true');
    wrap.innerHTML =
      '<div class="azit-shutter-blade azit-shutter-top"></div>' +
      '<div class="azit-shutter-blade azit-shutter-bottom"></div>';
    document.body.appendChild(wrap);

    global.requestAnimationFrame(function () {
      global.requestAnimationFrame(function () {
        wrap.classList.add('is-opening');
        setTimeout(function () {
          if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
        }, 420);
      });
    });
  }

  function initFilmGrain() {
    if (prefersReduced || document.getElementById('azit-grain')) return;
    var grain = document.createElement('div');
    grain.id = 'azit-grain';
    grain.setAttribute('aria-hidden', 'true');
    document.body.appendChild(grain);
  }

  function initParallaxPlates() {
    if (prefersReduced) return;
    var ticking = false;
    function updateParallax() {
      var vh = global.innerHeight || 800;
      document.querySelectorAll('main img.azit-lazy-img.azit-img-ready').forEach(function (img) {
        if (img.closest('#swipe-viewport') || img.closest('#swipe-thumbs') || img.id === 'home-hero-img') return;
        var rect = img.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) return;
        var progress = ((rect.top + rect.height * 0.5) - vh * 0.5) / vh;
        img.style.setProperty('--azit-parallax-y', Math.max(-12, Math.min(12, progress * -18)).toFixed(1) + 'px');
      });
      ticking = false;
    }

    global.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        global.requestAnimationFrame(updateParallax);
      }
    }, { passive: true });
    updateParallax();
  }

  function initMagneticControls() {
    if (prefersReduced || !global.matchMedia || !global.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    document.querySelectorAll('[data-component-type="button"], .azit-social-btn').forEach(function (btn) {
      if (btn.getAttribute('data-azit-mag') === '1') return;
      btn.setAttribute('data-azit-mag', '1');
      btn.addEventListener('mousemove', function (e) {
        var r = btn.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
        var dy = (e.clientY - (r.top + r.height / 2)) * 0.14;
        btn.style.transform = 'translate3d(' + dx.toFixed(1) + 'px, ' + dy.toFixed(1) + 'px, 0)';
      });
      btn.addEventListener('mouseleave', function () {
        btn.style.transform = '';
      });
    });
  }

  function initSeamlessPageTransitions() {
    if (prefersReduced) return;
    var veil = document.getElementById('azit-page-veil');
    if (!veil) {
      veil = document.createElement('div');
      veil.id = 'azit-page-veil';
      veil.setAttribute('aria-hidden', 'true');
      document.body.appendChild(veil);
    }

    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var link = e.target && e.target.closest && e.target.closest('a[href]');
      if (!link) return;
      var href = link.getAttribute('href');
      if (!href || href === '#' || href.indexOf('mailto:') === 0 || href.indexOf('tel:') === 0 || link.getAttribute('target') === '_blank' || link.getAttribute('onclick')) return;
      e.preventDefault();
      veil.classList.add('is-active');
      setTimeout(function () { global.location.href = link.href; }, 190);
    });

    global.addEventListener('pageshow', function () {
      veil.classList.remove('is-active');
    });
  }

  function initStoryFrameIndicator() {
    var collage = document.getElementById('story-collage');
    if (!collage) return;
    var pill = document.getElementById('azit-frame-pill');
    if (!pill) {
      pill = document.createElement('div');
      pill.id = 'azit-frame-pill';
      pill.setAttribute('aria-hidden', 'true');
      document.body.appendChild(pill);
    }

    var ticking = false;
    function updateFramePill() {
      var plates = collage.querySelectorAll('figure.collage-plate');
      if (!plates.length) { pill.classList.remove('is-visible'); ticking = false; return; }
      var colRect = collage.getBoundingClientRect();
      var vh = global.innerHeight || 800;
      if (colRect.top > vh * 0.75 || colRect.bottom < vh * 0.25) { pill.classList.remove('is-visible'); ticking = false; return; }

      var activeIdx = 0;
      var mid = vh * 0.45;
      for (var i = 0; i < plates.length; i++) {
        if (plates[i].getBoundingClientRect().top <= mid) activeIdx = i;
      }
      pill.textContent = 'FRAME ' + (activeIdx + 1 < 10 ? '0' : '') + (activeIdx + 1) + ' / ' + (plates.length < 10 ? '0' : '') + plates.length;
      pill.classList.add('is-visible');
      ticking = false;
    }

    global.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        global.requestAnimationFrame(updateFramePill);
      }
    }, { passive: true });
    updateFramePill();
  }

  function refresh() {
    if (isRefreshing) return;
    isRefreshing = true;
    try {
      setupTextAndSectionReveals();
      setupLazyImages();
      setupStatCounters();
    } finally {
      isRefreshing = false;
    }
  }

  function observeDynamicContent() {
    var main = document.querySelector('main');
    if (!main || !('MutationObserver' in global)) return;
    var timer = null;
    new MutationObserver(function () {
      if (timer) clearTimeout(timer);
      timer = setTimeout(refresh, 30);
    }).observe(main, { childList: true, subtree: true });
  }

  function init() {
    playShutterOpenIfNeeded();
    initFilmGrain();
    initScrollProgress();
    initParallaxPlates();
    initMagneticControls();
    initSeamlessPageTransitions();
    initStoryFrameIndicator();
    setupMobileBurger();
    refresh();
    observeDynamicContent();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  global.AzitMotion = { refresh: refresh };
})(window);
