/* Progressive enhancement: the address remains readable without JavaScript. */
(() => {
  'use strict';
  const address = document.getElementById('tc-contact-email-address');
  const button = document.querySelector('.tc-email-utility .tc-copy-email');
  const status = document.getElementById('tc-contact-email-status');
  if (!address || !button || !status) return;
  let pending = false;
  function manualCopy() {
    try {
      address.focus({ preventScroll: true });
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    } catch (_) {
      // The address can still be selected manually if browser selection is blocked.
    }
    status.textContent = 'Couldn’t copy automatically. Select the address above to copy it.';
  }
  button.addEventListener('click', async () => {
    if (pending) return;
    pending = true;
    status.textContent = '';
    try {
      if (!window.isSecureContext || !navigator.clipboard ||
          typeof navigator.clipboard.writeText !== 'function') {
        manualCopy();
        return;
      }
      // Invoke within the trusted activation, before any unrelated async work.
      await navigator.clipboard.writeText(address.textContent.trim());
      status.textContent = 'Copied!';
    } catch (_) {
      manualCopy();
    } finally {
      pending = false;
    }
  });
  button.hidden = false;
})();
