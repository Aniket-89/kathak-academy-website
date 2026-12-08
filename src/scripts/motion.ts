// All scroll-driven behaviour lives here. Everything is readable without it.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$ = <T extends HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];

// 1. Letters light up as a statement is scrolled through.
const statements = calm ? [] : $$('[data-reveal]').map((el) => ({ el, letters: [...el.querySelectorAll<HTMLElement>('.c')], dim: Number(getComputedStyle(el).getPropertyValue('--dim')) || 0.16 }));
const light = () => {
  for (const { el, letters, dim } of statements) {
    const r = el.getBoundingClientRect();
    if (r.bottom < -100 || r.top > innerHeight + 100) continue;
    const p = (innerHeight * 0.92 - r.top) / (r.height + innerHeight * 0.38);
    const head = p * (letters.length + 14);
    letters.forEach((c, i) => { c.style.opacity = String(Math.max(dim, Math.min(1, (head - i) / 14))); });
  }
};

// 2. Things that arrive once: grids, rising words, rolling numbers.
const io = new IntersectionObserver((es) => {
  for (const e of es) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
$$('[data-in]').forEach((g) => { [...g.children].forEach((c, i) => (c as HTMLElement).style.setProperty('--i', String(i % 4))); io.observe(g); });
$$('[data-rise]').forEach((g) => io.observe(g));
if (!calm) $$('[data-odo]').forEach((el) => {
  const text = el.textContent!.trim();
  const say = document.createElement('span'); say.className = 'visually-hidden'; say.textContent = text;
  const show = document.createElement('span'); show.className = 'odo'; show.setAttribute('aria-hidden', 'true');
  [...text].forEach((ch, i) => {
    const col = document.createElement('span');
    if (/\d/.test(ch)) {
      col.className = 'odo__col'; col.style.setProperty('--d', ch); col.style.setProperty('--i', String(i));
      for (let k = 0; k <= 9; k++) { const s = document.createElement('span'); s.textContent = String(k); col.append(s); }
      const win = document.createElement('span'); win.className = 'odo__win'; win.append(col); show.append(win);
    } else { col.textContent = ch; show.append(col); }
  });
  el.replaceChildren(say, show); io.observe(el);
});

// 3. Lists where the row nearest mid-screen (or under the pointer) is lit.
const lists = $$('[data-lit]').map((l) => ({ l, rows: [...l.children] as HTMLElement[] }));
const lit = (rows: HTMLElement[], row: HTMLElement) => rows.forEach((r) => r.classList.toggle('on', r === row));
lists.forEach(({ rows }) => rows.forEach((r) => { r.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') lit(rows, r); }); r.addEventListener('focusin', () => lit(rows, r)); }));
const hover = matchMedia('(hover: hover)').matches;
const scan = () => { if (hover) return; for (const { l, rows } of lists) {
  const b = l.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight) continue;
  const mid = innerHeight * 0.5; let best = rows[0], d = Infinity;
  for (const r of rows) { const q = r.getBoundingClientRect(); const x = Math.abs(q.top + q.height / 2 - mid); if (x < d) { d = x; best = r; } }
  lit(rows, best);
} };

// 4. Chapter rail: current chapter and progress.
const rail = document.querySelector<HTMLElement>('[data-rail]');
const links = rail ? [...rail.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')] : [];
const marks = links.map((a) => document.getElementById(a.hash.slice(1)));
let cur = -1;
const chapter = () => {
  if (!rail) return;
  const max = document.documentElement.scrollHeight - innerHeight;
  const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
  rail.style.setProperty('--p', p.toFixed(4));
  let i = -1;
  marks.forEach((m, k) => { if (m && m.getBoundingClientRect().top <= innerHeight * 0.45) i = k; });
  if (p > 0.995) i = links.length - 1;
  if (i !== cur && links.length) { links[cur]?.removeAttribute('aria-current'); links[i]?.setAttribute('aria-current', 'true'); cur = i; }
};

let queued = false;
const frame = () => { queued = false; light(); scan(); chapter(); };
const ask = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); frame();
document.fonts?.ready.then(ask);

// 5. Arrow buttons for swipe rows.
$$('[data-arrows]').forEach((box) => {
  const row = box.previousElementSibling as HTMLElement;
  const [back, next] = box.querySelectorAll('button');
  const ends = () => { back.disabled = row.scrollLeft < 8; next.disabled = row.scrollLeft > row.scrollWidth - row.clientWidth - 8; };
  row.addEventListener('scroll', ends, { passive: true }); addEventListener('resize', ends); ends();
  [back, next].forEach((b) => b.addEventListener('click', () => row.scrollBy({ left: Number(b.dataset.dir) * row.clientWidth * 0.82, behavior: calm ? 'auto' : 'smooth' })));
});
