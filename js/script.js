// ===== NAVBAR: scroll state + mobile menu =====
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');

const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const setMenu = (open) => {
  navbar.classList.toggle('menu-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
};
navToggle.addEventListener('click', () => setMenu(!navbar.classList.contains('menu-open')));
document.querySelectorAll('.nav-links a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// ===== SHARDS: whole card clickable; touch = tap to expand, tap again to open =====
const isTouch = window.matchMedia('(hover: none)').matches;
const shards = document.querySelectorAll('.shard');

shards.forEach((shard) => {
  const link = shard.querySelector('.shard-cta');
  if (!link) return;
  const go = () => { window.location.href = link.getAttribute('href'); };

  shard.addEventListener('click', (e) => {
    if (e.target.closest('.shard-cta')) return;
    if (isTouch && !shard.classList.contains('is-open')) {
      shards.forEach((s) => s.classList.remove('is-open'));
      shard.classList.add('is-open');
      return;
    }
    go();
  });

  shard.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target === shard) go();
  });
});

// ===== AUDIO: only one track plays at a time =====
const players = document.querySelectorAll('audio');
players.forEach((p) => {
  p.addEventListener('play', () => {
    players.forEach((other) => { if (other !== p) other.pause(); });
  });
});