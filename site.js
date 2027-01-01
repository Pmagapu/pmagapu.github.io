const menu = document.getElementById('navigation');
const toggle = document.querySelector('.toggle');
const masthead = document.querySelector('.masthead');

function setOpen(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menu.classList.toggle('open', open);
}

toggle.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
document.addEventListener('click', event => {
  if (event.target.closest('a') || !masthead.contains(event.target)) setOpen(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setOpen(false);
    toggle.focus();
  }
});
masthead.addEventListener('focusout', event => {
  if (!masthead.contains(event.relatedTarget) && !masthead.contains(document.activeElement)) setOpen(false);
});
window.matchMedia('(max-width:48rem)').addEventListener('change', () => setOpen(false));

const sections = Array.from(document.querySelectorAll('.masthead a[href^="#"]:not(.identity)'),
  link => ({ link, target: document.querySelector(link.hash) }));
let active;
let pending = false;
function updateNavigation() {
  pending = false;
  const marker = masthead.offsetHeight + Math.min(window.innerHeight * .22, 160);
  let current = sections[0].link;
  for (const entry of sections) {
    if (entry.target.getBoundingClientRect().top <= marker) current = entry.link;
  }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    current = location.hash === '#about' ? sections[3].link : sections.at(-1).link;
  }
  if (current === active) return;
  sections.forEach(({link}) => {
    if (link === current) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
  active = current;
}
function scheduleUpdate() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(updateNavigation);
}
window.addEventListener('scroll', scheduleUpdate, {passive:true});
window.addEventListener('hashchange', scheduleUpdate);
window.addEventListener('resize', scheduleUpdate);
document.addEventListener('toggle', scheduleUpdate, true);
updateNavigation();

const copyButton = document.querySelector('.copy');
const address = document.querySelector('.email');
const notice = document.querySelector('.copied');
let reset;
if (navigator.clipboard && navigator.clipboard.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    clearTimeout(reset);
    const icon = copyButton.querySelector('use');
    try {
      await navigator.clipboard.writeText(address.textContent.trim());
      notice.textContent = 'Email address copied';
      icon.setAttribute('href', '#tick');
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      notice.textContent = 'Select Copy to copy the email address';
    }
    reset = setTimeout(() => {
      notice.textContent = '';
      icon.setAttribute('href','#copy');
    },2500);
  });
}
