/**
 * 404 — missing zone
 * Light motion: the empty node leans toward the cursor.
 */

const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const node = document.getElementById('lost-node');

if (node && !reduceMotion) {
  const lean = (event) => {
    const rect = node.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (event.clientX - cx) / 28;
    const dy = (event.clientY - cy) / 28;
    node.style.transform = `translate(${dx}px, ${dy}px)`;
  };

  window.addEventListener('pointermove', lean, { passive: true });
}
