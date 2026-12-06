const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu-principal');
const compactLayout = window.matchMedia('(max-width: 52rem)');

function setMenuOpen(isOpen) {
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menu.hidden = !isOpen;
}

function syncMenu() {
  menuButton.hidden = !compactLayout.matches;
  setMenuOpen(!compactLayout.matches);
}

menuButton.addEventListener('click', () => {
  setMenuOpen(menuButton.getAttribute('aria-expanded') === 'false');
});

menu.addEventListener('click', (event) => {
  if (compactLayout.matches && event.target.closest('a')) {
    const target = document.getElementById(event.target.closest('a').hash.slice(1));
    if (target) {
      if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
    setMenuOpen(false);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && compactLayout.matches && !menu.hidden) {
    setMenuOpen(false);
    menuButton.focus();
  }
});

compactLayout.addEventListener('change', syncMenu);
syncMenu();