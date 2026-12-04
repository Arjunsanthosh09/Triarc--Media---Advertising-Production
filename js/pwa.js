(() => {
  let promptEvent;
  const buttons = document.querySelectorAll('.pwa-install[hidden]');
  const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const refresh = () => buttons.forEach(b => b.hidden = installed());
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); promptEvent = e; refresh(); });
  window.addEventListener('appinstalled', () => { promptEvent = null; buttons.forEach(b => b.hidden = true); });
  const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  buttons.forEach(b => b.addEventListener('click', async () => {
    if (promptEvent) {
      const e = promptEvent; promptEvent = null;
      try { await e.prompt(); await e.userChoice; return; } catch (_) {}
    }
    const message = ios ? 'Open the Share menu, choose Add to Home Screen, then Add. If unavailable in your browser, open this site in Safari. Enable Open as Web App if offered.' : 'Open your browser menu and choose Install app or Add to Home screen, if available. On desktop, look for the install icon in the address bar.';
    const dialog = document.getElementById('pwa-help');
    document.getElementById('pwa-instructions').textContent = message;
    if (typeof dialog.showModal === 'function') dialog.showModal(); else alert(message);
  }));
  refresh();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(console.error);
})();
