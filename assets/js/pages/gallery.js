/**
 * AZIT MANIKPURI — Gallery Page Controller
 * Manages Rasam circular highlights viewer, scroll-snap swipe gallery, and zoom lightbox.
 */
(function () {
  'use strict';

  var studioApi = window.AzitStudio;
  if (!studioApi) return;

  studioApi.trackPageView('Gallery');
  var studioData = studioApi.getData();

  // 1. Rasam Story Highlights
  var hlBar = document.getElementById('highlights-bar');
  var highlights = studioData.storyHighlights || [];
  var igModal = document.getElementById('ig-story-modal');
  var igBars = document.getElementById('ig-progress-bars');
  var igAvatar = document.getElementById('ig-avatar');
  var igTitle = document.getElementById('ig-title');
  var igImg = document.getElementById('ig-img');
  var igCap = document.getElementById('ig-caption');
  var igClose = document.getElementById('ig-close');
  var igPrev = document.getElementById('ig-tap-prev');
  var igNext = document.getElementById('ig-tap-next');
  var currentHlIndex = 0;
  var currentSlideIndex = 0;
  var storyTimer = null;

  function renderHighlightsBar() {
    if (!hlBar) return;
    hlBar.innerHTML = '';
    var viewed = studioApi.getViewedHighlights();
    highlights.forEach(function (hl, idx) {
      var isViewed = viewed.indexOf(hl.id) !== -1;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'group flex flex-col items-center gap-xs shrink-0 focus:outline-none';
      var ringStyle = isViewed
        ? 'border-radius:9999px; padding:2px; border:1px solid #DCD6CC; background:transparent;'
        : 'border-radius:9999px; padding:3px; background:linear-gradient(135deg, #6E1E2A 0%, #7D5A3C 60%, #C49A6C 100%);';
      btn.innerHTML =
        '<div style="' + ringStyle + '">' +
          '<div style="border-radius:9999px; padding:2px; background:#FAF8F4;">' +
            '<img src="' + studioApi.resolveAssetPath(hl.cover) + '" alt="' + studioApi.escapeHtml(hl.title) + '" class="w-16 h-16 md:w-20 md:h-20 object-cover block transition-transform duration-state-change group-hover:scale-[1.03]" style="border-radius:9999px;">' +
          '</div>' +
        '</div>' +
        '<span class="font-label text-[11px] uppercase tracking-wider ' + (isViewed ? 'text-on-surface-muted' : 'text-on-surface') + '">' + studioApi.escapeHtml(hl.title) + '</span>';
      btn.addEventListener('click', function () { openHighlight(idx, 0); });
      hlBar.appendChild(btn);
    });
  }

  function closeHighlight() {
    clearTimeout(storyTimer);
    igModal.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  function openHighlight(hlIdx, slideIdx) {
    clearTimeout(storyTimer);
    var hl = highlights[hlIdx];
    if (!hl || !hl.slides || !hl.slides.length) return;
    currentHlIndex = hlIdx;
    currentSlideIndex = slideIdx;

    studioApi.markHighlightViewed(hl.id);
    renderHighlightsBar();

    igAvatar.src = studioApi.resolveAssetPath(hl.cover);
    igTitle.textContent = hl.title;
    igBars.innerHTML = '';

    hl.slides.forEach(function (_, sIdx) {
      var track = document.createElement('div');
      track.className = 'flex-1 h-[2px] overflow-hidden';
      track.style.backgroundColor = 'rgba(255,255,255,0.3)';
      var fill = document.createElement('div');
      fill.className = 'h-full bg-surface';
      if (sIdx < slideIdx) {
        fill.style.width = '100%';
      } else if (sIdx === slideIdx) {
        fill.style.width = '0%';
        fill.style.transition = 'width 4500ms linear';
        setTimeout(function () { fill.style.width = '100%'; }, 25);
      } else {
        fill.style.width = '0%';
      }
      track.appendChild(fill);
      igBars.appendChild(track);
    });

    var slide = hl.slides[slideIdx];
    igImg.src = studioApi.resolveAssetPath(slide.image);
    igImg.alt = slide.caption || hl.title;
    igCap.textContent = slide.caption || '';
    igModal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';

    storyTimer = setTimeout(nextSlide, 4500);
  }

  function nextSlide() {
    var hl = highlights[currentHlIndex];
    if (!hl) return closeHighlight();
    if (currentSlideIndex + 1 < hl.slides.length) openHighlight(currentHlIndex, currentSlideIndex + 1);
    else if (currentHlIndex + 1 < highlights.length) openHighlight(currentHlIndex + 1, 0);
    else closeHighlight();
  }

  function prevSlide() {
    if (currentSlideIndex > 0) openHighlight(currentHlIndex, currentSlideIndex - 1);
    else if (currentHlIndex > 0) {
      var prevHl = highlights[currentHlIndex - 1];
      openHighlight(currentHlIndex - 1, Math.max(0, prevHl.slides.length - 1));
    }
  }

  if (igClose) igClose.addEventListener('click', closeHighlight);
  if (igNext) igNext.addEventListener('click', nextSlide);
  if (igPrev) igPrev.addEventListener('click', prevSlide);
  renderHighlightsBar();

  // 2. Scroll-Snap Swipe Gallery
  var viewport = document.getElementById('swipe-viewport');
  var thumbsWrap = document.getElementById('swipe-thumbs');
  var titleEl = document.getElementById('swipe-title');
  var locEl = document.getElementById('swipe-location');
  var metaEl = document.getElementById('swipe-meta');
  var counterEl = document.getElementById('swipe-counter');
  var items = studioData.galleryPlates || [];
  var activeIndex = 0;

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function updateActiveMeta(idx) {
    if (!items.length) return;
    activeIndex = Math.max(0, Math.min(items.length - 1, idx));
    var item = items[activeIndex];
    titleEl.textContent = item.lightboxTitle || item.title;
    locEl.textContent = item.location || '';
    metaEl.textContent = (item.meta || '').replace(/PLATE\s+\d+\s*\/\s*/i, '');
    counterEl.textContent = pad(activeIndex + 1) + ' / ' + pad(items.length);

    thumbsWrap.querySelectorAll('.thumb-btn').forEach(function (tb, i) {
      if (i === activeIndex) {
        tb.classList.add('border-outline-strong', 'opacity-100');
        tb.classList.remove('border-transparent', 'opacity-50');
        tb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      } else {
        tb.classList.remove('border-outline-strong', 'opacity-100');
        tb.classList.add('border-transparent', 'opacity-50');
      }
    });
  }

  function goToSlide(idx, instant) {
    if (!items.length) return;
    var target = (idx + items.length) % items.length;
    viewport.scrollTo({ left: target * viewport.clientWidth, behavior: instant ? 'auto' : 'smooth' });
    updateActiveMeta(target);
  }

  function renderCarousel() {
    viewport.innerHTML = '';
    thumbsWrap.innerHTML = '';
    items.forEach(function (item, idx) {
      var src = studioApi.resolveAssetPath(item.image);
      var slide = document.createElement('div');
      slide.className = 'w-full shrink-0 snap-center snap-always flex items-center justify-center bg-surface-container';
      slide.innerHTML = '<img src="' + src + '" alt="' + studioApi.escapeHtml(item.alt || item.title) + '" draggable="false" class="w-full h-[56vh] md:h-[64vh] object-cover block">';
      slide.addEventListener('click', function () { if (!wasDragging) openLightbox(idx); });
      viewport.appendChild(slide);

      var thumb = document.createElement('button');
      thumb.type = 'button';
      thumb.setAttribute('aria-label', 'View ' + item.title);
      thumb.className = 'thumb-btn shrink-0 w-16 h-16 overflow-hidden border-2 transition-all duration-state-change focus:outline-none ' + (idx === 0 ? 'border-outline-strong opacity-100' : 'border-transparent opacity-50 hover:opacity-85');
      thumb.innerHTML = '<img src="' + src + '" alt="" class="w-full h-full object-cover block">';
      thumb.addEventListener('click', function () { goToSlide(idx); });
      thumbsWrap.appendChild(thumb);
    });
    updateActiveMeta(0);
  }

  var scrollTicking = false;
  viewport.addEventListener('scroll', function () {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(function () {
      var w = viewport.clientWidth || 1;
      var idx = Math.round(viewport.scrollLeft / w);
      if (idx !== activeIndex) updateActiveMeta(idx);
      scrollTicking = false;
    });
  }, { passive: true });

  var isMouseDown = false;
  var startX = 0;
  var startScroll = 0;
  var wasDragging = false;

  viewport.addEventListener('mousedown', function (e) {
    isMouseDown = true;
    wasDragging = false;
    startX = e.pageX;
    startScroll = viewport.scrollLeft;
    viewport.style.scrollSnapType = 'none';
  });
  window.addEventListener('mousemove', function (e) {
    if (!isMouseDown) return;
    var dx = e.pageX - startX;
    if (Math.abs(dx) > 6) wasDragging = true;
    viewport.scrollLeft = startScroll - dx;
  });
  window.addEventListener('mouseup', function () {
    if (!isMouseDown) return;
    isMouseDown = false;
    viewport.style.scrollSnapType = 'x mandatory';
    goToSlide(Math.round(viewport.scrollLeft / (viewport.clientWidth || 1)));
  });

  // 3. Full-Screen Zoom Lightbox
  var lightbox = document.getElementById('lightbox');
  var lbImg = document.getElementById('lightbox-img');
  var lbTitle = document.getElementById('lightbox-title');
  var lbMeta = document.getElementById('lightbox-meta');
  var lbClose = document.getElementById('lightbox-close');
  var lbPrev = document.getElementById('lightbox-prev');
  var lbNext = document.getElementById('lightbox-next');
  var lbStage = document.getElementById('lightbox-stage');

  function openLightbox(idx) {
    goToSlide(idx, true);
    var item = items[activeIndex];
    lbImg.src = studioApi.resolveAssetPath(item.image);
    lbImg.alt = item.lightboxTitle || item.title;
    lbTitle.textContent = item.lightboxTitle || item.title;
    lbMeta.textContent = (item.meta || '').replace(/PLATE\s+\d+\s*\/\s*/i, '');
    studioApi.trackPlateClick(lbTitle.textContent);
    lightbox.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  lbPrev.addEventListener('click', function () { openLightbox(activeIndex - 1); });
  lbNext.addEventListener('click', function () { openLightbox(activeIndex + 1); });
  lbClose.addEventListener('click', closeLightbox);
  lbStage.addEventListener('click', function (e) { if (e.target === lbStage) closeLightbox(); });

  document.addEventListener('keydown', function (e) {
    var nav = document.getElementById('mobile-nav');
    if (igModal && !igModal.hasAttribute('hidden')) {
      if (e.key === 'Escape') closeHighlight();
      else if (e.key === 'ArrowLeft') prevSlide();
      else if (e.key === 'ArrowRight') nextSlide();
    } else if (lightbox && !lightbox.hasAttribute('hidden')) {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') openLightbox(activeIndex - 1);
      else if (e.key === 'ArrowRight') openLightbox(activeIndex + 1);
    } else if (!nav || nav.hasAttribute('hidden')) {
      if (e.key === 'ArrowLeft') goToSlide(activeIndex - 1);
      else if (e.key === 'ArrowRight') goToSlide(activeIndex + 1);
    }
  });

  renderCarousel();
})();
