'use strict';

const root = document.documentElement;
root.classList.add('js');

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const themeButton = document.querySelector('#theme');
const header = document.querySelector('.header');
const menuButton = document.querySelector('#menu');
const navigation = document.querySelector('#navigation');
const navigationLinks = [...navigation.querySelectorAll('a[href^="#"]')];
const sections = [...document.querySelectorAll('main section[id]')];

// Keep the preference local; a new visitor sees the portfolio's dark palette.
function applyTheme(value) {
  root.dataset.theme = value;
  const label = `Switch to ${value === 'dark' ? 'light' : 'dark'} theme`;
  themeButton.setAttribute('aria-label', label);
  themeButton.setAttribute('title', label);
  document.querySelector('meta[name="theme-color"]').setAttribute('content', value === 'dark' ? '#090d16' : '#f5f7fc');
}

let savedTheme;
try {
  savedTheme = localStorage.getItem('cs-portfolio-theme');
} catch (_) {
  // Theme switching still works when browser storage is unavailable.
}
applyTheme(savedTheme === 'light' ? 'light' : 'dark');

themeButton.addEventListener('click', () => {
  const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
  try {
    localStorage.setItem('cs-portfolio-theme', nextTheme);
  } catch (_) {
    // The current page can retain the preference without persistence.
  }
});

// The mobile navigation remains a normal keyboard-accessible disclosure.
function setMenu(open, restoreFocus = false) {
  navigation.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  if (restoreFocus) menuButton.focus();
}

setMenu(false);
menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
});

navigationLinks.forEach(link => {
  link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false, true);
  }
});

document.addEventListener('click', event => {
  if (menuButton.getAttribute('aria-expanded') === 'true' && !header.contains(event.target)) {
    setMenu(false);
  }
});

// One animation frame handles both the header and the active section indicator.
let scrollFrame = 0;
function updateScrollState() {
  scrollFrame = 0;
  header.classList.toggle('is-scrolled', window.scrollY > 16);

  const readingLine = header.getBoundingClientRect().bottom + 64;
  let activeId = sections[0]?.id;
  sections.forEach(section => {
    if (section.getBoundingClientRect().top <= readingLine) activeId = section.id;
  });

  // Short final sections should become active when the page reaches its end.
  if (window.scrollY > 0 && window.innerHeight + window.scrollY >= root.scrollHeight - 4) {
    activeId = sections[sections.length - 1]?.id;
  }

  navigationLinks.forEach(link => {
    if (link.hash === `#${activeId}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function scheduleScrollUpdate() {
  if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScrollState);
}

window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
window.addEventListener('resize', () => {
  if (window.innerWidth > 760) setMenu(false);
  scheduleScrollUpdate();
}, { passive: true });
window.addEventListener('load', scheduleScrollUpdate, { once: true });
updateScrollState();

// Content stays visible without JavaScript or IntersectionObserver support.
const revealElements = [...document.querySelectorAll('[data-reveal]')];
let revealObserver;

function showAllReveals() {
  revealObserver?.disconnect();
  root.classList.remove('reveal-ready');
  revealElements.forEach(element => element.classList.add('is-visible'));
}

if (!reducedMotion.matches && 'IntersectionObserver' in window) {
  try {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });
    root.classList.add('reveal-ready');
    revealElements.forEach(element => revealObserver.observe(element));
  } catch (_) {
    showAllReveals();
  }
} else {
  showAllReveals();
}

// Project filtering updates both the visual grid and its screen-reader summary.
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const projectCards = [...document.querySelectorAll('.project[data-category]')];
const filterStatus = document.querySelector('#filter-status');
const filterAnimations = new Map();

function stopFilterAnimations() {
  filterAnimations.forEach(animation => animation.cancel());
  filterAnimations.clear();
}

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    stopFilterAnimations();
    const selected = button.dataset.filter;
    filterButtons.forEach(filter => {
      filter.setAttribute('aria-pressed', String(filter === button));
    });

    let count = 0;
    projectCards.forEach(card => {
      card.hidden = selected !== 'all' && card.dataset.category !== selected;
      if (card.hidden) return;

      card.classList.add('is-visible');
      revealObserver?.unobserve(card);
      if (!reducedMotion.matches && typeof card.animate === 'function') {
        const animation = card.animate([
          { opacity: 0, transform: 'translateY(10px)' },
          { opacity: 1, transform: 'translateY(0)' }
        ], { duration: 320, delay: count * 35, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
        filterAnimations.set(card, animation);
        animation.onfinish = () => filterAnimations.delete(card);
      }
      count += 1;
    });

    filterStatus.textContent = `${count} ${count === 1 ? 'project' : 'projects'} displayed.`;
    scheduleScrollUpdate();
  });
});

function handleMotionPreference(event) {
  if (!event.matches) return;
  stopFilterAnimations();
  showAllReveals();
}
if (typeof reducedMotion.addEventListener === 'function') {
  reducedMotion.addEventListener('change', handleMotionPreference);
} else if (typeof reducedMotion.addListener === 'function') {
  reducedMotion.addListener(handleMotionPreference);
}

// Clipboard errors leave the real address visible instead of claiming success.
const email = 'sedhaichirag12@gmail.com';
const copyButton = document.querySelector('#copy');
const copyStatus = document.querySelector('#copy-status');
const copyLabel = copyButton.querySelector('[data-copy-label]');
const defaultCopyLabel = copyLabel?.textContent;
let copyResetTimer;

copyButton.addEventListener('click', async () => {
  window.clearTimeout(copyResetTimer);
  copyButton.disabled = true;
  copyStatus.textContent = '';
  try {
    await navigator.clipboard.writeText(email);
    copyStatus.textContent = 'Email address copied.';
    if (copyLabel) copyLabel.textContent = 'Copied!';
    copyResetTimer = window.setTimeout(() => {
      if (copyLabel) copyLabel.textContent = defaultCopyLabel;
    }, 2400);
  } catch (_) {
    copyStatus.textContent = `Copy this address: ${email}`;
    if (copyLabel) copyLabel.textContent = defaultCopyLabel;
  } finally {
    copyButton.disabled = false;
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();
