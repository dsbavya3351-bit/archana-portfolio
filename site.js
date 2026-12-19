// Archana DS portfolio — shared behaviour for every page
{
 const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

 // Sticky header: thin border once the page scrolls
 const top = document.querySelector('.top');
 const onScroll = () => top.classList.toggle('scrolled', scrollY > 8);
 addEventListener('scroll', onScroll, { passive: true }); onScroll();

 // Small-screen menu
 const menu = document.querySelector('.menu');
 if (menu) {
 const close = () => { top.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); };
 menu.addEventListener('click', () => {
 const open = top.classList.toggle('open');
 menu.setAttribute('aria-expanded', String(open));
 });
 top.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', close));
 addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
 }

 // Hero: the line drawing reuses the render's shapes, so both always match
 const room = document.getElementById('room');
 if (room) {
 const cut = document.getElementById('cut');
 const render = document.getElementById('render'), draft = document.getElementById('draft');
 // (skipped automatically when both are swapped for real <img> renders)
 if (draft.tagName.toLowerCase() === 'svg' && !draft.innerHTML.trim()) draft.innerHTML = render.innerHTML;
 // Slider value = how much of the room is shown as a drawing
 const draw = () => room.style.setProperty('--cut', (100 - cut.value) + '%');
 let touched = false;
 cut.addEventListener('input', () => { touched = true; draw(); });
 if (still) draw();
 else {
 // One gentle sweep on load: the drawing slides in over the render
 const goal = +cut.value, start = performance.now() + 350, len = 1300;
 cut.value = 0; draw();
 const step = now => {
 if (touched) return;
 const t = Math.min(1, Math.max(0, (now - start) / len));
 cut.value = goal * (1 - Math.pow(1 - t, 3)); draw();
 if (t < 1) requestAnimationFrame(step);
 };
 requestAnimationFrame(step);
 }
 }

 // Copy email
 const copy = document.getElementById('copy');
 if (copy) copy.addEventListener('click', async () => {
 try { await navigator.clipboard.writeText(copy.dataset.email); copy.textContent = 'Copied'; }
 catch { copy.textContent = 'Select the address above to copy'; }
 setTimeout(() => copy.textContent = 'Copy email', 2000);
 });

 // Subtle scroll motion: sections fade up as they come into view
 if (!still && 'IntersectionObserver' in window) {
 document.documentElement.classList.add('motion');
 const io = new IntersectionObserver(entries => entries.forEach(e => {
 if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
 }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
 document.querySelectorAll('.reveal').forEach(el => io.observe(el));
 }
}
