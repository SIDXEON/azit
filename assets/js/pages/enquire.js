/**
 * AZIT MANIKPURI — Enquire Page Controller
 * Hydrates copy, availability calendar, direct contact, and enquiry submission flow.
 */
(function () {
  'use strict';

  var studioApi = window.AzitStudio;
  if (!studioApi) return;

  studioApi.trackPageView('Enquire');
  var studio = studioApi.getData();

  var form = document.getElementById('enquiry-form');
  var confirmation = document.getElementById('enquiry-confirmation');
  var confirmHeading = document.getElementById('confirmation-heading');
  var confirmDetail = document.getElementById('confirmation-detail');
  var resetBtn = document.getElementById('enquiry-reset');

  var params = new URLSearchParams(window.location.search);
  var scopeParam = params.get('scope');
  var refParam = params.get('ref');
  if (scopeParam) {
    var scopeSelect = document.getElementById('field-scope');
    if (scopeSelect) scopeSelect.value = scopeParam;
  }
  if (refParam) {
    var notesEl = document.getElementById('field-notes');
    if (notesEl) notesEl.value = 'Inspired by story: ' + refParam + '\n';
  }

  var eq = studio.enquirePage;
  if (eq) {
    var setTxt = function (id, val) {
      var el = document.getElementById(id);
      if (el && val !== undefined) el.textContent = val;
    };
    setTxt('enquire-badge', eq.statusBadge);
    setTxt('enquire-title', eq.title);
    setTxt('enquire-subtitle', eq.subtitle);
    setTxt('enquire-phone', eq.phone);
    setTxt('enquire-note', eq.consultationNote);
    var emailEl = document.getElementById('enquire-email');
    if (emailEl && eq.email) {
      emailEl.textContent = eq.email;
      emailEl.href = 'mailto:' + eq.email;
    }
  }

  var calList = document.getElementById('enquire-calendar-list');
  if (calList && Array.isArray(studio.calendar)) {
    calList.innerHTML = '';
    studio.calendar.forEach(function (row) {
      var div = document.createElement('div');
      div.className = 'azit-cal-row';
      var badgeClass = row.highlight ? 'is-highlight' : (/date|left|limited/i.test(row.status || '') ? 'is-limited' : '');
      div.innerHTML =
        '<span class="font-body text-body-md text-on-surface">' + studioApi.escapeHtml(row.season) + '</span>' +
        '<span class="azit-cal-badge ' + badgeClass + '">' + studioApi.escapeHtml(row.status) + '</span>';
      calList.appendChild(div);
    });
  }

  if (form && confirmation) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var couple = document.getElementById('field-couple').value.trim();
      var email = document.getElementById('field-email').value.trim();
      var date = document.getElementById('field-date').value.trim();
      var venue = document.getElementById('field-venue').value.trim();
      var scope = document.getElementById('field-scope').value;
      var notes = document.getElementById('field-notes').value.trim();

      studioApi.addEnquiry({ couple: couple, email: email, date: date, venue: venue, scope: scope, notes: notes });

      if (couple && confirmHeading) confirmHeading.textContent = 'Thank you, ' + couple + '.';
      if (date && venue && confirmDetail) {
        confirmDetail.textContent = 'Azit Manikpuri will review your plans for ' + date + ' at ' + venue + ' and respond personally within 48 hours with our full commission guide and consultation times.';
      }
      form.setAttribute('hidden', '');
      confirmation.removeAttribute('hidden');
    });
  }

  if (resetBtn && form && confirmation) {
    resetBtn.addEventListener('click', function () {
      form.reset();
      confirmation.setAttribute('hidden', '');
      form.removeAttribute('hidden');
    });
  }
})();
