/**
 * Calvary Baptist Church — Shared Layout
 * Injects header, footer, announcement bar, and service strip
 */
(function () {
  'use strict';

  const SITE = {
    name: 'Calvary Baptist Church',
    location: 'Grand Cayman',
    phone: '(345) 949-0629',
    phoneTel: '+13459490629',
    email: 'info2cbc@gmail.com',
    address: '191 Walkers Road & Memorial Avenue',
    city: 'George Town, Grand Cayman',
    postal: 'Cayman Islands KY1-1105',
    facebook: 'https://www.facebook.com/cbccayman/',
    schoolUrl: 'https://www.cbcacayman.com/',
  };

  const NAV = [
    { href: 'index.html', label: 'Home', id: 'home' },
    { href: 'plan-your-visit.html', label: 'Plan Your Visit', id: 'plan-your-visit' },
    {
      label: 'About',
      id: 'about',
      children: [
        { href: 'about/our-story.html', label: 'Our Story', id: 'our-story' },
        { href: 'about/beliefs.html', label: 'What We Believe', id: 'beliefs' },
        { href: 'about/pastor.html', label: 'Our Pastor', id: 'pastor' },
        { href: 'about/school.html', label: 'Our School', id: 'school' },
      ],
    },
    { href: 'ministries.html', label: 'Ministries', id: 'ministries' },
    { href: 'events.html', label: 'Events', id: 'events' },
    { href: 'contact.html', label: 'Contact', id: 'contact' },
  ];

  function getBasePath() {
    const path = window.location.pathname;
    if (path.includes('/about/')) return '../';
    return '';
  }

  function resolveHref(href) {
    return getBasePath() + href;
  }

  function isActive(id) {
    const page = document.body.dataset.page;
    if (!page) return false;
    if (page === id) return true;
    if (id === 'about' && ['our-story', 'beliefs', 'pastor', 'school'].includes(page)) return true;
    return false;
  }

  function renderNavLinks(base) {
    return NAV.map(function (item) {
      if (item.children) {
        const childLinks = item.children
          .map(function (c) {
            const active = document.body.dataset.page === c.id ? ' nav__dropdown-link--active' : '';
            return '<a href="' + base + c.href + '" class="nav__dropdown-link' + active + '">' + c.label + '</a>';
          })
          .join('');
        const open = isActive('about') ? ' nav__dropdown--open' : '';
        return (
          '<div class="nav__dropdown' + open + '" data-dropdown>' +
          '<button class="nav__dropdown-toggle" aria-expanded="' + (isActive('about') ? 'true' : 'false') + '" aria-haspopup="true">' +
          item.label + ' <span aria-hidden="true">▾</span></button>' +
          '<div class="nav__dropdown-menu" role="menu">' + childLinks + '</div></div>'
        );
      }
      const active = isActive(item.id) ? ' nav__link--active' : '';
      return '<a href="' + base + item.href + '" class="nav__link' + active + '">' + item.label + '</a>';
    }).join('');
  }

  function renderMobileNav(base) {
    let html = '';
    NAV.forEach(function (item) {
      if (item.children) {
        html += '<span class="mobile-nav__link" style="font-weight:700;color:var(--navy)">About</span>';
        html += '<div class="mobile-nav__sub">';
        item.children.forEach(function (c) {
          const active = document.body.dataset.page === c.id ? ' mobile-nav__link--active' : '';
          html += '<a href="' + base + c.href + '" class="mobile-nav__link' + active + '">' + c.label + '</a>';
        });
        html += '</div>';
      } else {
        const active = isActive(item.id) ? ' mobile-nav__link--active' : '';
        html += '<a href="' + base + item.href + '" class="mobile-nav__link' + active + '">' + item.label + '</a>';
      }
    });
    html += '<a href="' + base + 'salvation.html" class="mobile-nav__link">You Can Be Saved</a>';
    html += '<a href="' + base + 'missions.html" class="mobile-nav__link">Missions</a>';
    html += '<a href="' + base + 'give.html" class="mobile-nav__link">Give</a>';
    html += '<div class="mobile-nav__actions">';
    html += '<a href="' + base + 'plan-your-visit.html" class="btn btn--primary">Plan Your Visit</a>';
    html += '<a href="tel:' + SITE.phoneTel + '" class="btn btn--secondary">Call ' + SITE.phone + '</a>';
    html += '</div>';
    return html;
  }

  function renderAnnouncement(base) {
    return (
      '<div class="announcement" id="announcement" role="region" aria-label="Announcement">' +
      '<span>41st Anniversary Service &amp; 2026 Theme: <strong>Abide In Christ</strong> — ' +
      '<a href="' + base + 'events.html">See upcoming events</a></span>' +
      '<button class="announcement__close" aria-label="Dismiss announcement" data-dismiss-announcement>&times;</button></div>'
    );
  }

  function renderHeader(base) {
    return (
      '<header class="header" id="site-header">' +
      '<div class="container header__inner">' +
      '<a href="' + base + 'index.html" class="logo" aria-label="Calvary Baptist Church home">' +
      '<div class="logo__icon" aria-hidden="true">✝</div>' +
      '<div class="logo__text">' +
      '<span class="logo__name">' + SITE.name + '</span>' +
      '<span class="logo__location">' + SITE.location + '</span></div></a>' +
      '<nav class="nav" aria-label="Main navigation">' + renderNavLinks(base) + '</nav>' +
      '<div class="header__actions">' +
      '<a href="' + base + 'give.html" class="btn btn--ghost btn--sm">Give</a>' +
      '<a href="' + base + 'plan-your-visit.html" class="btn btn--primary btn--sm">Plan Your Visit</a>' +
      '<button class="menu-toggle" id="menu-toggle" aria-label="Open menu" aria-expanded="false">' +
      '<span></span><span></span><span></span></button></div></div></header>' +
      '<nav class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation" aria-hidden="true">' +
      renderMobileNav(base) + '</nav>'
    );
  }

  function renderServiceStrip() {
    return (
      '<div class="service-strip" role="region" aria-label="Service times">' +
      '<div class="container service-strip__inner">' +
      '<div class="service-strip__item"><span class="service-strip__icon" aria-hidden="true">🕐</span>' +
      '<span><strong>Sunday School</strong> 10:00 AM</span></div>' +
      '<div class="service-strip__divider" aria-hidden="true"></div>' +
      '<div class="service-strip__item"><span><strong>Worship</strong> 11:00 AM</span></div>' +
      '<div class="service-strip__divider" aria-hidden="true"></div>' +
      '<div class="service-strip__item"><span><strong>Evening</strong> 6:00 PM</span></div>' +
      '<div class="service-strip__divider" aria-hidden="true"></div>' +
      '<div class="service-strip__item"><span><strong>Wednesday</strong> 7:00 PM</span></div>' +
      '<div class="service-strip__divider" aria-hidden="true"></div>' +
      '<a href="tel:' + SITE.phoneTel + '" class="service-strip__phone">' + SITE.phone + '</a></div></div>'
    );
  }

  function renderFooter(base) {
    return (
      '<footer class="footer">' +
      '<div class="container">' +
      '<div class="footer__grid">' +
      '<div class="footer__brand">' +
      '<div class="footer__logo">' + SITE.name + '</div>' +
      '<p class="footer__tagline">Exalting the Lord Jesus, evangelizing the lost, and equipping the saints to be effective servants of Christ.</p>' +
      '<div class="footer__social"><a href="' + SITE.facebook + '" target="_blank" rel="noopener noreferrer">Facebook</a></div></div>' +
      '<div><h3 class="footer__heading">Visit</h3><ul class="footer__links">' +
      '<li><a href="' + base + 'plan-your-visit.html">Plan Your Visit</a></li>' +
      '<li><a href="' + base + 'about/our-story.html">Our Story</a></li>' +
      '<li><a href="' + base + 'contact.html">Directions &amp; Contact</a></li></ul></div>' +
      '<div><h3 class="footer__heading">Connect</h3><ul class="footer__links">' +
      '<li><a href="' + base + 'ministries.html">Ministries</a></li>' +
      '<li><a href="' + base + 'missions.html">Missions</a></li>' +
      '<li><a href="' + base + 'events.html">Events</a></li>' +
      '<li><a href="' + base + 'vbs.html">Vacation Bible School</a></li>' +
      '<li><a href="' + base + 'gallery.html">Photo Gallery</a></li></ul></div>' +
      '<div><h3 class="footer__heading">Service Times</h3>' +
      '<div class="footer__service-times">' +
      '<p><strong>Sunday School</strong> — 10:00 AM<br>' +
      '<strong>Worship</strong> — 11:00 AM<br>' +
      '<strong>Evening Service</strong> — 6:00 PM<br>' +
      '<strong>Wednesday</strong> — 7:00 PM</p>' +
      '<p style="margin-top:1rem">' + SITE.address + '<br>' + SITE.city + '<br>' + SITE.postal + '</p>' +
      '<p style="margin-top:0.5rem"><a href="tel:' + SITE.phoneTel + '">' + SITE.phone + '</a><br>' +
      '<a href="mailto:' + SITE.email + '">' + SITE.email + '</a></p></div></div></div>' +
      '<div class="footer__bottom">' +
      '<span>&copy; ' + new Date().getFullYear() + ' Calvary Baptist Church. All rights reserved.</span>' +
      '<span><a href="' + base + 'salvation.html">You Can Be Saved</a> · <a href="' + base + 'resources.html">Resources</a> · <a href="' + base + 'give.html">Give</a></span></div></div></footer>'
    );
  }

  function initLayout() {
    const base = getBasePath();
    const showAnnouncement = document.body.dataset.announcement !== 'false';
    const showServiceStrip = document.body.dataset.serviceStrip === 'true';

    const headerEl = document.getElementById('site-header');
    const footerEl = document.getElementById('site-footer');
    const announcementEl = document.getElementById('site-announcement');

    if (announcementEl && showAnnouncement) {
      announcementEl.innerHTML = renderAnnouncement(base);
    } else if (announcementEl) {
      announcementEl.hidden = true;
    }

    if (headerEl) {
      headerEl.outerHTML = renderHeader(base);
    }

    if (showServiceStrip) {
      const stripEl = document.getElementById('service-strip');
      if (stripEl) stripEl.innerHTML = renderServiceStrip();
    }

    if (footerEl) {
      footerEl.innerHTML = renderFooter(base);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLayout);
  } else {
    initLayout();
  }

  window.CBC_SITE = SITE;
})();
