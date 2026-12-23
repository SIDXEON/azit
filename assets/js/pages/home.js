/**
 * AZIT MANIKPURI — Home Page Controller
 * Hydrates intro, 6-image auto-crossfading hero slideshow, recent stories, and calendar.
 */
(function () {
  'use strict';

  var studioApi = window.AzitStudio;
  if (!studioApi) return;

  studioApi.trackPageView('Home');
  var studio = studioApi.getData();
  var hf = studio.homeFrames || {};
  var hh = studio.homeHeader || {};

  function setImg(id, src, alt) {
    var el = document.getElementById(id);
    if (el && src) {
      el.src = studioApi.resolveAssetPath(src);
      if (alt) el.alt = alt;
    }
  }

  function setTxt(id, txt) {
    var el = document.getElementById(id);
    if (el && txt !== undefined) el.textContent = txt;
  }

  // 1. Editorial Intro
  setTxt('home-eyebrow', hh.eyebrow);
  setTxt('home-title', hh.title);
  setTxt('home-subtitle', hh.subtitle);
  setTxt('home-btn1', hh.primaryBtn);
  setTxt('home-btn2', hh.secondaryBtn);

  // 2. Hero Slideshow (6 Curated Plates)
  if (hf.hero) {
    setImg('home-hero-img', hf.hero.image, hf.hero.alt);
    setTxt('home-hero-title', hf.hero.title);
    setTxt('home-hero-meta', hf.hero.meta);
  }

  (function initHeroSlideshow() {
    var heroLink = document.getElementById('home-hero-link');
    var imgA = document.getElementById('home-hero-img');
    var imgB = document.getElementById('home-hero-img-next');
    var titleEl = document.getElementById('home-hero-title');
    var metaEl = document.getElementById('home-hero-meta');
    var dotsWrap = document.getElementById('hero-dots');
    var wrap = document.getElementById('home-hero-slideshow');
    var prevBtn = document.getElementById('hero-prev');
    var nextBtn = document.getElementById('hero-next');
    if (!imgA || !imgB) return;

    var slides = [
      {
        image: (hf.hero && hf.hero.image) || 'assets/images/courtyard-walk.png',
        alt: (hf.hero && hf.hero.alt) || 'Bride and groom walking through sunlit courtyard',
        title: (hf.hero && hf.hero.title) || 'Aarav & Meera',
        meta: (hf.hero && hf.hero.meta) || '01 / Udaipur',
        href: 'story.html?story=aarav-meera'
      },
      {
        image: 'assets/images/sacred-pheras.png',
        alt: 'Intimate outdoor wedding pheras in Samode Palace, Jaipur',
        title: 'Naina & Vikram',
        meta: '02 / Jodhpur',
        href: 'story.html?story=naina-vikram'
      },
      {
        image: 'assets/images/bridal-jharokha.png',
        alt: 'Quiet bridal portrait near an arched sandstone jharokha window',
        title: 'Bridal Study',
        meta: '03 / Jodhpur',
        href: 'gallery.html'
      },
      {
        image: 'assets/images/sangeet-diyas.png',
        alt: 'Candlelit sangeet supper beside Lake Pichola',
        title: 'Kavya & Rohan',
        meta: '04 / Jaipur',
        href: 'story.html?story=kavya-rohan'
      },
      {
        image: 'assets/images/coastal-terrace.png',
        alt: 'Newlywed couple laughing candidly on a coastal heritage terrace in Goa',
        title: 'Ananya & Kabir',
        meta: '05 / Goa',
        href: 'story.html?story=ananya-kabir'
      },
      {
        image: 'assets/images/baraat-vidai.png',
        alt: 'Bride and groom stepping out of heritage Mumbai building',
        title: 'Tara & Siddharth',
        meta: '06 / Mumbai',
        href: 'story.html?story=tara-siddharth'
      }
    ];

    var current = 0;
    var showingA = true;
    var timer = null;

    function renderDots() {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = '';
      slides.forEach(function (_, idx) {
        var b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Show slide ' + (idx + 1));
        b.className = 'h-[2px] transition-all duration-300 ' + (idx === current ? 'w-7 bg-accent' : 'w-3 bg-outline hover:bg-on-surface-muted');
        b.addEventListener('click', function () {
          goTo(idx);
          restartTimer();
        });
        dotsWrap.appendChild(b);
      });
    }

    function goTo(idx) {
      var nextIdx = (idx + slides.length) % slides.length;
      if (nextIdx === current) return;
      current = nextIdx;
      var s = slides[current];
      var incoming = showingA ? imgB : imgA;
      var outgoing = showingA ? imgA : imgB;

      incoming.src = studioApi.resolveAssetPath(s.image);
      incoming.alt = s.alt;
      incoming.style.zIndex = '2';
      outgoing.style.zIndex = '1';

      requestAnimationFrame(function () {
        incoming.classList.remove('opacity-0');
        incoming.classList.add('opacity-100');
        outgoing.classList.remove('opacity-100');
        outgoing.classList.add('opacity-0');
      });

      showingA = !showingA;
      setTxt('home-hero-title', s.title);
      setTxt('home-hero-meta', s.meta);
      if (heroLink) heroLink.href = s.href;
      renderDots();
    }

    function startTimer() {
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (timer) clearInterval(timer);
      timer = setInterval(function () { goTo(current + 1); }, 4500);
    }

    function restartTimer() {
      if (timer) clearInterval(timer);
      startTimer();
    }

    if (prevBtn) prevBtn.addEventListener('click', function (e) { e.preventDefault(); goTo(current - 1); restartTimer(); });
    if (nextBtn) nextBtn.addEventListener('click', function (e) { e.preventDefault(); goTo(current + 1); restartTimer(); });
    if (wrap) {
      wrap.addEventListener('mouseenter', function () { if (timer) clearInterval(timer); });
      wrap.addEventListener('mouseleave', startTimer);
    }

    renderDots();
    startTimer();
  })();

  // 3. Recent Stories Index
  var recentWrap = document.getElementById('home-recent-stories');
  if (recentWrap && Array.isArray(studio.stories)) {
    recentWrap.innerHTML = '';
    studio.stories.slice(0, 3).forEach(function (st, idx) {
      var num = (idx + 1 < 10 ? '0' : '') + (idx + 1);
      var a = document.createElement('a');
      a.href = 'story.html?story=' + encodeURIComponent(st.id);
      a.className = 'flex items-baseline justify-between py-sm border-b border-dotted border-outline hover:text-accent transition-colors duration-state-change';
      a.innerHTML =
        '<span class="font-body text-body-md text-on-surface">' + num + ' / ' + studioApi.escapeHtml(st.couple) + ' — ' + studioApi.escapeHtml(st.city) + '</span>' +
        '<span class="font-mono text-mono-sm text-on-surface-muted uppercase">' + studioApi.escapeHtml(st.platesCount) + '</span>';
      recentWrap.appendChild(a);
    });
  }

  // 4. 2026–2027 Availability Calendar
  var calWrap = document.getElementById('home-calendar-list');
  if (calWrap && Array.isArray(studio.calendar)) {
    calWrap.innerHTML = '';
    studio.calendar.forEach(function (row) {
      var a = document.createElement('a');
      a.href = 'enquire.html';
      a.className = 'azit-cal-row';
      var badgeClass = row.highlight ? 'is-highlight' : (/date|left|limited/i.test(row.status || '') ? 'is-limited' : '');
      a.innerHTML =
        '<span class="font-body text-body-md text-on-surface">' + studioApi.escapeHtml(row.season) + '</span>' +
        '<span class="azit-cal-badge ' + badgeClass + '">' + studioApi.escapeHtml(row.status) + '</span>';
      calWrap.appendChild(a);
    });
  }
})();
