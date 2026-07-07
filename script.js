document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Mobile nav ---------- */
const hamburger = document.getElementById('hamburger');
const mainNav = document.getElementById('mainNav');
hamburger.addEventListener('click', () => {
  mainNav.classList.toggle('open');
});
mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mainNav.classList.remove('open'));
});

/* ---------- Hide header on scroll down, show on scroll up ---------- */
let lastScroll = 0;
const header = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y > lastScroll && y > 140) {
    header.style.transform = 'translateY(-110%)';
  } else {
    header.style.transform = 'translateY(0)';
  }
  lastScroll = y;
}, { passive: true });

/* ---------- Animated stat counters ---------- */
const statEls = document.querySelectorAll('.stat-num');
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1100;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    statObserver.unobserve(el);
  });
}, { threshold: 0.6 });
statEls.forEach(el => statObserver.observe(el));

/* ---------- Station reveal along the junction line ---------- */
const stations = document.querySelectorAll('.station');
const stationObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('in-view');
  });
}, { threshold: 0.35 });
stations.forEach(s => stationObserver.observe(s));

/* ---------- Draw the gold line as the pathway section scrolls ---------- */
const lineMap = document.getElementById('lineMap');
const trackFill = document.getElementById('trackFill');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function updateTrackFill() {
  if (!lineMap || !trackFill) return;
  const rect = lineMap.getBoundingClientRect();
  const viewportH = window.innerHeight;
  const total = rect.height + viewportH;
  const scrolled = viewportH - rect.top;
  let fraction = scrolled / total;
  fraction = Math.max(0, Math.min(1, fraction));
  const offset = 1000 - fraction * 1000;
  trackFill.style.strokeDashoffset = reduceMotion ? 0 : offset;
}
window.addEventListener('scroll', () => requestAnimationFrame(updateTrackFill), { passive: true });
window.addEventListener('resize', updateTrackFill);
updateTrackFill();

/* ---------- Enquiry form -> WhatsApp handoff ---------- */
const enquireForm = document.getElementById('enquireForm');
enquireForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(enquireForm);
  const name = (data.get('name') || '').toString().trim();
  const phone = (data.get('phone') || '').toString().trim();
  const course = (data.get('course') || '').toString().trim();
  const message = (data.get('message') || '').toString().trim();

  const lines = [
    `Hi TLJ, I'd like to enquire about a course.`,
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Curriculum: ${course}`,
  ];
  if (message) lines.push(`Message: ${message}`);

  const text = encodeURIComponent(lines.join('\n'));
  window.open(`https://wa.me/918452838902?text=${text}`, '_blank', 'noopener');
});
