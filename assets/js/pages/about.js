/**
 * AZIT MANIKPURI — About Page Controller
 * Hydrates studio portrait, bio, stats, commission packages, and interactive FAQs.
 */
(function () {
  'use strict';

  var studioApi = window.AzitStudio;
  if (!studioApi) return;

  studioApi.trackPageView('About');
  var studio = studioApi.getData();

  var sp = studio.aboutFrame && studio.aboutFrame.studioPortrait;
  if (sp) {
    var imgEl = document.getElementById('about-portrait-img');
    var nameEl = document.getElementById('about-portrait-name');
    var roleEl = document.getElementById('about-portrait-role');
    if (imgEl && sp.image) imgEl.src = studioApi.resolveAssetPath(sp.image);
    if (nameEl && sp.name) {
      if (sp.name.toLowerCase() === 'azit manikpuri') {
        nameEl.innerHTML = 'AZIT <span class="brand-cursive">Manikpuri</span>';
      } else {
        nameEl.textContent = sp.name;
      }
    }
    if (roleEl && sp.role) roleEl.textContent = sp.role;
  }

  var ab = studio.aboutPage;
  if (ab) {
    var setTxt = function (id, val) {
      var el = document.getElementById(id);
      if (el && val !== undefined) el.textContent = val;
    };
    setTxt('about-index-label', ab.indexLabel);
    setTxt('about-est-label', ab.estLabel);
    setTxt('about-subtitle', ab.subtitle);
    setTxt('about-bio-heading', ab.bioHeading);
    setTxt('about-bio-p1', ab.bioParagraph1);
    setTxt('about-bio-p2', ab.bioParagraph2);
    setTxt('about-comm-period', ab.commissionsPeriod);

    var statsGrid = document.getElementById('about-stats-grid');
    if (statsGrid && Array.isArray(ab.stats)) {
      statsGrid.innerHTML = '';
      ab.stats.forEach(function (st) {
        var div = document.createElement('div');
        div.className = 'flex flex-col gap-xs';
        div.innerHTML =
          '<span class="font-display text-display-md text-on-surface tabular-nums">' + studioApi.escapeHtml(st.value) + '</span>' +
          '<span class="font-mono text-mono-sm text-on-surface-muted uppercase">' + studioApi.escapeHtml(st.label) + '</span>';
        statsGrid.appendChild(div);
      });
    }

    var commGrid = document.getElementById('about-comm-grid');
    if (commGrid && Array.isArray(ab.commissions)) {
      commGrid.innerHTML = '';
      ab.commissions.forEach(function (cm) {
        var a = document.createElement('a');
        a.href = 'enquire.html?scope=' + encodeURIComponent(cm.scope || 'weekend');
        a.className = 'group bg-surface p-xl border border-outline rounded-none flex flex-col justify-between gap-lg transition-colors duration-state-change hover:border-outline-strong';
        a.innerHTML =
          '<div class="flex flex-col gap-sm">' +
            '<div class="flex items-center justify-between border-b border-dotted border-outline pb-sm">' +
              '<h3 class="font-headline text-headline-md uppercase text-on-surface">' + studioApi.escapeHtml(cm.title) + '</h3>' +
              '<span class="font-mono text-mono-sm text-on-surface-muted uppercase">' + studioApi.escapeHtml(cm.number) + '</span>' +
            '</div>' +
            '<p class="font-body text-body-md text-on-surface-muted">' + studioApi.escapeHtml(cm.description) + '</p>' +
          '</div>' +
          '<div class="flex items-center justify-between">' +
            '<span class="font-mono text-mono-sm text-on-surface uppercase tabular-nums">' + studioApi.escapeHtml(cm.price) + '</span>' +
            '<span class="font-mono text-mono-sm text-on-surface-muted group-hover:text-accent uppercase transition-colors duration-state-change">Request →</span>' +
          '</div>';
        commGrid.appendChild(a);
      });
    }

    var faqList = document.getElementById('about-faq-list');
    if (faqList && Array.isArray(ab.faqs)) {
      faqList.innerHTML = '';
      ab.faqs.forEach(function (fq) {
        var item = document.createElement('div');
        item.className = 'border-b border-outline';
        item.innerHTML =
          '<button type="button" aria-expanded="false" class="faq-btn w-full flex items-center justify-between py-md text-left">' +
            '<span class="font-title text-title-md text-on-surface">' + studioApi.escapeHtml(fq.question) + '</span>' +
            '<span class="material-symbols-outlined text-title-md text-on-surface-muted">add</span>' +
          '</button>' +
          '<div hidden class="faq-panel pb-md">' +
            '<p class="font-body text-body-md text-on-surface-muted">' + studioApi.escapeHtml(fq.answer) + '</p>' +
          '</div>';
        faqList.appendChild(item);
      });
    }
  }

  document.querySelectorAll('.faq-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panel = btn.nextElementSibling;
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      var faqIcon = btn.querySelector('.material-symbols-outlined');
      if (faqIcon) faqIcon.textContent = expanded ? 'add' : 'remove';
      if (expanded) panel.setAttribute('hidden', '');
      else panel.removeAttribute('hidden');
    });
  });
})();
