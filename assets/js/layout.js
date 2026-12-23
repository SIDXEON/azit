/**
 * AZIT MANIKPURI — Shared Layout Shell (DRY Header, Sidebar, Mobile Nav & Footer)
 * Automatically mounts the navigation spine and footer based on <body data-page="...">.
 * Works identically over both http:// and file:// protocols.
 */
(function (global) {
  'use strict';

  var NAV_ITEMS = [
    { id: 'home', label: 'Home', href: 'home.html' },
    { id: 'gallery', label: 'Gallery', href: 'gallery.html' },
    { id: 'stories', label: 'Stories', href: 'stories.html' },
    { id: 'about', label: 'About', href: 'about.html' },
    { id: 'enquire', label: 'Enquire', href: 'enquire.html' }
  ];

  // Social links — replace '#' with live URLs and remove 'placeholder' when ready
  var SOCIAL_LINKS = [
    {
      id: 'instagram',
      label: 'Instagram',
      url: '#',
      svg: '<rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>'
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      url: '#',
      svg: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>'
    },
    {
      id: 'email',
      label: 'Email',
      url: '#',
      svg: '<rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>'
    },
    {
      id: 'facebook',
      label: 'Facebook',
      url: '#',
      svg: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>'
    },
    {
      id: 'pinterest',
      label: 'Pinterest',
      url: '#',
      svg: '<circle cx="12" cy="12" r="10"></circle><path d="M8 20l4-9"></path><path d="M10.7 14c.437 1.263 1.43 2 2.55 2c2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7"></path>'
    }
  ];

  function buildNavLinks(activePage, isMobile, isAdmin) {
    var pyClass = isMobile ? 'py-sm' : 'py-xs';
    var links = NAV_ITEMS.map(function (item) {
      var isActive = activePage === item.id;
      var cls = isActive
        ? 'font-label text-label-md uppercase tracking-widest text-on-surface border-l-2 border-outline-strong pl-sm ' + pyClass
        : 'font-label text-label-md uppercase tracking-widest text-on-surface-muted hover:text-on-surface pl-sm ' + pyClass + ' transition-colors duration-state-change';
      return '<a href="' + item.href + '"' + (isActive ? ' aria-current="page"' : '') + ' class="' + cls + '">' + item.label + '</a>';
    });

    if (isAdmin) {
      links.push(
        '<a href="admin.html" aria-current="page" class="font-label text-label-md uppercase tracking-widest text-accent border-l-2 border-accent pl-sm ' + pyClass + '">' +
        (isMobile ? 'Admin Panel' : 'Admin') +
        '</a>'
      );
    }

    return links.join('\n');
  }

  function buildNavigationHtml(activePage) {
    var isAdmin = activePage === 'admin';
    var subtitle = isAdmin ? 'Studio Admin' : 'Mumbai / Jaipur';
    var ctaHref = isAdmin ? 'home.html' : 'enquire.html';
    var ctaLabelDesktop = isAdmin ? 'View Site' : 'Enquire';
    var ctaLabelMobile = isAdmin ? 'View Live Site' : 'Enquire';

    return (
      '<!-- Mobile Header -->' +
      '<header class="md:hidden flex items-center justify-between border-b border-outline px-lg py-md bg-surface sticky top-0 z-30">' +
        '<a href="home.html" class="flex flex-col">' +
          '<span class="font-headline text-headline-md uppercase tracking-widest text-on-surface leading-none">AZIT <span class="brand-cursive">Manikpuri</span></span>' +
          '<span class="font-mono text-[10px] ' + (isAdmin ? 'text-accent' : 'text-on-surface-muted') + ' uppercase tracking-wider mt-1">' + subtitle + '</span>' +
        '</a>' +
        '<button id="mobile-menu-toggle" data-component-id="button-icon" data-component-type="button" data-component-variant="icon" type="button" aria-label="Open navigation menu" aria-expanded="false" class="inline-flex items-center justify-center w-11 h-11 bg-surface text-on-surface border border-outline-strong rounded-none transition-colors duration-state-change hover:bg-surface-mat">' +
          '<span id="mobile-menu-icon" class="material-symbols-outlined text-title-md">menu</span>' +
        '</button>' +
      '</header>' +

      '<!-- Mobile Navigation Drawer -->' +
      '<nav id="mobile-nav" hidden aria-label="Mobile navigation" class="md:hidden fixed inset-x-0 top-[69px] bottom-0 z-20 bg-surface px-lg py-xl flex flex-col justify-between border-b border-outline overflow-y-auto">' +
        '<div class="flex flex-col gap-md">' + buildNavLinks(activePage, true, isAdmin) + '</div>' +
        '<div class="flex flex-col gap-md pt-xl border-t border-outline">' +
          '<span class="font-mono text-mono-sm text-on-surface-muted uppercase">Archive 2026–27 / Vol. I</span>' +
          '<a href="' + ctaHref + '" class="bg-primary text-on-primary px-md py-md rounded-none border border-outline-strong font-label text-label-md uppercase tracking-widest text-center transition-colors duration-state-change hover:bg-accent hover:border-accent">' + ctaLabelMobile + '</a>' +
        '</div>' +
      '</nav>' +

      '<!-- Left Publication Spine (Desktop) -->' +
      '<aside class="hidden md:flex md:w-[216px] md:shrink-0 md:flex-col md:justify-between md:min-h-screen border-r border-outline bg-surface p-lg sticky top-0 self-start">' +
        '<div class="flex flex-col gap-2xl">' +
          '<div class="flex flex-col gap-xs border-b border-outline pb-lg">' +
            '<a href="home.html" class="font-headline text-headline-md uppercase tracking-widest text-on-surface">AZIT <span class="brand-cursive">Manikpuri</span></a>' +
            '<span class="font-mono text-mono-sm ' + (isAdmin ? 'text-accent' : 'text-on-surface-muted') + ' uppercase">' + subtitle + '</span>' +
          '</div>' +
          '<nav aria-label="Primary navigation" class="flex flex-col gap-md">' + buildNavLinks(activePage, false, isAdmin) + '</nav>' +
        '</div>' +
        '<div class="flex flex-col gap-md pt-xl border-t border-outline">' +
          '<span class="font-mono text-mono-sm text-on-surface-muted uppercase">Archive 2026–27 / Vol. I</span>' +
          '<a href="' + ctaHref + '" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" class="bg-primary text-on-primary px-md py-md rounded-none border border-outline-strong font-label text-label-md uppercase tracking-widest text-center transition-colors duration-state-change hover:bg-accent hover:border-accent">' +
            '<span>' + ctaLabelDesktop + '</span>' +
          '</a>' +
        '</div>' +
      '</aside>'
    );
  }

  function buildFooterHtml() {
    var socialHtml = SOCIAL_LINKS.map(function (s) {
      var isPlaceholder = !s.url || s.url === '#';
      var extraAttrs = isPlaceholder ? ' onclick="return false;"' : ' target="_blank" rel="noopener noreferrer"';
      return (
        '<a href="' + s.url + '"' + extraAttrs + ' aria-label="' + s.label + '" title="' + s.label + '" data-social="' + s.id + '" class="azit-social-btn">' +
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + s.svg + '</svg>' +
        '</a>'
      );
    }).join('');

    return (
      '<footer class="azit-footer px-lg py-lg md:px-2xl">' +
        '<div class="flex flex-col md:flex-row md:items-center md:justify-between gap-md pb-md border-b border-dotted azit-footer-divider">' +
          '<div class="flex flex-col gap-0.5">' +
            '<span class="font-headline text-title-md uppercase tracking-widest">AZIT <span class="brand-cursive">Manikpuri</span></span>' +
            '<span class="font-body text-body-md azit-footer-muted">Bandra West, Mumbai &amp; Jaipur — Available Worldwide</span>' +
          '</div>' +
          '<div class="flex flex-wrap items-center gap-lg">' +
            '<div class="flex items-center gap-xs" aria-label="Social and contact links">' + socialHtml + '</div>' +
            '<a href="admin.html" class="font-mono text-mono-sm azit-footer-label uppercase">Studio Admin</a>' +
          '</div>' +
        '</div>' +
        '<div class="pt-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-xs">' +
          '<span class="font-mono text-[11px] azit-footer-muted uppercase">© 2027 AZIT MANIKPURI STUDIO</span>' +
          '<span class="font-mono text-[11px] azit-footer-muted uppercase">ARCHIVE 2026–27 / VOL. I</span>' +
        '</div>' +
      '</footer>'
    );
  }

  function bindMobileMenu() {
    var toggle = document.getElementById('mobile-menu-toggle');
    var nav = document.getElementById('mobile-nav');
    var icon = document.getElementById('mobile-menu-icon');

    function setMenuOpen(open) {
      if (!nav || !toggle) return;
      if (open) {
        nav.removeAttribute('hidden');
        toggle.setAttribute('aria-expanded', 'true');
        if (icon) icon.textContent = 'close';
        document.body.style.overflow = 'hidden';
      } else {
        nav.setAttribute('hidden', '');
        toggle.setAttribute('aria-expanded', 'false');
        if (icon) icon.textContent = 'menu';
        document.body.style.overflow = '';
      }
    }

    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        setMenuOpen(nav.hasAttribute('hidden'));
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !nav.hasAttribute('hidden')) {
          setMenuOpen(false);
          toggle.focus();
        }
      });
    }

    global.AzitLayout = { setMenuOpen: setMenuOpen };
  }

  function mount() {
    var activePage = document.body.getAttribute('data-page') || 'home';
    var navSlot = document.querySelector('[data-layout="nav"]');
    if (navSlot) navSlot.outerHTML = buildNavigationHtml(activePage);

    var footerSlot = document.querySelector('[data-layout="footer"]');
    if (footerSlot) footerSlot.outerHTML = buildFooterHtml();

    bindMobileMenu();
  }

  mount();
})(window);
