const phoneLayout = window.matchMedia('(max-width: 700px)');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.getElementById('site-nav');
const scopeDetails = document.querySelectorAll('.scope-list details');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.hidden = phoneLayout.matches && !open;
}

function syncLayout() {
  menuButton.hidden = !phoneLayout.matches;
  setMenu(false);
  scopeDetails.forEach((section, index) => {
    section.open = !phoneLayout.matches || index === 0;
  });
}

menuButton.addEventListener('click', () => setMenu(navigation.hidden));

navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (!phoneLayout.matches || !link) return;
  setMenu(false);
  if (link.hash) {
    document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && phoneLayout.matches && !navigation.hidden) {
    setMenu(false);
    menuButton.focus();
  }
});

phoneLayout.addEventListener('change', syncLayout);
syncLayout();
