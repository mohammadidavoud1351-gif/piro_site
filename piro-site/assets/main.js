/* ===== PIRO — Shared JS ===== */

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Cart counter (persisted)
let cart = parseInt(localStorage.getItem('piro_cart') || '0');
function refreshCart() {
  const el = document.getElementById('cartCount');
  if (el) el.textContent = cart;
}
refreshCart();

function addCart(ev) {
  if (ev) { ev.stopPropagation(); ev.preventDefault(); }
  cart++;
  localStorage.setItem('piro_cart', cart);
  refreshCart();
  const btn = ev ? ev.currentTarget : null;
  if (btn) {
    const orig = btn.textContent;
    btn.textContent = '✓ اضافه شد';
    setTimeout(() => { btn.textContent = orig; }, 1500);
  }
}

// Favourite toggle
function favToggle(ev, btn) {
  ev.stopPropagation(); ev.preventDefault();
  const svg = btn.querySelector('svg');
  const active = svg.style.fill === 'rgb(139, 38, 53)' || svg.style.fill === '#8B2635';
  svg.style.fill = active ? 'none' : '#8B2635';
  svg.style.stroke = active ? '' : '#8B2635';
}

// ===== Real bilingual toggle (FA <-> EN) =====
// Any element with a data-en attribute gets translated.
// Its original Persian text is preserved automatically in data-fa.
function _toWestern(s){ return s.replace(/[۰-۹]/g, c => String.fromCharCode(c.charCodeAt(0)-0x06F0+0x30)); }
function _toPersian(s){ return s.replace(/[0-9]/g, c => String.fromCharCode(c.charCodeAt(0)-0x30+0x06F0)); }

function applyLang(lang) {
  const toEN = lang === 'en';
  document.querySelectorAll('[data-en]').forEach(el => {
    if (!el.hasAttribute('data-fa')) el.setAttribute('data-fa', el.innerHTML);
    el.innerHTML = toEN ? el.getAttribute('data-en') : el.getAttribute('data-fa');
  });
  // translate placeholders too
  document.querySelectorAll('[data-en-ph]').forEach(el => {
    if (!el.hasAttribute('data-fa-ph')) el.setAttribute('data-fa-ph', el.getAttribute('placeholder') || '');
    el.setAttribute('placeholder', toEN ? el.getAttribute('data-en-ph') : el.getAttribute('data-fa-ph'));
  });
  // convert price numerals: Persian ↔ Western digits (text node only, leaves currency span intact)
  document.querySelectorAll('.pprice').forEach(el => {
    el.childNodes.forEach(node => {
      if (node.nodeType === 3)
        node.textContent = toEN ? _toWestern(node.textContent) : _toPersian(node.textContent);
    });
  });
  document.documentElement.lang = toEN ? 'en' : 'fa';
  document.documentElement.dir = toEN ? 'ltr' : 'rtl';
  localStorage.setItem('piro_lang', lang);
  document.querySelectorAll('.lang-btn').forEach(b => b.textContent = toEN ? 'FA' : 'EN');
}
function toggleLang(btn) {
  const next = (localStorage.getItem('piro_lang') === 'en') ? 'fa' : 'en';
  applyLang(next);
}
// Restore saved language on load
(function(){ const saved = localStorage.getItem('piro_lang'); if (saved === 'en') applyLang('en'); })();

// Mobile drawer
function openDrawer() {
  document.getElementById('drawer').classList.add('open');
  document.getElementById('overlay').classList.add('show');
}
function closeDrawer() {
  document.getElementById('drawer').classList.remove('open');
  document.getElementById('overlay').classList.remove('show');
}

// Newsletter
function subscribe(ev) {
  ev.preventDefault();
  const form = ev.target;
  form.innerHTML = '<div style="padding:16px;color:#fff;font-size:15px">✓ عضویت شما با موفقیت ثبت شد</div>';
  return false;
}
