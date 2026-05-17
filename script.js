/* ─── Translations ─── */
const ticker = {
  de: ['Responsive Webdesign','CSS','WordPress','JavaScript','React','Webflow','AI Tools','Site Review','Refactoring','Viel Spaß'],
  en: ['Responsive Web Design','CSS','WordPress','JavaScript','React','Webflow','AI Tools','Site Review','Refactoring','Have Fun']
};

let lang = localStorage.getItem('tr-lang') || 'de';

function buildTicker(l) {
  const track = document.getElementById('tickerTrack');
  const html = ticker[l].map(t => `<span class="ticker-item"><span class="dot"></span>${t}</span>`).join('');
  track.innerHTML = html + html;
}

function applyLang(l) {
  document.documentElement.lang = l;
  document.title = l === 'de' ? 'Torsten Reddies – Webdesign & CSS' : 'Torsten Reddies – Web Design & CSS';
  document.querySelectorAll('[data-' + l + ']').forEach(el => {
    el.innerHTML = el.getAttribute('data-' + l);
  });
  document.querySelectorAll('[data-' + l + '-href]').forEach(el => {
    el.href = el.getAttribute('data-' + l + '-href');
  });
  document.getElementById('btnDE').classList.toggle('active', l === 'de');
  document.getElementById('btnEN').classList.toggle('active', l === 'en');
  buildTicker(l);
}

function setLang(l) {
  if (l === lang) return;
  lang = l;
  localStorage.setItem('tr-lang', l);
  const body = document.body;
  body.classList.remove('lang-ready');
  body.classList.add('lang-switching');
  setTimeout(() => {
    applyLang(l);
    body.classList.remove('lang-switching');
    body.classList.add('lang-ready');
  }, 180);
}

/* ─── Init ─── */
applyLang(lang);

/* ─── Smooth scroll for all anchor links ─── */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const id = link.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ─── Scroll progress bar ─── */
const progressBar = document.getElementById('progressBar');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = pct + '%';
}, { passive: true });

/* ─── Scroll reveal ─── */
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
