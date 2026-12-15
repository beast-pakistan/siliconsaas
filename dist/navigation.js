const directoryLinks = document.querySelectorAll('a[href$="/"]');

directoryLinks.forEach((link) => {
  const href = link.getAttribute('href');
  if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
  const hashIndex = href.indexOf('#');
  const path = hashIndex === -1 ? href : href.slice(0, hashIndex);
  const hash = hashIndex === -1 ? '' : href.slice(hashIndex);
  link.setAttribute('href', `${path}index.html${hash}`);
});

// Give standalone pages the same compact mobile navigation as the homepage.
const pageNav = document.querySelector('header .nav nav');
if (pageNav && !document.querySelector('.menu-toggle')) {
  const button = document.createElement('button');
  button.className = 'menu-toggle page-menu-toggle';
  button.type = 'button';
  button.setAttribute('aria-expanded', 'false');
  button.setAttribute('aria-label', 'Toggle navigation');
  button.innerHTML = '<span class="menu-icon" aria-hidden="true"></span>';
  pageNav.before(button);
  button.addEventListener('click', () => {
    const open = pageNav.classList.toggle('is-open');
    button.setAttribute('aria-expanded', String(open));
  });
}

if (pageNav && !pageNav.querySelector('a[href*="why-us"]')) {
  const whyLink = document.createElement('a');
  whyLink.href = pageNav.closest('body')?.classList.contains('home') ? '#why-us' : '../index.html#why-us';
  whyLink.textContent = 'Why us';
  pageNav.insertBefore(whyLink, pageNav.querySelector('a[href*="contact"]') || null);
}
