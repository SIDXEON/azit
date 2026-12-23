/**
 * AZIT MANIKPURI — Stories Archive Controller
 * Renders the featured couple monograph, archive grid, and deep-link reader modal.
 */
(function () {
  'use strict';

  var studioApi = window.AzitStudio;
  if (!studioApi) return;

  studioApi.trackPageView('Stories');
  var studioData = studioApi.getData();
  var stories = studioData.stories || [];

  var featuredSection = document.getElementById('featured-story-section');
  var archiveGrid = document.getElementById('stories-archive-grid');
  var archiveCount = document.getElementById('archive-stories-count');

  var modal = document.getElementById('story-modal');
  var mTitle = document.getElementById('story-modal-title');
  var mMeta = document.getElementById('story-modal-meta');
  var mImg = document.getElementById('story-modal-img');
  var mEssay = document.getElementById('story-modal-essay');
  var mEnquire = document.getElementById('story-modal-enquire');
  var mClose = document.getElementById('story-modal-close');

  var featuredStory = stories.find(function (s) { return s.featured; }) || stories[0];
  var archiveStories = stories.filter(function (s) { return s !== featuredStory; });

  if (featuredSection && featuredStory) {
    var featImg = studioApi.resolveAssetPath(featuredStory.image);
    var detailsHtml = '';
    if (featuredStory.day1) detailsHtml += '<div class="flex items-baseline justify-between py-sm border-b border-dotted border-outline"><span class="font-label text-label-md uppercase tracking-wider text-on-surface-muted">Day 01</span><span class="font-body text-body-md text-on-surface">' + studioApi.escapeHtml(featuredStory.day1) + '</span></div>';
    if (featuredStory.day2) detailsHtml += '<div class="flex items-baseline justify-between py-sm border-b border-dotted border-outline"><span class="font-label text-label-md uppercase tracking-wider text-on-surface-muted">Day 02</span><span class="font-body text-body-md text-on-surface">' + studioApi.escapeHtml(featuredStory.day2) + '</span></div>';
    if (featuredStory.filmStock) detailsHtml += '<div class="flex items-baseline justify-between py-sm border-b border-dotted border-outline"><span class="font-label text-label-md uppercase tracking-wider text-on-surface-muted">Film Stock</span><span class="font-mono text-mono-sm text-on-surface">' + studioApi.escapeHtml(featuredStory.filmStock) + '</span></div>';

    featuredSection.innerHTML =
      '<div class="lg:col-span-6 bg-surface-mat p-lg pb-xl border border-outline rounded-none flex flex-col gap-md">' +
        '<div class="aspect-[3/4] w-full overflow-hidden bg-surface-container">' +
          '<img src="' + featImg + '" alt="' + studioApi.escapeHtml(featuredStory.couple) + '" class="w-full h-full object-cover">' +
        '</div>' +
        '<div class="pt-sm border-t border-dotted border-outline flex items-baseline justify-between">' +
          '<span class="font-mono text-mono-sm text-on-surface-muted uppercase">Featured Monograph</span>' +
          '<span class="font-mono text-mono-sm text-on-surface-muted uppercase">' + studioApi.escapeHtml(featuredStory.platesCount) + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="lg:col-span-6 flex flex-col gap-lg">' +
        '<div class="flex flex-col gap-xs border-b border-outline pb-md">' +
          '<span class="font-mono text-mono-sm text-accent uppercase">Featured / ' + studioApi.escapeHtml(featuredStory.date) + '</span>' +
          '<h2 class="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface">' + studioApi.escapeHtml(featuredStory.couple) + '</h2>' +
          '<span class="font-label text-label-md uppercase tracking-widest text-on-surface-muted">' + studioApi.escapeHtml(featuredStory.location) + '</span>' +
        '</div>' +
        '<p class="font-body text-body-lg text-on-surface text-pretty max-w-prose">' + studioApi.escapeHtml(featuredStory.summary) + '</p>' +
        (detailsHtml ? '<div class="flex flex-col border-t border-outline">' + detailsHtml + '</div>' : '') +
        '<div class="pt-sm">' +
          '<a href="story.html?story=' + encodeURIComponent(featuredStory.id) + '" class="inline-flex items-center gap-sm bg-primary text-on-primary px-xl py-md rounded-none border border-outline-strong font-label text-label-md uppercase tracking-widest transition-colors duration-state-change hover:bg-accent hover:border-accent">' +
            '<span class="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>' +
            '<span>Read Their Story</span>' +
          '</a>' +
        '</div>' +
      '</div>';
  }

  if (archiveGrid) {
    archiveGrid.innerHTML = '';
    archiveStories.forEach(function (st) {
      var art = document.createElement('article');
      art.className = 'bg-surface-mat text-on-surface-mat p-lg pb-xl border border-outline rounded-none flex flex-col justify-between gap-md';
      art.innerHTML =
        '<div class="flex flex-col gap-md">' +
          '<div class="aspect-[4/3] w-full overflow-hidden bg-surface-container">' +
            '<img src="' + studioApi.resolveAssetPath(st.image) + '" alt="' + studioApi.escapeHtml(st.couple) + '" class="w-full h-full object-cover">' +
          '</div>' +
          '<header class="pt-sm border-t border-dotted border-outline flex items-baseline justify-between gap-md">' +
            '<h3 class="font-headline text-headline-md uppercase text-on-surface-mat">' + studioApi.escapeHtml(st.couple) + '</h3>' +
            '<span class="font-mono text-mono-sm text-on-surface-muted uppercase">' + studioApi.escapeHtml(st.city) + '</span>' +
          '</header>' +
          '<p class="font-body text-body-md text-on-surface-muted">' + studioApi.escapeHtml(st.summary) + '</p>' +
        '</div>' +
        '<footer class="pt-sm">' +
          '<a href="story.html?story=' + encodeURIComponent(st.id) + '" class="inline-flex items-center justify-center bg-surface text-on-surface px-lg py-sm rounded-none border border-outline-strong font-label text-label-md uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-colors duration-state-change">Read Story</a>' +
        '</footer>';
      archiveGrid.appendChild(art);
    });
    if (archiveCount) {
      archiveCount.textContent = (archiveStories.length < 10 ? '0' : '') + archiveStories.length + ' Monographs';
    }
  }

  function openStoryObj(st) {
    if (!st || !modal) return;
    var fullTitle = st.couple + ' — ' + st.city;
    mTitle.textContent = fullTitle;
    mMeta.textContent = st.meta || (st.date + ' / ' + st.location + ' / ' + st.platesCount).toUpperCase();
    mImg.src = studioApi.resolveAssetPath(st.image);
    mImg.alt = fullTitle;
    mEssay.textContent = st.essay;
    if (mEnquire) mEnquire.href = 'enquire.html?ref=' + encodeURIComponent(fullTitle);
    modal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeStory() {
    if (!modal) return;
    modal.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  if (mClose) mClose.addEventListener('click', closeStory);
  document.addEventListener('keydown', function (e) {
    if (modal && !modal.hasAttribute('hidden') && e.key === 'Escape') closeStory();
  });

  var targetStory = new URLSearchParams(window.location.search).get('story');
  if (targetStory) {
    var match = stories.find(function (s) { return s.id === targetStory; });
    if (match) openStoryObj(match);
  }
})();
