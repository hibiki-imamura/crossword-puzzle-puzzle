(() => {
  const isLocalhost = [''localhost'', ''127.0.0.1'', ''[::1]''].includes(location.hostname);
  const isSecure = location.protocol === 'https:' || isLocalhost;
  if (!('serviceWorker' in navigator)) {
    console.info('Service Worker is not supported on this browser.');
    return;
  }
  if (!isSecure) {
    console.info('Service Worker needs https or localhost. Current origin:', location.origin);
    return;
  }

  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js')
      .then(reg => console.info('Service Worker registered:', reg.scope))
      .catch(err => console.warn('Service Worker registration failed:', err));

    if (navigator.storage && navigator.storage.persist) {
      navigator.storage.persist().then(granted => {
        if (!granted) {
          console.info('Persistent storage was not granted.');
        }
      }).catch(err => console.warn('Persistent storage request failed:', err));
    }
  });
})();
