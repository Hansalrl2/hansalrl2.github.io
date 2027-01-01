/* Hansalrl2 Security & Zero-Cache Module (security.js) — Copyright (c) 2016-2027 Hans (@Hansalrl2) */
(function(){
  'use strict';
  try {
    if (window.top !== window.self) { window.top.location = window.self.location; }
  } catch (_) {}
  function purgeBrowserCache() {
    try {
      if ('caches' in window && caches.keys) {
        caches.keys().then(function(keys){ keys.forEach(function(k){ caches.delete(k); }); }).catch(function(){});
      }
      if ('serviceWorker' in navigator && navigator.serviceWorker.getRegistrations) {
        navigator.serviceWorker.getRegistrations().then(function(regs){ regs.forEach(function(r){ r.unregister(); }); }).catch(function(){});
      }
    } catch (_) {}
  }
  window.HANS_SECURITY = {
    dntEnabled: navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl === true,
    httpsActive: location.protocol === 'https:' || location.protocol === 'file:',
    purgeCache: purgeBrowserCache
  };
  window.addEventListener('pagehide', purgeBrowserCache);
  purgeBrowserCache();
})();
