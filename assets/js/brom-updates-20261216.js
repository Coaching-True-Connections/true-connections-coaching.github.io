(() => {
  const nextFrame = (measure) => {
    let pending = false;
    return () => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => { pending = false; measure(); });
    };
  };
  const location = document.querySelector('.page-home .tc-dec14-location');
  if (location) {
    const fitLocation = () => {
      const probe = location.cloneNode(true);
      probe.setAttribute('aria-hidden', 'true');
      probe.dataset.tcLocationLines = 'single';
      probe.style.cssText = 'position:fixed;left:-10000px;top:0;visibility:hidden;white-space:nowrap;width:max-content;max-width:none;';
      location.parentElement.append(probe);
      const needed = probe.getBoundingClientRect().width;
      probe.remove();
      const mode = needed > location.clientWidth + .5 ? 'stacked' : 'single';
      if (location.dataset.tcLocationLines !== mode) location.dataset.tcLocationLines = mode;
    };
    const scheduleFit = nextFrame(fitLocation);
    new ResizeObserver(scheduleFit).observe(location);
    document.fonts.ready.then(scheduleFit);
    document.fonts.addEventListener('loadingdone', scheduleFit);
  }
  const notes = document.querySelector('.page-how-it-works .review-pricing-notes');
  const firstColumn = document.querySelector('.page-how-it-works #rates-and-packages th');
  if (notes && firstColumn) {
    const alignNotes = () => {
      const width = firstColumn.getBoundingClientRect().width;
      if (width > 0) {
        notes.style.setProperty('--tc-pricing-first-column', `${width}px`);
        notes.setAttribute('data-tc-pricing-aligned', '');
      } else notes.removeAttribute('data-tc-pricing-aligned');
    };
    const scheduleAlignment = nextFrame(alignNotes);
    new ResizeObserver(scheduleAlignment).observe(firstColumn);
    document.fonts.ready.then(scheduleAlignment);
  }
})();
