
const navigation = document.querySelector('#navegacion-general');
const dropdowns = [...navigation.querySelectorAll(':scope > details')];

function closeDropdowns(except) {
  dropdowns.forEach((section) => {
    if (section !== except && section.open) section.open = false;
  });
}

navigation.addEventListener('click', (event) => {
  const summary = event.target.closest('summary');
  if (summary && !summary.parentElement.open) closeDropdowns(summary.parentElement);
  const link = event.target.closest('a');
  if (link && link.getAttribute('href').startsWith('#')) {
    closeDropdowns();
    const mobileButton = document.querySelector('[data-navigation-toggle]');
    if (mobileButton && !mobileButton.hidden) {
      navigation.hidden = true;
      mobileButton.setAttribute('aria-expanded', 'false');
    }
    const target = document.getElementById(link.hash.slice(1));
    if (target) {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    }
  }
});

document.addEventListener('click', (event) => {
  if (!navigation.contains(event.target)) closeDropdowns();
});

navigation.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  const current = event.target.closest('details[open]') || dropdowns.find((section) => section.open);
  if (current) {
    closeDropdowns();
    current.querySelector('summary').focus();
    event.preventDefault();
  }
});

function setupDisclosure(selector, breakpoint) {
  const button = document.querySelector(selector);
  if (!button) return;
  const panel = document.getElementById(button.getAttribute('aria-controls'));
  const compact = matchMedia(breakpoint);

  function setOpen(open) {
    panel.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    if (panel === navigation && !open) closeDropdowns();
  }

  function sync() {
    const restoreFocus = panel.contains(document.activeElement);
    button.hidden = !compact.matches;
    setOpen(!compact.matches);
    if (restoreFocus && compact.matches) button.focus();
  }

  button.addEventListener('click', () => setOpen(panel.hidden));
  document.addEventListener('keydown', (event) => {
    const fromDisclosure = button.contains(event.target) || panel.contains(event.target);
    if (event.key === 'Escape' && compact.matches && !panel.hidden && !event.defaultPrevented && fromDisclosure) {
      setOpen(false);
      button.focus();
    }
  });
  compact.addEventListener('change', sync);
  sync();
}

setupDisclosure('[data-navigation-toggle]', '(max-width: 68rem)');

