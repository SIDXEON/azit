/**
 * AZIT MANIKPURI — Couple Story Detail Controller
 * Renders story metadata, 2-column diptych + full-width collage (mobile & desktop), and lightbox.
 */
(function () {
  'use strict';

  var studioApi = window.AzitStudio;
  if (!studioApi) return;

  var studio = studioApi.getData();
  var stories = studio.stories || [];
  var targetId = new URLSearchParams(window.location.search).get('story');
  var storyIndex = stories.findIndex(function (s) { return s.id === targetId; });
  if (storyIndex < 0) storyIndex = 0;
  var story = stories[storyIndex];
  if (!story) return;

  studioApi.trackPageView('Couple Story');
  studioApi.trackStoryView(story.couple + ' — ' + story.city);

  document.title = story.couple + ' — AZIT MANIKPURI';
  document.getElementById('story-title').textContent = story.couple;
  document.getElementById('story-location').textContent = story.location;
  document.getElementById('story-meta-top').textContent = story.meta || (story.date + ' / ' + story.platesCount).toUpperCase();
  document.getElementById('story-essay').textContent = story.essay || story.summary;
  document.getElementById('story-enquire-btn').href = 'enquire.html?ref=' + encodeURIComponent(story.couple + ' — ' + story.city);

  var notesRow = document.getElementById('story-notes-row');
  var notesHtml = '';
  if (story.date) notesHtml += '<div class="flex flex-col gap-xs"><span class="font-mono text-mono-sm text-on-surface-muted uppercase">Date</span><span class="font-body text-body-md text-on-surface">' + studioApi.escapeHtml(story.date) + '</span></div>';
  if (story.filmStock) notesHtml += '<div class="flex flex-col gap-xs"><span class="font-mono text-mono-sm text-on-surface-muted uppercase">Film Stock</span><span class="font-body text-body-md text-on-surface">' + studioApi.escapeHtml(story.filmStock) + '</span></div>';
  if (story.collage) notesHtml += '<div class="flex flex-col gap-xs"><span class="font-mono text-mono-sm text-on-surface-muted uppercase">Story Sequence</span><span class="font-body text-body-md text-on-surface">' + story.collage.length + ' Frames</span></div>';
  notesRow.innerHTML = notesHtml;

  var prevStory = stories[(storyIndex - 1 + stories.length) % stories.length];
  var nextStory = stories[(storyIndex + 1) % stories.length];
  var prevLink = document.getElementById('prev-story-link');
  var nextLink = document.getElementById('next-story-link');
  if (prevStory && prevLink) {
    prevLink.href = 'story.html?story=' + encodeURIComponent(prevStory.id);
    prevLink.textContent = '← ' + prevStory.couple;
  }
  if (nextStory && nextLink) {
    nextLink.href = 'story.html?story=' + encodeURIComponent(nextStory.id);
    nextLink.textContent = nextStory.couple + ' →';
  }

  var collageEl = document.getElementById('story-collage');
  var collageItems = Array.isArray(story.collage) && story.collage.length
    ? story.collage
    : [{ image: story.image, layout: 'full', caption: story.summary }];

  function createPlateFigure(item, idx, extraClass) {
    var src = studioApi.resolveAssetPath(item.image);
    var fig = document.createElement('figure');
    fig.setAttribute('tabindex', '0');
    fig.className = 'collage-plate group cursor-pointer m-0 p-0 border-0 focus:outline-none ' + (extraClass || '');
    var aspectClass = item.layout === 'portrait' ? 'aspect-[4/5]' : (item.layout === 'full' ? 'aspect-[16/10]' : 'aspect-[4/3]');
    fig.innerHTML =
      '<div class="' + aspectClass + ' w-full overflow-hidden bg-surface-container">' +
        '<img src="' + src + '" alt="' + studioApi.escapeHtml(item.caption || story.couple) + '" class="w-full h-full object-cover block transition-transform duration-plate-hover ease-plate-hover group-hover:scale-[1.015]">' +
      '</div>';
    fig.addEventListener('click', function () { openLightbox(idx); });
    fig.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(idx);
      }
    });
    return fig;
  }

  var i = 0;
  while (i < collageItems.length) {
    var current = collageItems[i];
    var next = collageItems[i + 1];
    if ((current.layout === 'diptych' || current.layout === 'stagger') && next && (next.layout === 'diptych' || next.layout === 'stagger')) {
      var row = document.createElement('div');
      row.className = 'grid grid-cols-2 gap-0 items-stretch';
      row.appendChild(createPlateFigure(current, i, ''));
      row.appendChild(createPlateFigure(next, i + 1, ''));
      collageEl.appendChild(row);
      i += 2;
    } else {
      collageEl.appendChild(createPlateFigure(current, i, 'w-full'));
      i += 1;
    }
  }

  var lb = document.getElementById('collage-lightbox');
  var lbImg = document.getElementById('lb-img');
  var lbMeta = document.getElementById('lb-meta');
  var lbCaption = document.getElementById('lb-caption');
  var lbPrev = document.getElementById('lb-prev');
  var lbNext = document.getElementById('lb-next');
  var lbClose = document.getElementById('lb-close');
  var lbStage = document.getElementById('lb-stage');
  var activeIdx = 0;

  function openLightbox(idx) {
    activeIdx = idx;
    var item = collageItems[idx];
    var num = (idx + 1 < 10 ? '0' : '') + (idx + 1);
    lbImg.src = studioApi.resolveAssetPath(item.image);
    lbImg.alt = item.caption || story.couple;
    lbMeta.textContent = story.couple.toUpperCase() + ' / PLATE ' + num + ' OF ' + collageItems.length;
    lbCaption.textContent = item.caption || story.location;
    lb.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lb.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  function step(delta) {
    openLightbox((activeIdx + delta + collageItems.length) % collageItems.length);
  }

  lbPrev.addEventListener('click', function () { step(-1); });
  lbNext.addEventListener('click', function () { step(1); });
  lbClose.addEventListener('click', closeLightbox);
  lbStage.addEventListener('click', function (e) { if (e.target === lbStage) closeLightbox(); });

  document.addEventListener('keydown', function (e) {
    if (!lb.hasAttribute('hidden')) {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'ArrowRight') step(1);
    }
  });
})();
