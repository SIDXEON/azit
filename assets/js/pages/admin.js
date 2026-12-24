/**
 * AZIT MANIKPURI — Studio Admin CMS & Analytics Controller
 * Manages Home, Gallery (Rasam highlights + plates), Stories (with collage editor),
 * About, Enquire & Inbox, Analytics, and JSON Backup/Reset via localStorage.
 */
(function () {
  'use strict';

  var studioApi = window.AzitStudio;
  if (!studioApi) return;

  var esc = studioApi.escapeHtml;
  var data = studioApi.getData();
  var toastEl = document.getElementById('admin-toast');
  var toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg || 'Saved to Studio Archive';
    toastEl.removeAttribute('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.setAttribute('hidden', ''); }, 2400);
  }

  function persist(msg) {
    var ok = studioApi.saveData(data);
    showToast(ok ? (msg || 'Saved to Studio Archive') : 'Storage full — use smaller images');
    updateCounts();
    renderAnalytics();
  }

  function pad2(n) {
    return (n < 10 ? '0' : '') + n;
  }

  function updateCounts() {
    var gc = document.getElementById('tab-gallery-count');
    var sc = document.getElementById('tab-stories-count');
    var ec = document.getElementById('tab-enquiries-count');
    if (gc) gc.textContent = pad2(data.galleryPlates.length);
    if (sc) sc.textContent = pad2(data.stories.length);
    if (ec) ec.textContent = (data.enquiries || []).length;
  }

  // Page-by-Page Tabs
  var tabs = document.querySelectorAll('.admin-tab');
  var panels = document.querySelectorAll('.admin-panel');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var target = tab.getAttribute('data-admin-tab');
      tabs.forEach(function (t) {
        t.setAttribute('aria-selected', 'false');
        t.classList.remove('border-outline-strong', 'text-on-surface');
        t.classList.add('border-transparent', 'text-on-surface-muted');
      });
      tab.setAttribute('aria-selected', 'true');
      tab.classList.add('border-outline-strong', 'text-on-surface');
      tab.classList.remove('border-transparent', 'text-on-surface-muted');
      panels.forEach(function (p) {
        if (p.id === 'panel-' + target) p.removeAttribute('hidden');
        else p.setAttribute('hidden', '');
      });
    });
  });

  // TAB 1: ANALYTICS
  function renderBarList(containerId, mapObj, emptyText) {
    var el = document.getElementById(containerId);
    if (!el) return;
    var entries = Object.keys(mapObj || {}).map(function (k) { return [k, mapObj[k]]; })
      .sort(function (a, b) { return b[1] - a[1]; }).slice(0, 5);
    if (!entries.length) {
      el.innerHTML = '<span class="font-body text-body-md text-on-surface-muted">' + esc(emptyText) + '</span>';
      return;
    }
    var max = entries[0][1] || 1;
    el.innerHTML = '';
    entries.forEach(function (pair) {
      var pct = Math.max(8, Math.round((pair[1] / max) * 100));
      var row = document.createElement('div');
      row.className = 'flex flex-col gap-xs';
      row.innerHTML =
        '<div class="flex items-baseline justify-between gap-sm">' +
        '<span class="font-body text-body-md text-on-surface truncate">' + esc(pair[0]) + '</span>' +
        '<span class="font-mono text-mono-sm text-on-surface-muted tabular-nums">' + esc(String(pair[1])) + '</span>' +
        '</div>' +
        '<div class="w-full h-1 bg-surface-container"><div class="h-1 bg-accent" style="width:' + pct + '%"></div></div>';
      el.appendChild(row);
    });
  }

  function renderAnalytics() {
    var a = studioApi.getAnalytics();
    document.getElementById('kpi-views').textContent = a.totalViews || 0;
    document.getElementById('kpi-plates').textContent = pad2(data.galleryPlates.length);
    document.getElementById('kpi-stories').textContent = pad2(data.stories.length);
    document.getElementById('kpi-enquiries').textContent = (data.enquiries || []).length;
    renderBarList('analytics-pages', a.pageViews, 'Visit pages to collect traffic data.');
    renderBarList('analytics-stories', a.storyViews, 'Open stories to track reader interest.');
    renderBarList('analytics-plates', a.plateClicks, 'Click Gallery Photos to track engagement.');
  }

  document.getElementById('reset-analytics-btn').addEventListener('click', function () {
    if (confirm('Reset all analytics counters?')) {
      studioApi.resetAnalytics();
      renderAnalytics();
      showToast('Analytics counters reset');
    }
  });

  // Media Picker Modal
  var mediaModal = document.getElementById('media-modal');
  var mediaClose = document.getElementById('media-modal-close');
  var mediaGrid = document.getElementById('media-library-grid');
  var mediaUpload = document.getElementById('media-upload-input');
  var mediaUrlInput = document.getElementById('media-url-input');
  var mediaUrlApply = document.getElementById('media-url-apply');
  var onMediaSelected = null;

  function openMediaPicker(callback) { onMediaSelected = callback; mediaModal.removeAttribute('hidden'); }
  function closeMediaPicker() { mediaModal.setAttribute('hidden', ''); onMediaSelected = null; }
  function selectMedia(path) { if (typeof onMediaSelected === 'function') onMediaSelected(path); closeMediaPicker(); }

  studioApi.MEDIA_LIBRARY.forEach(function (item) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'group bg-surface-mat border border-outline p-sm flex flex-col gap-xs text-left hover:border-outline-strong';
    btn.innerHTML =
      '<div class="aspect-square w-full overflow-hidden bg-surface-container">' +
      '<img src="' + esc(studioApi.resolveAssetPath(item.path)) + '" alt="' + esc(item.label) + '" class="w-full h-full object-cover">' +
      '</div>' +
      '<span class="font-mono text-[10px] text-on-surface-muted uppercase truncate w-full">' + esc(item.label) + '</span>';
    btn.addEventListener('click', function () { selectMedia(item.path); });
    mediaGrid.appendChild(btn);
  });

  mediaClose.addEventListener('click', closeMediaPicker);
  mediaUrlApply.addEventListener('click', function () {
    var url = mediaUrlInput.value.trim();
    if (url) { mediaUrlInput.value = ''; selectMedia(url); }
  });
  mediaUpload.addEventListener('change', function () {
    var file = mediaUpload.files && mediaUpload.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function (ev) {
      var img = new Image();
      img.onload = function () {
        var maxDim = 1200, w = img.width, h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w >= h) { h = Math.round((h * maxDim) / w); w = maxDim; }
          else { w = Math.round((w * maxDim) / h); h = maxDim; }
        }
        var canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        canvas.getContext('2d').drawImage(img, 0, 0, w, h);
        mediaUpload.value = '';
        selectMedia(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });

  // TAB 2: HOME PAGE & CALENDAR
  var HOME_FRAME_DEFS = [
    { key: 'homeFrames.hero', title: 'Frame 01 — Lead Hero', fields: [{ prop: 'title', label: 'Couple / Title' }, { prop: 'meta', label: 'Photo Meta' }] },
    { key: 'homeFrames.ceremony', title: 'Frame 02 — Pheras', fields: [{ prop: 'label', label: 'Plate Label' }, { prop: 'location', label: 'Location' }] },
    { key: 'homeFrames.portrait', title: 'Frame 03 — Bridal Study', fields: [{ prop: 'label', label: 'Plate Label' }, { prop: 'location', label: 'Location' }] },
    { key: 'homeFrames.series04', title: 'Frame 04 — Sangeet & Diyas', fields: [{ prop: 'title', label: 'Couple Title' }, { prop: 'meta', label: 'Location & Year' }, { prop: 'caption', label: 'Caption' }] },
    { key: 'homeFrames.series05', title: 'Frame 05 — Coastal Vows', fields: [{ prop: 'title', label: 'Couple Title' }, { prop: 'meta', label: 'Location & Year' }, { prop: 'caption', label: 'Caption' }] }
  ];
  function getByPath(obj, path) { return path.split('.').reduce(function (acc, k) { return acc[k]; }, obj); }

  function renderHomeAdmin() {
    var hh = data.homeHeader;
    document.getElementById('hh-eyebrow').value = hh.eyebrow || '';
    document.getElementById('hh-title').value = hh.title || '';
    document.getElementById('hh-subtitle').value = hh.subtitle || '';
    document.getElementById('hh-btn1').value = hh.primaryBtn || '';
    document.getElementById('hh-btn2').value = hh.secondaryBtn || '';

    var grid = document.getElementById('frames-grid');
    grid.innerHTML = '';
    HOME_FRAME_DEFS.forEach(function (def) {
      var frameObj = getByPath(data, def.key);
      if (!frameObj) return;
      var card = document.createElement('div');
      card.className = 'bg-surface-mat border border-outline p-lg flex flex-col gap-md';
      var html =
        '<div class="flex items-center justify-between border-b border-dotted border-outline pb-sm">' +
        '<span class="font-label text-label-md uppercase tracking-widest text-on-surface">' + esc(def.title) + '</span></div>' +
        '<div class="aspect-[4/3] w-full overflow-hidden bg-surface-container border border-outline">' +
        '<img src="' + esc(studioApi.resolveAssetPath(frameObj.image)) + '" alt="" class="w-full h-full object-cover"></div>' +
        '<button type="button" data-change-frame="' + esc(def.key) + '" class="w-full bg-surface text-on-surface py-sm px-md border border-outline-strong font-label text-label-md uppercase tracking-widest hover:bg-primary hover:text-on-primary">Change Frame Image</button>';
      def.fields.forEach(function (f) {
        html += '<label class="flex flex-col gap-xs"><span class="font-mono text-mono-sm text-on-surface-muted uppercase">' + esc(f.label) + '</span>' +
          '<input type="text" data-frame-field="' + esc(def.key + ':' + f.prop) + '" value="' + esc(frameObj[f.prop] || '') + '" class="bg-surface border border-outline-strong px-md py-xs font-body text-body-md focus:border-accent focus:ring-0"></label>';
      });
      card.innerHTML = html;
      grid.appendChild(card);
    });
    grid.querySelectorAll('[data-change-frame]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-change-frame');
        openMediaPicker(function (newPath) { getByPath(data, key).image = newPath; persist('Frame image updated'); renderHomeAdmin(); });
      });
    });
    grid.querySelectorAll('[data-frame-field]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        var parts = inp.getAttribute('data-frame-field').split(':');
        getByPath(data, parts[0])[parts[1]] = inp.value;
      });
    });

    renderCalendarAdmin();
  }

  function renderCalendarAdmin() {
    var list = document.getElementById('calendar-list');
    list.innerHTML = '';
    (data.calendar || []).forEach(function (row, idx) {
      var div = document.createElement('div');
      div.className = 'bg-surface border border-outline p-sm grid grid-cols-1 md:grid-cols-12 gap-sm items-center';
      div.innerHTML =
        '<input type="text" data-cal-season="' + idx + '" value="' + esc(row.season || '') + '" placeholder="Season / City" class="md:col-span-5 bg-surface border border-outline-strong px-sm py-xs font-body text-body-md focus:border-accent focus:ring-0">' +
        '<input type="text" data-cal-status="' + idx + '" value="' + esc(row.status || '') + '" placeholder="Booked or Available" class="md:col-span-4 bg-surface border border-outline-strong px-sm py-xs font-mono text-mono-sm focus:border-accent focus:ring-0">' +
        '<label class="md:col-span-2 flex items-center gap-xs cursor-pointer"><input type="checkbox" data-cal-hi="' + idx + '"' + (row.highlight ? ' checked' : '') + ' class="border-outline-strong text-accent focus:ring-0"><span class="font-mono text-[11px] uppercase">Available</span></label>' +
        '<button type="button" data-cal-del="' + idx + '" class="md:col-span-1 text-error border border-error px-xs py-xs font-mono text-[11px] uppercase hover:bg-error hover:text-on-error">Del</button>';
      list.appendChild(div);
    });
    list.querySelectorAll('[data-cal-season]').forEach(function (i) { i.addEventListener('input', function () { data.calendar[parseInt(i.getAttribute('data-cal-season'), 10)].season = i.value; }); });
    list.querySelectorAll('[data-cal-status]').forEach(function (i) { i.addEventListener('input', function () { data.calendar[parseInt(i.getAttribute('data-cal-status'), 10)].status = i.value; }); });
    list.querySelectorAll('[data-cal-hi]').forEach(function (i) { i.addEventListener('change', function () { data.calendar[parseInt(i.getAttribute('data-cal-hi'), 10)].highlight = i.checked; }); });
    list.querySelectorAll('[data-cal-del]').forEach(function (b) {
      b.addEventListener('click', function () { data.calendar.splice(parseInt(b.getAttribute('data-cal-del'), 10), 1); renderCalendarAdmin(); });
    });
  }

  document.getElementById('add-calendar-btn').addEventListener('click', function () {
    data.calendar.push({ season: 'New Season 2027', status: 'Available', highlight: true });
    renderCalendarAdmin();
  });

  document.getElementById('save-home-btn').addEventListener('click', function () {
    data.homeHeader.eyebrow = document.getElementById('hh-eyebrow').value.trim();
    data.homeHeader.title = document.getElementById('hh-title').value.trim();
    data.homeHeader.subtitle = document.getElementById('hh-subtitle').value.trim();
    data.homeHeader.primaryBtn = document.getElementById('hh-btn1').value.trim();
    data.homeHeader.secondaryBtn = document.getElementById('hh-btn2').value.trim();
    persist('Home page & calendar saved');
  });

  // TAB 3: GALLERY
  var plateModal = document.getElementById('plate-modal');
  var plateForm = document.getElementById('plate-form');
  var editingPlateIndex = -1, pendingPlateImage = '';

  var hlModal = document.getElementById('hl-modal');
  var hlForm = document.getElementById('hl-form');
  var editingHlIndex = -1, pendingHlCover = '', pendingHlSlides = [];

  function renderHighlightsAdmin() {
    var list = document.getElementById('admin-highlights-list');
    if (!list) return;
    list.innerHTML = '';
    data.storyHighlights = data.storyHighlights || [];
    data.storyHighlights.forEach(function (hl, idx) {
      var slides = Array.isArray(hl.slides) ? hl.slides : [];
      var thumbsHtml = slides.slice(0, 5).map(function (s) {
        return '<img src="' + esc(studioApi.resolveAssetPath(s.image)) + '" alt="" class="w-10 h-10 object-cover border border-outline shrink-0">';
      }).join('');
      if (slides.length > 5) {
        thumbsHtml += '<span class="w-10 h-10 flex items-center justify-center bg-surface-container border border-outline font-mono text-[10px] text-on-surface-muted">+' + (slides.length - 5) + '</span>';
      }

      var card = document.createElement('div');
      card.className = 'bg-surface border border-outline p-md flex flex-col justify-between gap-md';
      card.innerHTML =
        '<div class="flex flex-col gap-sm">' +
        '<div class="flex items-center gap-md">' +
        '<img src="' + esc(studioApi.resolveAssetPath(hl.cover)) + '" alt="" class="w-12 h-12 object-cover shrink-0 border border-outline" style="border-radius:9999px;">' +
        '<div class="min-w-0 flex-1">' +
        '<h3 class="font-headline text-headline-md uppercase text-on-surface truncate">' + esc(hl.title) + '</h3>' +
        '<span class="font-mono text-mono-sm text-on-surface-muted uppercase">' + slides.length + ' Slides Inside</span>' +
        '</div></div>' +
        '<div class="flex flex-wrap gap-xs pt-xs border-t border-dotted border-outline">' + (thumbsHtml || '<span class="font-body text-body-md text-on-surface-muted">No slides yet</span>') + '</div>' +
        '</div>' +
        '<div class="flex gap-sm pt-xs border-t border-outline">' +
        '<button type="button" data-hl-edit="' + idx + '" class="flex-1 bg-primary text-on-primary py-xs px-sm font-label text-label-md uppercase tracking-widest hover:bg-accent">Edit Slides</button>' +
        '<button type="button" data-hl-del="' + idx + '" class="bg-surface text-error border border-error py-xs px-sm font-label text-label-md uppercase tracking-widest hover:bg-error hover:text-on-error">Delete</button>' +
        '</div>';
      list.appendChild(card);
    });

    list.querySelectorAll('[data-hl-edit]').forEach(function (b) {
      b.addEventListener('click', function () { openHlModal(parseInt(b.getAttribute('data-hl-edit'), 10)); });
    });
    list.querySelectorAll('[data-hl-del]').forEach(function (b) {
      b.addEventListener('click', function () {
        var idx = parseInt(b.getAttribute('data-hl-del'), 10);
        if (confirm('Delete highlight "' + data.storyHighlights[idx].title + '" and all its slides?')) {
          data.storyHighlights.splice(idx, 1);
          persist('Highlight deleted');
          renderHighlightsAdmin();
        }
      });
    });
  }

  function renderHlSlidesEditor() {
    var list = document.getElementById('hl-slides-list');
    document.getElementById('hl-slides-count').textContent = pendingHlSlides.length;
    list.innerHTML = '';
    if (!pendingHlSlides.length) {
      list.innerHTML = '<p class="font-body text-body-md text-on-surface-muted">No slides yet. Add images from Studio Library or upload from your device.</p>';
      return;
    }
    pendingHlSlides.forEach(function (s, idx) {
      var row = document.createElement('div');
      row.className = 'bg-surface-mat border border-outline p-sm flex items-center gap-md';
      row.innerHTML =
        '<img src="' + esc(studioApi.resolveAssetPath(s.image)) + '" alt="" class="w-16 h-16 object-cover border border-outline shrink-0">' +
        '<div class="flex-1 flex flex-col gap-xs min-w-0">' +
        '<span class="font-mono text-[10px] text-on-surface-muted uppercase">Slide ' + pad2(idx + 1) + '</span>' +
        '<input type="text" data-hls-cap="' + idx + '" value="' + esc(s.caption || '') + '" placeholder="Slide caption..." class="bg-surface border border-outline-strong px-sm py-xs font-body text-body-md focus:border-accent focus:ring-0">' +
        '</div>' +
        '<div class="flex items-center gap-xs shrink-0">' +
        '<button type="button" data-hls-rep="' + idx + '" class="bg-surface px-sm py-xs border border-outline-strong font-mono text-[10px] uppercase hover:bg-primary hover:text-on-primary">Replace</button>' +
        '<button type="button" data-hls-mv="' + idx + ':-1" class="bg-surface px-xs py-xs border border-outline-strong font-mono text-mono-sm">↑</button>' +
        '<button type="button" data-hls-mv="' + idx + ':1" class="bg-surface px-xs py-xs border border-outline-strong font-mono text-mono-sm">↓</button>' +
        '<button type="button" data-hls-del="' + idx + '" class="bg-surface text-error px-xs py-xs border border-error font-mono text-mono-sm">×</button>' +
        '</div>';
      list.appendChild(row);
    });
    list.querySelectorAll('[data-hls-cap]').forEach(function (i) {
      i.addEventListener('input', function () { pendingHlSlides[parseInt(i.getAttribute('data-hls-cap'), 10)].caption = i.value; });
    });
    list.querySelectorAll('[data-hls-rep]').forEach(function (b) {
      b.addEventListener('click', function () {
        var idx = parseInt(b.getAttribute('data-hls-rep'), 10);
        openMediaPicker(function (newPath) { pendingHlSlides[idx].image = newPath; renderHlSlidesEditor(); });
      });
    });
    list.querySelectorAll('[data-hls-mv]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-hls-mv').split(':'), idx = parseInt(p[0], 10), target = idx + parseInt(p[1], 10);
        if (target < 0 || target >= pendingHlSlides.length) return;
        var tmp = pendingHlSlides[idx];
        pendingHlSlides[idx] = pendingHlSlides[target];
        pendingHlSlides[target] = tmp;
        renderHlSlidesEditor();
      });
    });
    list.querySelectorAll('[data-hls-del]').forEach(function (b) {
      b.addEventListener('click', function () {
        pendingHlSlides.splice(parseInt(b.getAttribute('data-hls-del'), 10), 1);
        renderHlSlidesEditor();
      });
    });
  }

  function openHlModal(idx) {
    editingHlIndex = idx;
    var isNew = idx < 0;
    document.getElementById('hl-modal-heading').textContent = isNew ? 'Add New Highlight' : 'Edit Highlight';
    var hl = isNew
      ? { id: 'hl-' + Date.now(), title: '', cover: 'assets/images/courtyard-walk.png', slides: [] }
      : data.storyHighlights[idx];
    pendingHlCover = hl.cover;
    pendingHlSlides = Array.isArray(hl.slides) ? JSON.parse(JSON.stringify(hl.slides)) : [];
    document.getElementById('hl-form-cover').src = studioApi.resolveAssetPath(pendingHlCover);
    document.getElementById('hl-form-title').value = hl.title || '';
    renderHlSlidesEditor();
    hlModal.removeAttribute('hidden');
  }

  document.getElementById('add-hl-btn').addEventListener('click', function () { openHlModal(-1); });
  document.getElementById('hl-modal-close').addEventListener('click', function () { hlModal.setAttribute('hidden', ''); });
  document.getElementById('hl-form-cancel').addEventListener('click', function () { hlModal.setAttribute('hidden', ''); });
  document.getElementById('hl-choose-cover').addEventListener('click', function () {
    openMediaPicker(function (newPath) {
      pendingHlCover = newPath;
      document.getElementById('hl-form-cover').src = studioApi.resolveAssetPath(newPath);
    });
  });
  document.getElementById('hl-add-slide-lib').addEventListener('click', function () {
    openMediaPicker(function (newPath) {
      pendingHlSlides.push({ image: newPath, caption: document.getElementById('hl-form-title').value.trim() });
      renderHlSlidesEditor();
    });
  });
  document.getElementById('hl-upload-slides').addEventListener('change', function (e) {
    Array.prototype.slice.call(e.target.files || []).forEach(function (file) {
      var reader = new FileReader();
      reader.onload = function (ev) {
        var img = new Image();
        img.onload = function () {
          var maxDim = 1000, w = img.width, h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w >= h) { h = Math.round((h * maxDim) / w); w = maxDim; }
            else { w = Math.round((w * maxDim) / h); h = maxDim; }
          }
          var canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          canvas.getContext('2d').drawImage(img, 0, 0, w, h);
          pendingHlSlides.push({ image: canvas.toDataURL('image/jpeg', 0.78), caption: '' });
          renderHlSlidesEditor();
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  });
  hlForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var item = {
      id: editingHlIndex >= 0 ? data.storyHighlights[editingHlIndex].id : 'hl-' + Date.now(),
      title: document.getElementById('hl-form-title').value.trim(),
      cover: pendingHlCover,
      slides: pendingHlSlides.length ? pendingHlSlides : [{ image: pendingHlCover, caption: '' }]
    };
    if (editingHlIndex >= 0) data.storyHighlights[editingHlIndex] = item;
    else data.storyHighlights.push(item);
    hlModal.setAttribute('hidden', '');
    persist('Highlight saved');
    renderHighlightsAdmin();
  });

  function renderGallery() {
    renderHighlightsAdmin();
    var list = document.getElementById('admin-gallery-list');
    list.innerHTML = '';
    data.galleryPlates.forEach(function (plate, idx) {
      var card = document.createElement('div');
      card.className = 'bg-surface-mat border border-outline p-lg flex flex-col justify-between gap-md';
      card.innerHTML =
        '<div class="flex flex-col gap-sm">' +
        '<div class="aspect-[4/3] w-full overflow-hidden bg-surface-container"><img src="' + esc(studioApi.resolveAssetPath(plate.image)) + '" alt="" class="w-full h-full object-cover"></div>' +
        '<div class="flex items-baseline justify-between gap-sm border-t border-dotted border-outline pt-sm">' +
        '<h3 class="font-headline text-headline-md uppercase text-on-surface truncate">' + esc(plate.title) + '</h3>' +
        '<span class="font-mono text-mono-sm text-accent uppercase shrink-0">' + esc(plate.category) + '</span></div>' +
        '<p class="font-body text-body-md text-on-surface-muted">' + esc(plate.plateNumber) + ' — ' + esc(plate.location) + '</p></div>' +
        '<div class="flex flex-wrap items-center gap-xs pt-sm border-t border-outline">' +
        '<button type="button" data-edit-plate="' + idx + '" class="flex-1 bg-primary text-on-primary py-xs px-sm font-label text-label-md uppercase tracking-widest hover:bg-accent">Edit</button>' +
        '<button type="button" data-move-plate="' + idx + ':-1" class="bg-surface text-on-surface py-xs px-sm border border-outline-strong font-mono text-mono-sm">↑</button>' +
        '<button type="button" data-move-plate="' + idx + ':1" class="bg-surface text-on-surface py-xs px-sm border border-outline-strong font-mono text-mono-sm">↓</button>' +
        '<button type="button" data-del-plate="' + idx + '" class="bg-surface text-error py-xs px-sm border border-error font-label text-label-md uppercase tracking-widest hover:bg-error hover:text-on-error">Del</button></div>';
      list.appendChild(card);
    });
    list.querySelectorAll('[data-edit-plate]').forEach(function (b) {
      b.addEventListener('click', function () { openPlateModal(parseInt(b.getAttribute('data-edit-plate'), 10)); });
    });
    list.querySelectorAll('[data-move-plate]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-move-plate').split(':'), idx = parseInt(p[0], 10), target = idx + parseInt(p[1], 10);
        if (target < 0 || target >= data.galleryPlates.length) return;
        var tmp = data.galleryPlates[idx];
        data.galleryPlates[idx] = data.galleryPlates[target];
        data.galleryPlates[target] = tmp;
        persist('Gallery order updated');
        renderGallery();
      });
    });
    list.querySelectorAll('[data-del-plate]').forEach(function (b) {
      b.addEventListener('click', function () {
        var idx = parseInt(b.getAttribute('data-del-plate'), 10);
        if (confirm('Delete "' + data.galleryPlates[idx].title + '"?')) {
          data.galleryPlates.splice(idx, 1);
          persist('Plate removed');
          renderGallery();
        }
      });
    });
  }

  function openPlateModal(idx) {
    editingPlateIndex = idx;
    var isNew = idx < 0;
    document.getElementById('plate-modal-heading').textContent = isNew ? 'Add New Photo' : 'Edit Photo';
    var nextNum = pad2(data.galleryPlates.length + 1);
    var plate = isNew
      ? { id: 'plate-' + Date.now(), title: '', lightboxTitle: '', plateNumber: 'Photo ' + nextNum, meta: 'Photo ' + nextNum + ' / UDAIPUR / 35MM FILM', location: '', category: 'portraits', aspect: '3/4', image: 'assets/images/courtyard-walk.png' }
      : data.galleryPlates[idx];
    pendingPlateImage = plate.image;
    document.getElementById('plate-form-preview').src = studioApi.resolveAssetPath(pendingPlateImage);
    document.getElementById('pf-title').value = plate.title;
    document.getElementById('pf-number').value = plate.plateNumber;
    document.getElementById('pf-lightbox-title').value = plate.lightboxTitle;
    document.getElementById('pf-category').value = plate.category;
    document.getElementById('pf-aspect').value = plate.aspect || '3/4';
    document.getElementById('pf-location').value = plate.location;
    document.getElementById('pf-meta').value = plate.meta;
    plateModal.removeAttribute('hidden');
  }

  document.getElementById('add-plate-btn').addEventListener('click', function () { openPlateModal(-1); });
  document.getElementById('plate-modal-close').addEventListener('click', function () { plateModal.setAttribute('hidden', ''); });
  document.getElementById('plate-form-cancel').addEventListener('click', function () { plateModal.setAttribute('hidden', ''); });
  document.getElementById('plate-choose-img').addEventListener('click', function () {
    openMediaPicker(function (newPath) {
      pendingPlateImage = newPath;
      document.getElementById('plate-form-preview').src = studioApi.resolveAssetPath(newPath);
    });
  });
  plateForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var item = {
      id: editingPlateIndex >= 0 ? data.galleryPlates[editingPlateIndex].id : 'plate-' + Date.now(),
      title: document.getElementById('pf-title').value.trim(),
      plateNumber: document.getElementById('pf-number').value.trim(),
      lightboxTitle: document.getElementById('pf-lightbox-title').value.trim(),
      category: document.getElementById('pf-category').value,
      aspect: document.getElementById('pf-aspect').value,
      location: document.getElementById('pf-location').value.trim(),
      meta: document.getElementById('pf-meta').value.trim(),
      image: pendingPlateImage,
      alt: document.getElementById('pf-title').value.trim()
    };
    if (editingPlateIndex >= 0) data.galleryPlates[editingPlateIndex] = item;
    else data.galleryPlates.push(item);
    plateModal.setAttribute('hidden', '');
    persist('Gallery plate saved');
    renderGallery();
  });

  // TAB 4: STORIES
  var storyModal = document.getElementById('story-modal');
  var storyForm = document.getElementById('story-form');
  var editingStoryIndex = -1, pendingStoryImage = '', pendingStoryCollage = [], pendingStoryDays = [];

  function renderStoryDaysEditor() {
    var list = document.getElementById('sf-days-list');
    var countEl = document.getElementById('sf-days-count');
    if (countEl) countEl.textContent = pendingStoryDays.length;
    if (!list) return;
    list.innerHTML = '';
    if (!pendingStoryDays.length) {
      list.innerHTML = '<p class="font-body text-body-md text-on-surface-muted">No days added. Click + Add Day to add Day 01, Day 02, etc.</p>';
      return;
    }
    pendingStoryDays.forEach(function (d, idx) {
      var row = document.createElement('div');
      row.className = 'bg-surface border border-outline p-sm grid grid-cols-1 sm:grid-cols-12 gap-sm items-center';
      row.innerHTML =
        '<input type="text" data-day-label="' + idx + '" value="' + esc(d.label || '') + '" placeholder="Day ' + pad2(idx + 1) + '" class="sm:col-span-3 bg-surface border border-outline-strong px-sm py-xs font-mono text-mono-sm focus:border-accent focus:ring-0">' +
        '<input type="text" data-day-text="' + idx + '" value="' + esc(d.text || '') + '" placeholder="e.g. Haldi morning &amp; Mehendi courtyard" class="sm:col-span-7 bg-surface border border-outline-strong px-sm py-xs font-body text-body-md focus:border-accent focus:ring-0">' +
        '<button type="button" data-day-del="' + idx + '" class="sm:col-span-2 text-error border border-error px-sm py-xs font-mono text-[11px] uppercase hover:bg-error hover:text-on-error">Remove</button>';
      list.appendChild(row);
    });
    list.querySelectorAll('[data-day-label]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        pendingStoryDays[parseInt(inp.getAttribute('data-day-label'), 10)].label = inp.value;
      });
    });
    list.querySelectorAll('[data-day-text]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        pendingStoryDays[parseInt(inp.getAttribute('data-day-text'), 10)].text = inp.value;
      });
    });
    list.querySelectorAll('[data-day-del]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        pendingStoryDays.splice(parseInt(btn.getAttribute('data-day-del'), 10), 1);
        renderStoryDaysEditor();
      });
    });
  }

  document.getElementById('sf-add-day-btn').addEventListener('click', function () {
    pendingStoryDays.push({ label: 'Day ' + pad2(pendingStoryDays.length + 1), text: '' });
    renderStoryDaysEditor();
  });

  function renderStoryCollageEditor() {
    var list = document.getElementById('sf-collage-list');
    document.getElementById('sf-collage-count').textContent = pendingStoryCollage.length;
    list.innerHTML = '';
    pendingStoryCollage.forEach(function (item, idx) {
      var isSideBySide = item.layout === 'diptych' || item.layout === 'stagger';
      var row = document.createElement('div');
      row.className = 'bg-surface-mat border border-outline p-md flex gap-md items-start';
      row.innerHTML =
        '<div class="w-24 h-24 shrink-0 bg-surface-container border border-outline overflow-hidden"><img src="' + esc(studioApi.resolveAssetPath(item.image)) + '" alt="" class="w-full h-full object-cover"></div>' +
        '<div class="flex-1 flex flex-col gap-xs min-w-0">' +
        '<div class="flex items-center justify-between gap-xs"><span class="font-mono text-mono-sm text-on-surface-muted uppercase">Plate ' + pad2(idx + 1) + '</span>' +
        '<div class="flex items-center gap-xs">' +
        '<button type="button" data-col-replace="' + idx + '" class="bg-surface px-xs border border-outline-strong font-mono text-[10px] uppercase hover:bg-primary hover:text-on-primary">Replace</button>' +
        '<button type="button" data-col-move="' + idx + ':-1" class="bg-surface px-xs border border-outline-strong font-mono text-mono-sm">↑</button>' +
        '<button type="button" data-col-move="' + idx + ':1" class="bg-surface px-xs border border-outline-strong font-mono text-mono-sm">↓</button>' +
        '<button type="button" data-col-del="' + idx + '" class="bg-surface text-error px-xs border border-error font-mono text-mono-sm">×</button></div></div>' +
        '<select data-col-layout="' + idx + '" class="bg-surface border border-outline-strong px-sm py-xs font-body text-body-md focus:border-accent focus:ring-0">' +
        '<option value="full"' + (!isSideBySide ? ' selected' : '') + '>Full Width (1 Column)</option>' +
        '<option value="diptych"' + (isSideBySide ? ' selected' : '') + '>Side-by-Side Attached (2 Columns)</option></select>' +
        '<input type="text" data-col-cap="' + idx + '" value="' + esc(item.caption || '') + '" placeholder="Lightbox caption..." class="bg-surface border border-outline-strong px-sm py-xs font-body text-body-md focus:border-accent focus:ring-0"></div>';
      list.appendChild(row);
    });
    list.querySelectorAll('[data-col-replace]').forEach(function (b) {
      b.addEventListener('click', function () {
        var idx = parseInt(b.getAttribute('data-col-replace'), 10);
        openMediaPicker(function (newPath) { pendingStoryCollage[idx].image = newPath; renderStoryCollageEditor(); });
      });
    });
    list.querySelectorAll('[data-col-layout]').forEach(function (s) {
      s.addEventListener('change', function () { pendingStoryCollage[parseInt(s.getAttribute('data-col-layout'), 10)].layout = s.value; });
    });
    list.querySelectorAll('[data-col-cap]').forEach(function (i) {
      i.addEventListener('input', function () { pendingStoryCollage[parseInt(i.getAttribute('data-col-cap'), 10)].caption = i.value; });
    });
    list.querySelectorAll('[data-col-move]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-col-move').split(':'), idx = parseInt(p[0], 10), target = idx + parseInt(p[1], 10);
        if (target < 0 || target >= pendingStoryCollage.length) return;
        var tmp = pendingStoryCollage[idx];
        pendingStoryCollage[idx] = pendingStoryCollage[target];
        pendingStoryCollage[target] = tmp;
        renderStoryCollageEditor();
      });
    });
    list.querySelectorAll('[data-col-del]').forEach(function (b) {
      b.addEventListener('click', function () {
        pendingStoryCollage.splice(parseInt(b.getAttribute('data-col-del'), 10), 1);
        renderStoryCollageEditor();
      });
    });
  }

  document.getElementById('sf-collage-add-lib').addEventListener('click', function () {
    openMediaPicker(function (newPath) {
      pendingStoryCollage.push({ image: newPath, layout: 'diptych', caption: '' });
      renderStoryCollageEditor();
    });
  });
  document.getElementById('sf-collage-upload').addEventListener('change', function (e) {
    Array.prototype.slice.call(e.target.files || []).forEach(function (file) {
      var reader = new FileReader();
      reader.onload = function (ev) {
        var img = new Image();
        img.onload = function () {
          var maxDim = 1000, w = img.width, h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w >= h) { h = Math.round((h * maxDim) / w); w = maxDim; }
            else { w = Math.round((w * maxDim) / h); h = maxDim; }
          }
          var canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          canvas.getContext('2d').drawImage(img, 0, 0, w, h);
          pendingStoryCollage.push({ image: canvas.toDataURL('image/jpeg', 0.78), layout: 'diptych', caption: '' });
          renderStoryCollageEditor();
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  });

  function renderStories() {
    var list = document.getElementById('admin-stories-list');
    list.innerHTML = '';
    data.stories.forEach(function (story, idx) {
      var colCount = Array.isArray(story.collage) ? story.collage.length : 0;
      var row = document.createElement('div');
      row.className = 'bg-surface-mat border border-outline p-lg grid grid-cols-1 md:grid-cols-12 gap-lg items-center';
      row.innerHTML =
        '<div class="md:col-span-3 aspect-[4/3] w-full overflow-hidden bg-surface-container"><img src="' + esc(studioApi.resolveAssetPath(story.image)) + '" alt="" class="w-full h-full object-cover"></div>' +
        '<div class="md:col-span-6 flex flex-col gap-xs"><div class="flex flex-wrap items-center gap-sm">' +
        (story.featured ? '<span class="bg-accent text-on-accent px-sm py-xs font-mono text-[10px] uppercase">Featured</span>' : '') +
        '<span class="font-mono text-mono-sm text-on-surface-muted uppercase">' + esc(story.date) + ' / ' + colCount + ' Collage Photos</span></div>' +
        '<h3 class="font-headline text-headline-md uppercase text-on-surface">' + esc(story.couple) + ' — ' + esc(story.city) + '</h3>' +
        '<p class="font-body text-body-md text-on-surface-muted line-clamp-2">' + esc(story.summary) + '</p></div>' +
        '<div class="md:col-span-3 flex flex-wrap md:justify-end gap-sm">' +
        '<a href="story.html?story=' + encodeURIComponent(story.id) + '" class="bg-surface text-on-surface py-sm px-md border border-outline-strong font-label text-label-md uppercase tracking-widest hover:bg-surface-container">View</a>' +
        '<button type="button" data-edit-story="' + idx + '" class="bg-primary text-on-primary py-sm px-md font-label text-label-md uppercase tracking-widest hover:bg-accent">Edit</button>' +
        '<button type="button" data-del-story="' + idx + '" class="bg-surface text-error py-sm px-md border border-error font-label text-label-md uppercase tracking-widest hover:bg-error hover:text-on-error">Delete</button></div>';
      list.appendChild(row);
    });
    list.querySelectorAll('[data-edit-story]').forEach(function (b) {
      b.addEventListener('click', function () { openStoryModal(parseInt(b.getAttribute('data-edit-story'), 10)); });
    });
    list.querySelectorAll('[data-del-story]').forEach(function (b) {
      b.addEventListener('click', function () {
        var idx = parseInt(b.getAttribute('data-del-story'), 10);
        if (data.stories.length <= 1) { alert('At least one story must remain.'); return; }
        if (confirm('Delete story "' + data.stories[idx].couple + '"?')) {
          data.stories.splice(idx, 1);
          if (!data.stories.some(function (s) { return s.featured; })) data.stories[0].featured = true;
          persist('Story deleted');
          renderStories();
        }
      });
    });
  }

  function openStoryModal(idx) {
    editingStoryIndex = idx;
    var isNew = idx < 0;
    document.getElementById('story-modal-heading').textContent = isNew ? 'Add New Story' : 'Edit Story';
    var st = isNew
      ? { id: 'story-' + Date.now(), featured: false, couple: '', city: '', date: '', location: '', platesCount: '64 Photos', summary: '', essay: '', days: [], day1: '', day2: '', filmStock: 'Kodak Portra 400', image: 'assets/images/courtyard-walk.png', collage: [] }
      : data.stories[idx];
    pendingStoryImage = st.image;
    pendingStoryCollage = Array.isArray(st.collage) ? JSON.parse(JSON.stringify(st.collage)) : [];
    pendingStoryDays = JSON.parse(JSON.stringify(studioApi.getStoryDays(st)));
    renderStoryCollageEditor();
    renderStoryDaysEditor();
    document.getElementById('story-form-preview').src = studioApi.resolveAssetPath(pendingStoryImage);
    document.getElementById('sf-featured').checked = !!st.featured;
    document.getElementById('sf-couple').value = st.couple;
    document.getElementById('sf-city').value = st.city;
    document.getElementById('sf-date').value = st.date;
    document.getElementById('sf-location').value = st.location;
    document.getElementById('sf-plates').value = st.platesCount;
    document.getElementById('sf-summary').value = st.summary;
    document.getElementById('sf-essay').value = st.essay;
    document.getElementById('sf-film').value = st.filmStock || '';
    storyModal.removeAttribute('hidden');
  }

  document.getElementById('add-story-btn').addEventListener('click', function () { openStoryModal(-1); });
  document.getElementById('story-modal-close').addEventListener('click', function () { storyModal.setAttribute('hidden', ''); });
  document.getElementById('story-form-cancel').addEventListener('click', function () { storyModal.setAttribute('hidden', ''); });
  document.getElementById('story-choose-img').addEventListener('click', function () {
    openMediaPicker(function (newPath) {
      pendingStoryImage = newPath;
      document.getElementById('story-form-preview').src = studioApi.resolveAssetPath(newPath);
    });
  });
  storyForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var isFeatured = document.getElementById('sf-featured').checked;
    if (isFeatured) data.stories.forEach(function (s) { s.featured = false; });
    var date = document.getElementById('sf-date').value.trim();
    var loc = document.getElementById('sf-location').value.trim();
    var plates = document.getElementById('sf-plates').value.trim();
    var couple = document.getElementById('sf-couple').value.trim();
    var cleanDays = pendingStoryDays
      .map(function (d, i) {
        return {
          label: (d.label || '').trim() || ('Day ' + pad2(i + 1)),
          text: (d.text || '').trim()
        };
      })
      .filter(function (d) { return d.text.length > 0; });
    var item = {
      id: editingStoryIndex >= 0 ? data.stories[editingStoryIndex].id : couple.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now(),
      featured: isFeatured,
      couple: couple,
      city: document.getElementById('sf-city').value.trim(),
      date: date,
      location: loc,
      platesCount: plates,
      meta: (date + ' / ' + loc + ' / ' + plates).toUpperCase(),
      summary: document.getElementById('sf-summary').value.trim(),
      essay: document.getElementById('sf-essay').value.trim(),
      days: cleanDays,
      day1: cleanDays[0] ? cleanDays[0].text : '',
      day2: cleanDays[1] ? cleanDays[1].text : '',
      filmStock: document.getElementById('sf-film').value.trim(),
      image: pendingStoryImage,
      alt: couple,
      collage: pendingStoryCollage.length ? pendingStoryCollage : [{ image: pendingStoryImage, layout: 'full', caption: '' }]
    };
    if (editingStoryIndex >= 0) data.stories[editingStoryIndex] = item;
    else data.stories.push(item);
    if (!data.stories.some(function (s) { return s.featured; })) data.stories[0].featured = true;
    storyModal.setAttribute('hidden', '');
    persist('Story saved');
    renderStories();
  });

  // TAB 5: ABOUT PAGE
  function renderAboutAdmin() {
    var ab = data.aboutPage;
    var sp = data.aboutFrame.studioPortrait;
    document.getElementById('ab-portrait-img').src = studioApi.resolveAssetPath(sp.image);
    document.getElementById('ab-portrait-name').value = sp.name || '';
    document.getElementById('ab-portrait-role').value = sp.role || '';
    document.getElementById('ab-index-label').value = ab.indexLabel || '';
    document.getElementById('ab-est-label').value = ab.estLabel || '';
    document.getElementById('ab-subtitle').value = ab.subtitle || '';
    document.getElementById('ab-bio-heading').value = ab.bioHeading || '';
    document.getElementById('ab-bio-p1').value = ab.bioParagraph1 || '';
    document.getElementById('ab-bio-p2').value = ab.bioParagraph2 || '';
    document.getElementById('ab-comm-period').value = ab.commissionsPeriod || '';

    var statsEl = document.getElementById('ab-stats-list');
    statsEl.innerHTML = '';
    (ab.stats || []).forEach(function (st, idx) {
      var box = document.createElement('div');
      box.className = 'bg-surface border border-outline p-md flex flex-col gap-xs';
      box.innerHTML =
        '<input type="text" data-ab-sv="' + idx + '" value="' + esc(st.value || '') + '" class="bg-surface border border-outline-strong px-sm py-xs font-display text-headline-md focus:border-accent focus:ring-0">' +
        '<input type="text" data-ab-sl="' + idx + '" value="' + esc(st.label || '') + '" class="bg-surface border border-outline-strong px-sm py-xs font-mono text-mono-sm focus:border-accent focus:ring-0">';
      statsEl.appendChild(box);
    });
    statsEl.querySelectorAll('[data-ab-sv]').forEach(function (i) { i.addEventListener('input', function () { ab.stats[parseInt(i.getAttribute('data-ab-sv'), 10)].value = i.value; }); });
    statsEl.querySelectorAll('[data-ab-sl]').forEach(function (i) { i.addEventListener('input', function () { ab.stats[parseInt(i.getAttribute('data-ab-sl'), 10)].label = i.value; }); });

    var commEl = document.getElementById('ab-comm-list');
    commEl.innerHTML = '';
    (ab.commissions || []).forEach(function (cm, idx) {
      var card = document.createElement('div');
      card.className = 'bg-surface border border-outline p-md flex flex-col gap-xs';
      card.innerHTML =
        '<div class="flex items-center justify-between gap-xs"><input type="text" data-ab-cm="' + idx + ':number" value="' + esc(cm.number || '') + '" class="w-16 bg-surface border border-outline-strong px-xs py-xs font-mono text-mono-sm">' +
        '<button type="button" data-ab-cm-del="' + idx + '" class="text-error border border-error px-xs py-xs font-mono text-[10px] uppercase hover:bg-error hover:text-on-error">Delete</button></div>' +
        '<input type="text" data-ab-cm="' + idx + ':title" value="' + esc(cm.title || '') + '" class="bg-surface border border-outline-strong px-sm py-xs font-body text-body-md">' +
        '<textarea rows="3" data-ab-cm="' + idx + ':description" class="bg-surface border border-outline-strong px-sm py-xs font-body text-body-md">' + esc(cm.description || '') + '</textarea>' +
        '<div class="grid grid-cols-2 gap-xs"><input type="text" data-ab-cm="' + idx + ':price" value="' + esc(cm.price || '') + '" class="bg-surface border border-outline-strong px-sm py-xs font-mono text-mono-sm">' +
        '<select data-ab-cm="' + idx + ':scope" class="bg-surface border border-outline-strong px-xs py-xs font-body text-body-md">' +
        '<option value="weekend"' + (cm.scope === 'weekend' ? ' selected' : '') + '>Full Celebration</option>' +
        '<option value="single"' + (cm.scope === 'single' ? ' selected' : '') + '>Wedding Day</option>' +
        '<option value="intimate"' + (cm.scope === 'intimate' ? ' selected' : '') + '>Monograph / Intimate</option></select></div>';
      commEl.appendChild(card);
    });
    commEl.querySelectorAll('[data-ab-cm]').forEach(function (el) {
      var handler = function () { var p = el.getAttribute('data-ab-cm').split(':'); ab.commissions[parseInt(p[0], 10)][p[1]] = el.value; };
      el.addEventListener('input', handler);
      el.addEventListener('change', handler);
    });
    commEl.querySelectorAll('[data-ab-cm-del]').forEach(function (b) {
      b.addEventListener('click', function () { ab.commissions.splice(parseInt(b.getAttribute('data-ab-cm-del'), 10), 1); renderAboutAdmin(); });
    });

    var faqEl = document.getElementById('ab-faq-list');
    faqEl.innerHTML = '';
    (ab.faqs || []).forEach(function (fq, idx) {
      var row = document.createElement('div');
      row.className = 'bg-surface border border-outline p-md flex flex-col gap-xs';
      row.innerHTML =
        '<div class="flex items-center justify-between gap-sm"><input type="text" data-ab-fq="' + idx + ':question" value="' + esc(fq.question || '') + '" class="flex-1 bg-surface border border-outline-strong px-sm py-xs font-body text-body-md">' +
        '<button type="button" data-ab-fq-del="' + idx + '" class="text-error border border-error px-sm py-xs font-mono text-[10px] uppercase hover:bg-error hover:text-on-error">Delete</button></div>' +
        '<textarea rows="2" data-ab-fq="' + idx + ':answer" class="bg-surface border border-outline-strong px-sm py-xs font-body text-body-md">' + esc(fq.answer || '') + '</textarea>';
      faqEl.appendChild(row);
    });
    faqEl.querySelectorAll('[data-ab-fq]').forEach(function (el) {
      el.addEventListener('input', function () { var p = el.getAttribute('data-ab-fq').split(':'); ab.faqs[parseInt(p[0], 10)][p[1]] = el.value; });
    });
    faqEl.querySelectorAll('[data-ab-fq-del]').forEach(function (b) {
      b.addEventListener('click', function () { ab.faqs.splice(parseInt(b.getAttribute('data-ab-fq-del'), 10), 1); renderAboutAdmin(); });
    });
  }

  document.getElementById('ab-portrait-btn').addEventListener('click', function () {
    openMediaPicker(function (newPath) {
      data.aboutFrame.studioPortrait.image = newPath;
      document.getElementById('ab-portrait-img').src = studioApi.resolveAssetPath(newPath);
      persist('Portrait updated');
    });
  });
  document.getElementById('ab-add-comm').addEventListener('click', function () {
    data.aboutPage.commissions.push({ number: pad2(data.aboutPage.commissions.length + 1), title: 'New Package', description: '', price: 'From ₹', scope: 'weekend' });
    renderAboutAdmin();
  });
  document.getElementById('ab-add-faq').addEventListener('click', function () {
    data.aboutPage.faqs.push({ question: '', answer: '' });
    renderAboutAdmin();
  });
  document.getElementById('save-about-btn').addEventListener('click', function () {
    data.aboutFrame.studioPortrait.name = document.getElementById('ab-portrait-name').value.trim();
    data.aboutFrame.studioPortrait.role = document.getElementById('ab-portrait-role').value.trim();
    data.aboutPage.indexLabel = document.getElementById('ab-index-label').value.trim();
    data.aboutPage.estLabel = document.getElementById('ab-est-label').value.trim();
    data.aboutPage.subtitle = document.getElementById('ab-subtitle').value.trim();
    data.aboutPage.bioHeading = document.getElementById('ab-bio-heading').value.trim();
    data.aboutPage.bioParagraph1 = document.getElementById('ab-bio-p1').value.trim();
    data.aboutPage.bioParagraph2 = document.getElementById('ab-bio-p2').value.trim();
    data.aboutPage.commissionsPeriod = document.getElementById('ab-comm-period').value.trim();
    persist('About page saved');
  });

  // TAB 6: ENQUIRE & INBOX
  function renderEnquireAdmin() {
    var eq = data.enquirePage || {};
    document.getElementById('eq-title').value = eq.title || '';
    document.getElementById('eq-badge').value = eq.statusBadge || '';
    document.getElementById('eq-subtitle').value = eq.subtitle || '';
    document.getElementById('eq-email').value = eq.email || '';
    document.getElementById('eq-phone').value = eq.phone || '';
    document.getElementById('eq-note').value = eq.consultationNote || '';

    var inbox = document.getElementById('enquiries-inbox');
    inbox.innerHTML = '';
    var list = data.enquiries || [];
    if (!list.length) {
      inbox.innerHTML = '<p class="font-body text-body-md text-on-surface-muted">No enquiries submitted yet. Submissions from the Enquire page will appear here automatically.</p>';
      return;
    }
    list.forEach(function (item, idx) {
      var card = document.createElement('div');
      card.className = 'bg-surface border border-outline p-md flex flex-col gap-xs';
      card.innerHTML =
        '<div class="flex flex-wrap items-center justify-between gap-sm border-b border-dotted border-outline pb-xs">' +
        '<div class="flex items-center gap-sm"><span class="font-headline text-headline-md uppercase text-on-surface">' + esc(item.couple) + '</span>' +
        '<span class="px-xs py-xs font-mono text-[10px] uppercase ' + (item.status === 'Replied' ? 'bg-success text-on-success' : 'bg-accent text-on-accent') + '">' + esc(item.status) + '</span></div>' +
        '<div class="flex items-center gap-xs"><span class="font-mono text-mono-sm text-on-surface-muted">' + esc(item.createdAt) + '</span>' +
        '<button type="button" data-eq-toggle="' + idx + '" class="bg-surface px-sm py-xs border border-outline-strong font-mono text-[10px] uppercase hover:bg-primary hover:text-on-primary">Mark ' + (item.status === 'Replied' ? 'New' : 'Replied') + '</button>' +
        '<button type="button" data-eq-del="' + idx + '" class="text-error border border-error px-sm py-xs font-mono text-[10px] uppercase hover:bg-error hover:text-on-error">Delete</button></div></div>' +
        '<div class="font-mono text-mono-sm text-on-surface-muted">' + esc(item.date) + ' — ' + esc(item.venue) + ' (' + esc(item.scope) + ')</div>' +
        '<div class="font-mono text-mono-sm text-accent">' + esc(item.email) + '</div>' +
        (item.notes ? '<p class="font-body text-body-md text-on-surface pt-xs">' + esc(item.notes) + '</p>' : '');
      inbox.appendChild(card);
    });
    inbox.querySelectorAll('[data-eq-toggle]').forEach(function (b) {
      b.addEventListener('click', function () {
        var idx = parseInt(b.getAttribute('data-eq-toggle'), 10);
        data.enquiries[idx].status = data.enquiries[idx].status === 'Replied' ? 'New' : 'Replied';
        persist('Enquiry status updated');
        renderEnquireAdmin();
      });
    });
    inbox.querySelectorAll('[data-eq-del]').forEach(function (b) {
      b.addEventListener('click', function () {
        data.enquiries.splice(parseInt(b.getAttribute('data-eq-del'), 10), 1);
        persist('Enquiry deleted');
        renderEnquireAdmin();
      });
    });
  }

  document.getElementById('save-enquire-btn').addEventListener('click', function () {
    data.enquirePage.title = document.getElementById('eq-title').value.trim();
    data.enquirePage.statusBadge = document.getElementById('eq-badge').value.trim();
    data.enquirePage.subtitle = document.getElementById('eq-subtitle').value.trim();
    data.enquirePage.email = document.getElementById('eq-email').value.trim();
    data.enquirePage.phone = document.getElementById('eq-phone').value.trim();
    data.enquirePage.consultationNote = document.getElementById('eq-note').value.trim();
    persist('Enquire settings saved');
  });

  // TAB 7: BACKUP & RESET
  document.getElementById('export-json-btn').addEventListener('click', function () {
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'azit-manikpuri-studio-backup.json';
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById('import-json-input').addEventListener('change', function (e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function (ev) {
      try {
        var imported = JSON.parse(ev.target.result);
        if (!imported.homeFrames || !imported.galleryPlates || !imported.stories) throw new Error('Invalid backup');
        data = imported;
        persist('Backup imported');
        renderHomeAdmin();
        renderGallery();
        renderStories();
        renderAboutAdmin();
        renderEnquireAdmin();
      } catch (err) {
        alert('Import failed: ' + err.message);
      }
    };
    reader.readAsText(file);
  });

  document.getElementById('reset-all-btn').addEventListener('click', function () {
    if (confirm('Reset all pages back to default 2026–2027 Indian Wedding prototype?')) {
      data = studioApi.resetData();
      updateCounts();
      renderAnalytics();
      renderHomeAdmin();
      renderGallery();
      renderStories();
      renderAboutAdmin();
      renderEnquireAdmin();
      showToast('Reset to original prototype');
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!mediaModal.hasAttribute('hidden')) closeMediaPicker();
    else if (hlModal && !hlModal.hasAttribute('hidden')) hlModal.setAttribute('hidden', '');
    else if (!plateModal.hasAttribute('hidden')) plateModal.setAttribute('hidden', '');
    else if (!storyModal.hasAttribute('hidden')) storyModal.setAttribute('hidden', '');
  });

  updateCounts();
  renderAnalytics();
  renderHomeAdmin();
  renderGallery();
  renderStories();
  renderAboutAdmin();
  renderEnquireAdmin();
})();
