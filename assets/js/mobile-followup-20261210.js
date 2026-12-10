/* Keep the established fragment and native desktop arrival. No history mutation. */
(() => {
  'use strict';
  const mobile = window.matchMedia('(max-width:880px)');
  let sequence = 0;
  async function arrive() {
    const current = ++sequence;
    if (!mobile.matches || location.hash !== '#meet-brom-glidden') return;
    const section = document.getElementById('meet-brom-biography');
    if (!section) return;
    const image = section.querySelector('.brom-practice-photo img');
    if (image) image.loading = 'eager';
    await document.fonts.ready;
    if (image) await image.decode().catch(() => {});
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    if (current !== sequence || !mobile.matches || location.hash !== '#meet-brom-glidden') return;
    section.scrollIntoView({block:'start',behavior:'auto'});
    section.focus({preventScroll:true});
  }
  window.addEventListener('hashchange', arrive);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrive, {once:true});
  else arrive();
})();
